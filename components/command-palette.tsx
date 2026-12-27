"use client"

import { projects } from "@/constants/projects"
import { cn } from "@/lib/utils"
import {
	KBarAnimator,
	KBarPortal,
	KBarPositioner,
	KBarProvider,
	KBarResults,
	KBarSearch,
	useMatches,
	useRegisterActions,
	type Action
} from "kbar"
import { useLenis } from "lenis/react"
import {
	ArrowUpRight,
	Code2,
	FileDown,
	Folder,
	Github,
	Home,
	Laptop,
	Layers,
	Linkedin,
	Mail,
	MessageCircle,
	Search,
	Send,
	User,
	Workflow
} from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import { useMemo, type ReactNode } from "react"

const navigationItems = [
	{ id: "home", label: "Home", subtitle: "Top of the page", href: "/", icon: Home, keywords: ["start", "intro"] },
	{ id: "projects", label: "Projects", subtitle: "Selected case studies", href: "/#projects", icon: Folder, keywords: ["work", "case studies", "portfolio"] },
	{ id: "about", label: "About", subtitle: "Background and skills", href: "/#about", icon: User, keywords: ["bio", "story", "skills"] },
	{ id: "services", label: "Services", subtitle: "What I do", href: "/#services", icon: Layers, keywords: ["offerings", "what I do"] },
	{ id: "process", label: "Process", subtitle: "How I work", href: "/#process", icon: Workflow, keywords: ["how I work", "steps"] },
	{ id: "github", label: "GitHub Activity", subtitle: "Open source and commits", href: "/#github", icon: Code2, keywords: ["open source", "commits", "repositories"] },
	{ id: "guestbook", label: "Guestbook", subtitle: "Leave a note", href: "/#guestbook", icon: MessageCircle, keywords: ["notes", "reactions", "say hi"] },
	{ id: "uses", label: "Uses", subtitle: "Hardware, tools, and workflow", href: "/uses", icon: Laptop, keywords: ["setup", "gear", "stack", "editor", "workflow"] },
	{ id: "contact", label: "Contact", subtitle: "Start a conversation", href: "/contact", icon: Mail, keywords: ["hire", "message", "email"] }
]

const externalItems = [
	{
		id: "github-profile",
		label: "GitHub profile",
		subtitle: "github.com/KALU-c",
		href: "https://github.com/KALU-c",
		icon: Github,
		keywords: ["code", "repositories", "open source"]
	},
	{
		id: "linkedin",
		label: "LinkedIn",
		subtitle: "linkedin.com/in/endekalu",
		href: "https://linkedin.com/in/endekalu",
		icon: Linkedin,
		keywords: ["work", "experience", "network"]
	},
	{
		id: "telegram",
		label: "Telegram",
		subtitle: "t.me/real_kal",
		href: "https://t.me/real_kal",
		icon: Send,
		keywords: ["chat", "message", "contact"]
	},
	{
		id: "email",
		label: "Email Kalu",
		subtitle: "endekalu.dev@gmail.com",
		href: "mailto:endekalu.dev@gmail.com",
		icon: Mail,
		keywords: ["contact", "gmail", "hello"]
	},
	{
		id: "resume",
		label: "Download resume",
		subtitle: "PDF resume",
		href: "https://raw.githubusercontent.com/KALU-c/files/afb0b8bc9e8b19e426528f4160ad1d4aa835025d/Endekalu_Zemenu_Resume_2025.pdf",
		icon: FileDown,
		keywords: ["cv", "pdf", "experience"]
	}
]

const KBAR_OPTIONS = {
	toggleShortcut: "$mod+k",
	animations: { enterMs: 180, exitMs: 120 }
}

