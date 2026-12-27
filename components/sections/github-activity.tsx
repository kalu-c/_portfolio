"use client"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { formatRelativeTime } from "@/lib/format"
import type { GitHubActivityData } from "@/types/github"
import { ArrowUpRight, GitCommitHorizontal, Github, Star } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

const languageColors: Record<string, string> = {
	C: "#555555",
	CPlusPlus: "#f34b7d",
	CSS: "#663399",
	Dart: "#0175C2",
	Go: "#00ADD8",
	HTML: "#e34c26",
	Java: "#b07219",
	JavaScript: "#f1e05a",
	Kotlin: "#A97BFF",
	PHP: "#4F5D95",
	Python: "#3572A5",
	Rust: "#dea584",
	Shell: "#89e051",
	Svelte: "#ff3e00",
	Swift: "#F05138",
	TypeScript: "#3178c6",
	Vue: "#41b883"
}

const numberFormatter = new Intl.NumberFormat("en-US")

function LoadingState() {
	return (
		<div className="p-5 md:p-8">
			<div className="grid gap-4 border-b pb-7 sm:grid-cols-3">
				{[0, 1, 2].map((item) => (
					<div key={item} className="space-y-3">
						<Skeleton className="h-3 w-24" />
						<Skeleton className="h-9 w-16" />
					</div>
				))}
			</div>
			<div className="grid gap-8 pt-7 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.85fr)]">
				<div className="grid gap-3 sm:grid-cols-2">
					{[0, 1, 2, 3].map((item) => (
						<Skeleton key={item} className="h-36 rounded-2xl" />
					))}
				</div>
				<div className="space-y-3">
					{[0, 1, 2, 3].map((item) => (
						<Skeleton key={item} className="h-16 rounded-xl" />
					))}
				</div>
			</div>
		</div>
	)
}

