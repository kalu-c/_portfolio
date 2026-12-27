"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { Textarea } from "@/components/ui/textarea"
import { formatRelativeTime } from "@/lib/format"
import { guestbookSchema } from "@/schema/guestbook-schema"
import type {
	GuestbookCreateResponse,
	GuestbookEntry,
	GuestbookListResponse
} from "@/types/guestbook"
import { Loader2, MessageCircle, Send } from "lucide-react"
import type { FormEvent } from "react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

function getInitials(name: string) {
	return (
		name
			.trim()
			.split(/\s+/)
			.slice(0, 2)
			.map((part) => part.charAt(0))
			.join("")
			.toUpperCase() || "?"
	)
}

export default function Guestbook() {
	const [entries, setEntries] = useState<GuestbookEntry[]>([])
	const [configured, setConfigured] = useState(true)
	const [loadStatus, setLoadStatus] = useState<"loading" | "ready" | "error">("loading")
	const [name, setName] = useState("")
	const [message, setMessage] = useState("")
	const [website, setWebsite] = useState("")
	const [formError, setFormError] = useState<string | null>(null)
	const [isSubmitting, setIsSubmitting] = useState(false)

	useEffect(() => {
		const controller = new AbortController()

		fetch("/api/guestbook", { cache: "no-store", signal: controller.signal })
			.then(async (response) => {
				if (!response.ok) {
					throw new Error("Unable to load guestbook")
				}

				return (await response.json()) as GuestbookListResponse
			})
			.then((payload) => {
				setEntries(payload.entries)
				setConfigured(payload.configured)
				setLoadStatus("ready")
			})
			.catch((error: unknown) => {
				if (error instanceof DOMException && error.name === "AbortError") {
					return
				}

				setLoadStatus("error")
			})

		return () => controller.abort()
	}, [])

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		setFormError(null)

		const parsed = guestbookSchema.safeParse({ name, message })
		if (!parsed.success) {
			setFormError(parsed.error.issues[0]?.message ?? "Please check your note and try again.")
			return
		}

		setIsSubmitting(true)

		try {
			const response = await fetch("/api/guestbook", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ...parsed.data, website })
			})
			const payload = (await response.json().catch(() => null)) as GuestbookCreateResponse | null

			if (!response.ok) {
				throw new Error(payload?.error ?? "Unable to save your note right now.")
			}

			const entry = payload?.entry
			if (entry) {
				setEntries((current) => [entry, ...current].slice(0, 18))
			}

			setName("")
			setMessage("")
			setWebsite("")
			toast.success("Thanks for signing the guestbook.")
		} catch (error) {
			const errorMessage =
				error instanceof Error ? error.message : "Something went wrong. Please try again."
			setFormError(errorMessage)
			toast.error(errorMessage)
		} finally {
			setIsSubmitting(false)
		}
	}

	return (
		<section
			id="guestbook"
			aria-labelledby="guestbook-heading"
			className="pb-28 md:px-10 md:pb-40"
		>
			<div className="mb-8 flex items-end justify-between gap-6">
				<div>
					<p className="text-lg">/Guestbook</p>
					<h2
						id="guestbook-heading"
						className="mt-2 text-[clamp(2.75rem,2.2rem+2vw,4.5rem)] font-korium font-light leading-none"
					>
						Leave a little mark.
					</h2>
				</div>
				<span className="text-muted-dark max-md:hidden">(06)</span>
			</div>

			<div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
				<div className="flex min-h-[320px] flex-col justify-between rounded-3xl bg-primary p-6 text-primary-foreground md:p-8">
					<div>
						<p className="text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/50">
							Say hello
						</p>
						<p className="mt-4 text-3xl leading-tight tracking-tight md:text-4xl">
							Found something useful? Say hi.
						</p>
						<p className="mt-4 max-w-md text-sm leading-relaxed text-primary-foreground/60">
							Write a quick note for the next visitor. No account, no email, no algorithm.
						</p>
					</div>

					<div className="mt-8 flex flex-wrap gap-2 text-xs text-primary-foreground/60">
						<span className="rounded-full border border-primary-foreground/15 px-3 py-1.5">
							{entries.length} {entries.length === 1 ? "note" : "notes"}
						</span>
						<span className="rounded-full border border-primary-foreground/15 px-3 py-1.5">
							Public guestbook
						</span>
					</div>
				</div>

				<form onSubmit={handleSubmit} className="rounded-3xl border bg-card p-5 md:p-6">
					{configured === false ? (
						<div className="rounded-2xl border border-dashed p-5 text-sm leading-relaxed text-muted-dark">
							The guestbook is offline right now. Check back soon.
						</div>
					) : (
						<div className="space-y-4">
							<div className="space-y-2">
								<label htmlFor="guestbook-name" className="text-sm font-medium">
									Name
								</label>
								<Input
									id="guestbook-name"
									name="name"
									value={name}
									onChange={(event) => setName(event.target.value)}
									placeholder="Your name"
									autoComplete="name"
									maxLength={40}
									disabled={isSubmitting}
									className="h-11"
								/>
							</div>

							<div className="space-y-2">
								<div className="flex items-center justify-between gap-4">
									<label htmlFor="guestbook-message" className="text-sm font-medium">
										Message
									</label>
									<span className="text-xs text-muted-dark">{message.length}/280</span>
								</div>
								<Textarea
									id="guestbook-message"
									name="message"
									value={message}
									onChange={(event) => setMessage(event.target.value)}
									placeholder="A quick hello..."
									maxLength={280}
									disabled={isSubmitting}
									className="min-h-[120px] resize-none"
								/>
							</div>

							<div className="sr-only" aria-hidden="true">
								<label htmlFor="guestbook-website">Leave this empty</label>
								<Input
									id="guestbook-website"
									name="website"
									tabIndex={-1}
									autoComplete="off"
									value={website}
									onChange={(event) => setWebsite(event.target.value)}
								/>
							</div>

							{formError ? (
								<p role="alert" className="text-sm text-destructive">
									{formError}
								</p>
							) : null}

							<div className="flex flex-wrap items-center justify-between gap-3 pt-1">
								<p className="text-xs text-muted-dark">
									Notes are stored securely and shown publicly.
								</p>
								<Button
									type="submit"
									size="lg"
									disabled={isSubmitting}
									className="rounded-full"
								>
									{isSubmitting ? <Loader2 className="animate-spin" /> : <Send />}
									Sign guestbook
								</Button>
							</div>
						</div>
					)}
				</form>
			</div>

			<div className="mt-10">
				<div className="flex items-end justify-between gap-4">
					<div>
						<p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-dark">
							Recent notes
						</p>
						<p className="mt-1 text-sm text-muted-dark">
							A few words from people who stopped by.
						</p>
					</div>
					<MessageCircle className="size-5 text-muted-dark" />
				</div>

				{loadStatus === "loading" ? (
					<div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
						{[0, 1, 2].map((item) => (
							<Skeleton key={item} className="h-32 rounded-2xl" />
						))}
					</div>
				) : loadStatus === "error" ? (
					<div className="mt-5 rounded-2xl border border-dashed p-6 text-sm text-muted-dark">
						The notes couldn&apos;t be loaded right now. Try refreshing the page.
					</div>
				) : entries.length > 0 ? (
					<div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
						{entries.map((entry) => (
							<article
								key={entry.id}
								className="flex min-h-[140px] flex-col justify-between rounded-2xl border bg-card p-4"
							>
								<p className="text-sm leading-relaxed text-muted-dark">
									&ldquo;{entry.message}&rdquo;
								</p>
								<div className="mt-5 flex items-center gap-3">
									<span className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-medium">
										{getInitials(entry.name)}
									</span>
									<div className="min-w-0">
										<p className="truncate text-sm font-medium">{entry.name}</p>
										<p className="text-xs text-muted-dark">
											{formatRelativeTime(entry.createdAt)}
										</p>
									</div>
								</div>
							</article>
						))}
					</div>
				) : (
					<div className="mt-5 rounded-2xl border border-dashed p-8 text-center text-sm text-muted-dark">
						No notes yet — be the first to sign.
					</div>
				)}
			</div>
		</section>
	)
}
