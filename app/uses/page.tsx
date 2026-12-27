import NavBar from "@/components/NavBar"
import Footer from "@/components/sections/footer"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/constants/site"
import { createPageMetadata } from "@/lib/seo"
import {
	ArrowLeft,
	ArrowRight,
	ArrowUpRight,
	Code2,
	Laptop,
	Layers,
	Monitor,
	Rocket,
	Type,
	Workflow
} from "lucide-react"
import Link from "next/link"

export const metadata = createPageMetadata({
	title: "Uses",
	description:
		"The hardware, editor, stack, fonts, deployment setup, and daily workflow behind Endekalu Zemenu's work.",
	path: "/uses",
	imagePath: "/opengraph-image",
	imageAlt: "Uses — Kalu"
})

type UseItem = {
	label: string
	value: string
}

type UseSection = {
	id: string
	eyebrow: string
	title: string
	description: string
	icon: typeof Laptop
	items: UseItem[]
}

const sections: UseSection[] = [
	{
		id: "hardware",
		eyebrow: "/Hardware",
		title: "The machine.",
		description: "A compact Linux laptop that can run the full build, preview, and design loop.",
		icon: Laptop,
		items: [
			{ label: "Laptop", value: "Lenovo ThinkPad X1 Carbon 7th · 20QES0U700" },
			{ label: "Processor", value: "Intel Core i7-8665U · 4 cores / 8 threads" },
			{ label: "Memory", value: "16 GB RAM" },
			{ label: "Displays", value: "14-inch AU Optronics 1920×1080 built-in · Lenovo P27h-28 2560×1440 external" },
			{ label: "Operating system", value: "Omarchy Linux · kernel 7.3.10-6-omarchy" }
		]
	},
	{
		id: "environment",
		eyebrow: "/Environment",
		title: "The desktop.",
		description: "A tiling workspace that keeps code, previews, terminals, and notes within reach.",
		icon: Monitor,
		items: [
			{ label: "Window manager", value: "Hyprland on Omarchy Linux" },
			{ label: "Shell", value: "Bash" },
			{ label: "Workspaces", value: "Separate spaces for editor, browser previews, terminal, and design review" },
			{ label: "Daily tools", value: "Bun, Node.js 26, Git, GitHub CLI, Vercel CLI" }
		]
	},
	{
		id: "editor",
		eyebrow: "/Editor",
		title: "The writing space.",
		description: "Most work happens in VS Code, with Cursor and Neovim for specific passes.",
		icon: Code2,
		items: [
			{ label: "Primary editor", value: "VS Code 1.151.1 · EDITOR=code" },
			{ label: "AI-assisted passes", value: "Cursor 3.36.4" },
			{ label: "Quick terminal edits", value: "Neovim 0.12.6" },
			{ label: "Working style", value: "TypeScript-first, terminal-driven, and checked with ESLint" }
		]
	},
	{
		id: "stack",
		eyebrow: "/Stack",
		title: "The toolbox.",
		description: "The tools I reach for when building web, mobile, desktop, and backend products.",
		icon: Layers,
		items: [
			{ label: "Frontend", value: "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, Base UI / Radix" },
			{ label: "Backend", value: "Bun, Hono, Node.js, Prisma, PostgreSQL, Redis, Better Auth" },
			{ label: "Mobile & desktop", value: "Expo / React Native, Tauri, Rust" },
			{ label: "Services & design", value: "Vercel, Cloudinary, Chapa, EasyPay, GitHub, Figma" }
		]
	},
	{
		id: "fonts",
		eyebrow: "/Fonts",
		title: "The type system.",
		description: "Three typefaces give the portfolio an editorial voice without slowing it down.",
		icon: Type,
		items: [
			{ label: "Bricolage Grotesque", value: "Interface and body copy · loaded with next/font/google" },
			{ label: "Korium", value: "Display headings and oversized typography · loaded with next/font/local" },
			{ label: "Telma", value: "Expressive accents in the hero · loaded with next/font/local" },
			{ label: "Scale", value: "Fluid clamp() sizing, tight tracking, and generous body line height" }
		]
	},
	{
		id: "deployment",
		eyebrow: "/Deployment",
		title: "From commit to live.",
		description: "A short path from local build to a verified production URL.",
		icon: Rocket,
		items: [
			{ label: "Hosting", value: "Vercel for Next.js apps and serverless functions" },
			{ label: "Source", value: "GitHub · main is the production branch" },
			{ label: "Analytics", value: "Vercel Analytics" },
			{ label: "Media", value: "Vercel Blob for uploaded assets when a project needs it" },
			{ label: "Release check", value: "bun run build locally before pushing, then verify the live deployment" }
		]
	},
	{
		id: "workflow",
		eyebrow: "/Daily workflow",
		title: "How the work moves.",
		description: "A repeatable loop that keeps projects focused, reviewable, and easy to ship.",
		icon: Workflow,
		items: [
			{ label: "01 · Define", value: "Write down the smallest useful slice and the outcome it serves." },
			{ label: "02 · Build", value: "Design and build in parallel with real content, checking mobile and dark mode as I go." },
			{ label: "03 · Reuse", value: "Keep data typed and components reusable so a new feature doesn't fork the system." },
			{ label: "04 · Ship", value: "Commit each feature separately, push to main, and verify the Vercel deployment." },
			{ label: "05 · Review", value: "Use the live site to find rough edges, then tighten details in the next pass." }
		]
	}
]