function CommandPaletteActions() {
	const router = useRouter()
	const pathname = usePathname()
	const lenis = useLenis()

	const actions = useMemo<Action[]>(() => {
		const select = (href: string) => {
			if (href.startsWith("http")) {
				window.open(href, "_blank", "noopener,noreferrer")
				return
			}

			if (href.startsWith("mailto:")) {
				window.location.href = href
				return
			}

			if (pathname === "/" && (href === "/" || href.startsWith("/#"))) {
				const targetId = href === "/" ? null : href.slice(2)
				const target = targetId ? document.getElementById(targetId) : null

				if (targetId && target) {
					window.history.replaceState(null, "", href)
					window.setTimeout(() => {
						if (lenis) {
							lenis.scrollTo(target, { offset: -88, duration: 1.1 })
						} else {
							target.scrollIntoView({ behavior: "smooth", block: "start" })
						}
					}, 140)
					return
				}

				if (href === "/") {
					window.history.replaceState(null, "", href)
					window.setTimeout(() => {
						if (lenis) {
							lenis.scrollTo(0, { duration: 1.1 })
						} else {
							window.scrollTo({ top: 0, behavior: "smooth" })
						}
					}, 140)
					return
				}
			}

			router.push(href)
		}

		const navigateActions: Action[] = navigationItems.map((item) => {
			const Icon = item.icon

			return {
				id: `nav-${item.id}`,
				name: item.label,
				subtitle: item.subtitle,
				keywords: item.keywords.join(","),
				section: { name: "Navigate", priority: 300 },
				icon: <Icon className="size-4" />,
				perform: () => select(item.href)
			}
		})

		const projectActions: Action[] = projects.map((project) => ({
			id: `project-${project.slug}`,
			name: project.title,
			subtitle: `${project.category} · ${project.year}`,
			keywords: [
				project.slug,
				project.category,
				...project.stack.flatMap((group) => group.items)
			].join(","),
			section: { name: "Projects", priority: 200 },
			icon: <Code2 className="size-4" />,
			perform: () => select(`/projects/${project.slug}`)
		}))

		const connectActions: Action[] = externalItems.map((item) => {
			const Icon = item.icon

			return {
				id: `connect-${item.id}`,
				name: item.label,
				subtitle: item.subtitle,
				keywords: item.keywords.join(","),
				section: { name: "Connect", priority: 100 },
				icon: <Icon className="size-4" />,
				perform: () => select(item.href)
			}
		})

		return [...navigateActions, ...projectActions, ...connectActions]
	}, [lenis, pathname, router])

	useRegisterActions(actions, [actions])
	return null
}

function CommandPaletteResults() {
	const { results } = useMatches()

	if (results.length === 0) {
		return (
			<div className="px-4 py-10 text-center text-sm text-muted-dark">
				No results found.
			</div>
		)
	}

	return (
		<KBarResults
			items={results}
			maxHeight={400}
			onRender={({ item, active }) => {
				if (typeof item === "string") {
					return (
						<div className="px-4 pb-1 pt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-dark">
							{item}
						</div>
					)
				}

				const isExternal =
					typeof item.section === "object" && item.section.name === "Connect"

				return (
					<div
						className={cn(
							"mx-2 flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm transition-colors",
							active ? "bg-muted" : "bg-transparent"
						)}
					>
						<span className="grid size-7 shrink-0 place-items-center rounded-lg border bg-background text-primary">
							{item.icon}
						</span>
						<span className="min-w-0 flex-1">
							<span className="block truncate font-medium">{item.name}</span>
							{item.subtitle ? (
								<span className="mt-0.5 block truncate text-xs text-muted-dark">
									{item.subtitle}
								</span>
							) : null}
						</span>
						{isExternal ? (
							<ArrowUpRight className="size-3.5 shrink-0 text-muted-dark" />
						) : null}
					</div>
				)
			}}
		/>
	)
}

function CommandPalette() {
	return (
		<KBarPortal>
			<KBarPositioner
				className="bg-black/50 backdrop-blur-[2px]"
				style={{ zIndex: 120, padding: "12vh 16px 16px" }}
			>
				<div
					role="dialog"
					aria-modal="true"
					aria-label="Command palette"
					className="w-full max-w-[640px]"
				>
					<KBarAnimator className="w-full overflow-hidden rounded-2xl border bg-background shadow-2xl">
						<div className="flex items-center gap-2.5 border-b px-4">
							<Search className="size-4 shrink-0 text-muted-dark" />
							<KBarSearch
								aria-label="Search commands"
								defaultPlaceholder="Search projects, sections, and links..."
								className="h-12 w-full bg-transparent text-sm text-primary outline-none placeholder:text-muted-dark"
							/>
						</div>

						<CommandPaletteResults />

						<div className="flex items-center justify-between border-t px-4 py-2 text-[11px] text-muted-dark">
							<span>Portfolio search</span>
							<span className="hidden items-center gap-1.5 sm:flex">
								<kbd className="rounded border bg-muted px-1.5 py-0.5">↑↓</kbd>
								navigate
								<kbd className="rounded border bg-muted px-1.5 py-0.5">↵</kbd>
								open
								<kbd className="rounded border bg-muted px-1.5 py-0.5">esc</kbd>
								close
							</span>
						</div>
					</KBarAnimator>
				</div>
			</KBarPositioner>
		</KBarPortal>
	)
}

export default function CommandPaletteProvider({ children }: { children: ReactNode }) {
	return (
		<KBarProvider options={KBAR_OPTIONS}>
			<CommandPaletteActions />
			{children}
			<CommandPalette />
		</KBarProvider>
	)
}