export default function GitHubActivity() {
	const [data, setData] = useState<GitHubActivityData | null>(null)
	const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")

	useEffect(() => {
		const controller = new AbortController()

		fetch("/api/github", { cache: "no-store", signal: controller.signal })
			.then(async (response) => {
				if (!response.ok) {
					throw new Error("Unable to load GitHub activity")
				}

				return (await response.json()) as GitHubActivityData
			})
			.then((payload) => {
				setData(payload)
				setStatus("ready")
			})
			.catch((error: unknown) => {
				if (error instanceof DOMException && error.name === "AbortError") {
					return
				}

				setStatus("error")
			})

		return () => controller.abort()
	}, [])

	return (
		<section
			id="github"
			aria-labelledby="github-heading"
			className="pb-20 pt-6 md:px-10 md:pb-28 md:pt-10"
		>
			<div className="mb-8 flex items-end justify-between gap-6">
				<div>
					<p className="text-lg">/Open source</p>
					<h2
						id="github-heading"
						className="mt-2 text-[clamp(2.75rem,2.2rem+2vw,4.5rem)] font-korium font-light leading-none"
					>
						Built in public.
					</h2>
				</div>
				<span className="text-muted-dark max-md:hidden">(05)</span>
			</div>

			<div className="overflow-hidden rounded-3xl border bg-white">
				<div className="flex flex-col gap-6 border-b p-5 md:p-8 lg:flex-row lg:items-end lg:justify-between">
					<div className="max-w-2xl">
						<div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-dark">
							<span className="relative flex size-2">
								<span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
								<span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
							</span>
							Live from GitHub
						</div>
						<p className="mt-4 text-2xl leading-snug tracking-tight md:text-3xl">
							Recent repos, stars, and commits — straight from my GitHub.
						</p>
					</div>

					<Button asChild variant="outline" className="self-start rounded-full lg:self-auto">
						<Link href="https://github.com/KALU-c" target="_blank" rel="noreferrer">
							<Github />
							@KALU-c
							<ArrowUpRight />
						</Link>
					</Button>
				</div>

				{status === "loading" ? <LoadingState /> : null}

				{status === "error" ? (
					<div className="flex flex-col items-start gap-4 p-5 md:p-8">
						<p className="max-w-xl text-muted-dark">
							GitHub is taking a short break. You can still browse the latest work directly on my profile.
						</p>
						<Button asChild variant="outline" className="rounded-full">
							<Link href="https://github.com/KALU-c" target="_blank" rel="noreferrer">
								<Github />
								Open GitHub
								<ArrowUpRight />
							</Link>
						</Button>
					</div>
				) : null}

				{status === "ready" && data ? (
					<>
						<div className="grid gap-5 border-b p-5 md:grid-cols-3 md:p-8">
							<div>
								<p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-dark">Public repos</p>
								<p className="mt-2 text-3xl font-medium tracking-tight">{numberFormatter.format(data.stats.publicRepos)}</p>
							</div>
							<div>
								<p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-dark">Stars earned</p>
								<p className="mt-2 text-3xl font-medium tracking-tight">{numberFormatter.format(data.stats.totalStars)}</p>
							</div>
							<div>
								<p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-dark">Most used</p>
								<div className="mt-2 flex flex-wrap gap-2">
									{data.stats.languages.map((language) => (
										<span key={language} className="rounded-full border bg-muted px-2.5 py-1 text-xs">
											{language}
										</span>
									))}
								</div>
							</div>
						</div>

						<div className="grid gap-8 p-5 md:p-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.85fr)]">
							<div>
								<h3 className="text-sm font-medium uppercase tracking-[0.16em] text-muted-dark">
									Recently pushed repos
								</h3>
								<div className="mt-4 grid gap-3 sm:grid-cols-2">
									{data.repos.map((repo) => (
										<Link
											key={repo.name}
											href={repo.url}
											target="_blank"
											rel="noreferrer"
											className="group flex min-h-[156px] flex-col justify-between rounded-2xl border p-4 transition-colors hover:bg-secondary"
										>
											<div className="flex items-start justify-between gap-3">
												<div className="min-w-0">
													<p className="truncate font-medium">{repo.name}</p>
													<p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-dark">
														{repo.description || "Public project on GitHub."}
													</p>
												</div>
												<ArrowUpRight className="size-4 shrink-0 text-muted-dark transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
											</div>

											<div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-dark">
												{repo.language ? (
													<span className="inline-flex items-center gap-1.5">
														<span
															className="size-2 rounded-full"
															style={{ backgroundColor: languageColors[repo.language] ?? "#71717a" }}
														/>
														{repo.language}
													</span>
												) : null}
												<span className="inline-flex items-center gap-1">
													<Star className="size-3.5" />
													{numberFormatter.format(repo.stars)}
												</span>
												<span>{formatRelativeTime(repo.pushedAt)}</span>
											</div>
										</Link>
									))}
								</div>
							</div>

							<div>
								<h3 className="text-sm font-medium uppercase tracking-[0.16em] text-muted-dark">
									Recent commits
								</h3>
								{data.commits.length > 0 ? (
									<div className="mt-4 space-y-3">
										{data.commits.map((commit) => (
											<Link
												key={`${commit.repo}-${commit.sha}`}
												href={commit.url}
												target="_blank"
												rel="noreferrer"
												className="group flex items-start gap-3 rounded-xl border p-3 transition-colors hover:bg-secondary"
											>
												<span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border bg-muted">
													<GitCommitHorizontal className="size-3.5" />
												</span>
												<span className="min-w-0">
													<span className="line-clamp-2 text-sm font-medium leading-snug">{commit.message}</span>
													<span className="mt-1 block truncate text-xs text-muted-dark">
														{commit.repo} · {commit.sha} · {formatRelativeTime(commit.date)}
													</span>
												</span>
											</Link>
										))}
									</div>
								) : (
									<p className="mt-4 rounded-2xl border border-dashed p-5 text-sm leading-relaxed text-muted-dark">
										No public pushes in the recent activity window. The repositories above are still the best place to see what&apos;s new.
									</p>
								)}
							</div>
						</div>
					</>
				) : null}
			</div>
		</section>
	)
}
