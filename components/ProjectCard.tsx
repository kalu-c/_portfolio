import type { ProjectCardProps } from "@/types/project"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const ProjectCard = ({ slug, title, description, src, year, category }: ProjectCardProps) => (
	<article className="h-full">
		<Link
			href={`/projects/${slug}`}
			aria-label={`View ${title} case study`}
			className="group flex h-full flex-col gap-4 rounded-2xl border bg-white p-2.5 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
		>
			<div className="relative aspect-[8/5] overflow-hidden rounded-xl border bg-muted">
				<Image
					src={src}
					alt=""
					fill
					sizes="(min-width: 1280px) 38vw, (min-width: 1024px) 44vw, 100vw"
					className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]"
				/>
			</div>

			<div className="flex items-start justify-between gap-4 px-2 pb-2">
				<div className="space-y-2">
					<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
						<h3 className="text-xl font-medium leading-tight">{title}</h3>
						<span className="text-sm text-muted-dark">{year}</span>
					</div>
					<p className="max-w-prose text-sm leading-relaxed text-muted-dark">{description}</p>
					<p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-dark">{category}</p>
				</div>
				<span className="grid size-9 shrink-0 place-items-center rounded-full border transition-colors group-hover:bg-primary group-hover:text-primary-foreground" aria-hidden="true">
					<ArrowUpRight size={17} />
				</span>
			</div>
		</Link>
	</article>
)

export default ProjectCard
