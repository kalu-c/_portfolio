export type GitHubRepoSummary = {
	name: string
	description: string | null
	url: string
	homepage: string | null
	language: string | null
	stars: number
	forks: number
	pushedAt: string
}

export type GitHubCommitSummary = {
	repo: string
	message: string
	sha: string
	url: string
	date: string
}

export type GitHubActivityData = {
	username: string
	profileUrl: string
	fetchedAt: string
	stats: {
		publicRepos: number
		totalStars: number
		languages: string[]
	}
	repos: GitHubRepoSummary[]
	commits: GitHubCommitSummary[]
}