export default function UsesPage() {
	const isExternalBooking = /^https?:\/\//.test(siteConfig.availability.bookingUrl)

	return (
		<main className="w-full">
			<div className="md:px-[50px] xl:px-[180px] px-3">
				<NavBar />

				<article className="pb-24 pt-28 md:pt-36">
					<Link
						href="/"
						className="group inline-flex items-center gap-2 text-sm text-muted-dark transition-colors hover:text-primary"
					>
						<ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
						Back home
					</Link>

					<header className="border-b pb-14 pt-8">
						<p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-dark">
							/Uses
						</p>
						<h1 className="mt-5 text-[clamp(3.25rem,8vw,8.5rem)] font-korium font-light leading-[0.9]">
							The setup.
						</h1>
						<p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-dark md:text-xl">
							Hardware, editor, stack, fonts, deployment, and the daily workflow behind the work.
						</p>
						<div className="mt-8 flex flex-wrap gap-3">
							<Button asChild size="lg" className="rounded-full">
								<Link href="/contact">
									Start a conversation
									<ArrowRight />
								</Link>
							</Button>
							<Button asChild size="lg" variant="outline" className="rounded-full">
								<a
									href={siteConfig.availability.bookingUrl}
									{...(isExternalBooking
										? { target: "_blank", rel: "noopener noreferrer" }
										: {})}
								>
									{siteConfig.availability.bookingLabel}
									<ArrowUpRight />
								</a>
							</Button>
						</div>
					</header>

					<div>
						{sections.map((section) => {
							const Icon = section.icon

							return (
								<section
									key={section.id}
									id={section.id}
									aria-labelledby={`${section.id}-heading`}
									className="grid gap-10 border-b py-14 md:py-20 lg:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.7fr)] lg:gap-16"
								>
									<div>
										<p className="flex items-center gap-2 text-sm font-medium">
											<Icon className="size-4" />
											{section.eyebrow}
										</p>
										<h2
											id={`${section.id}-heading`}
											className="mt-2 text-3xl font-medium tracking-tight md:text-4xl"
										>
											{section.title}
										</h2>
										<p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-dark md:text-base">
											{section.description}
										</p>
									</div>

									<dl className="grid gap-3">
										{section.items.map((item) => (
											<div
												key={item.label}
												className="grid gap-2 rounded-2xl border bg-card p-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-6 sm:p-5"
											>
												<dt className="text-xs font-medium uppercase tracking-[0.14em] text-muted-dark">
													{item.label}
												</dt>
												<dd className="text-sm leading-relaxed text-primary md:text-base">
													{item.value}
												</dd>
											</div>
										))}
									</dl>
								</section>
							)
						})}
					</div>
				</article>
			</div>

			<Footer />
		</main>
	)
}
