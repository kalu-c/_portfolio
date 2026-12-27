import { NextResponse } from "next/server"
import type {
	GitHubActivityData,
	GitHubCommitSummary,
	GitHubRepoSummary
} from "@/types/github"

const GITHUB_USERNAME = "KALU-c"
const GITHUB_REVALIDATE_SECONDS = 1_800
const COMMIT_REPO_LIMIT = 3

let latestGitHubActivity: GitHubActivityData | null = null

type GitHubApiRepo = {
	name: string
	description: string | null
	html_url: string
	homepage: string | null
	language: string | null
	stargazers_count: number
	forks_count: number
	pushed_at: string
	fork: boolean
	archived: boolean
	private: boolean
}

type GitHubApiCommit = {
	sha: string
	html_url: string
	commit: {
		message: string
		author?: { date?: string } | null
		committer?: { date?: string } | null
	}
}

type GitHubApiUser = {
	public_repos: number
}

export const dynamic = "force-dynamic"

const CACHE_HEADERS = {
	"Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400"
}

function getGitHubHeaders(): HeadersInit {
	return {
		Accept: "application/vnd.github+json",
		"X-GitHub-Api-Version": "2022-11-28",
		"User-Agent": "kalu-portfolio",
		...(process.env.GITHUB_TOKEN
			? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
			: {})
	}
}

function fetchGitHub(url: string) {
	return fetch(url, {
		headers: getGitHubHeaders(),
		next: { revalidate: GITHUB_REVALIDATE_SECONDS }
	})
}

export async function GET() {
	try {
		const [reposResponse, userResponse] = await Promise.all([
			fetchGitHub(
				`https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=pushed&direction=desc&per_page=100`
			),
			fetchGitHub(`https://api.github.com/users/${GITHUB_USERNAME}`).catch(() => null)
		])

		if (!reposResponse.ok) {
			throw new Error(`GitHub repos request failed with ${reposResponse.status}`)
		}

		const repos = (await reposResponse.json()) as GitHubApiRepo[]
		let publicRepoCount = repos.length

		if (userResponse?.ok) {
			const user = (await userResponse.json()) as GitHubApiUser
			publicRepoCount = user.public_repos
		}

		const ownedRepos = repos
			.filter((repo) => !repo.fork && !repo.archived && !repo.private)
			.sort((first, second) => new Date(second.pushed_at).getTime() - new Date(first.pushed_at).getTime())

		const languageCounts = new Map<string, number>()
		for (const repo of ownedRepos) {
			if (repo.language) {
				languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1)
			}
		}

		const languages = [...languageCounts.entries()]
			.sort((first, second) => second[1] - first[1])
			.slice(0, 5)
			.map(([language]) => language)

		const recentRepos: GitHubRepoSummary[] = ownedRepos.slice(0, 6).map((repo) => ({
			name: repo.name,
			description: repo.description,
			url: repo.html_url,
			homepage: repo.homepage || null,
			language: repo.language,
			stars: repo.stargazers_count,
			forks: repo.forks_count,
			pushedAt: repo.pushed_at
		}))

		const commitGroups = await Promise.all(
			recentRepos.slice(0, COMMIT_REPO_LIMIT).map(async (repo): Promise<GitHubCommitSummary[]> => {
				try {
					const response = await fetchGitHub(
						`https://api.github.com/repos/${GITHUB_USERNAME}/${repo.name}/commits?per_page=2`
					)

					if (!response.ok) {
						return []
					}

					const repoCommits = (await response.json()) as GitHubApiCommit[]
					return repoCommits.map((commit) => ({
						repo: repo.name,
						message: commit.commit.message.split("\n")[0].trim(),
						sha: commit.sha.slice(0, 7),
						url: commit.html_url,
						date: commit.commit.author?.date ?? commit.commit.committer?.date ?? repo.pushedAt
					}))
				} catch {
					return []
				}
			})
		)

		const commits = commitGroups
			.flat()
			.filter((commit) => commit.message.length > 0)
			.sort((first, second) => new Date(second.date).getTime() - new Date(first.date).getTime())
			.slice(0, 6)

		const data: GitHubActivityData = {
			username: GITHUB_USERNAME,
			profileUrl: `https://github.com/${GITHUB_USERNAME}`,
			fetchedAt: new Date().toISOString(),
			stats: {
				publicRepos: publicRepoCount,
				totalStars: ownedRepos.reduce((total, repo) => total + repo.stargazers_count, 0),
				languages
			},
			repos: recentRepos,
			commits
		}

		latestGitHubActivity = data
		return NextResponse.json(data, { headers: CACHE_HEADERS })
	} catch (error) {
		console.error("GitHub activity fetch failed:", error)

		if (latestGitHubActivity) {
			return NextResponse.json(latestGitHubActivity, {
				headers: { ...CACHE_HEADERS, "X-GitHub-Activity": "stale" }
			})
		}

		return NextResponse.json(
			{ error: "Unable to load GitHub activity right now." },
			{ status: 502, headers: { "Cache-Control": "no-store" } }
		)
	}
}
