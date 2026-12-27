import { projects } from "@/constants/projects"
import { createOgImage } from "@/lib/og"

export const alt = "Project case study by Kalu"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export function generateStaticParams() {
	return projects.map(({ slug }) => ({ slug }))
}

export default async function Image({
	params
}: {
	params: Promise<{ slug: string }>
}) {
	const { slug } = await params
	const project = projects.find((item) => item.slug === slug)

	if (!project) {
		return createOgImage({
			eyebrow: "KALU / CASE STUDY",
			title: "Project not found.",
			description: "Explore selected product, platform, and open-source work by Endekalu Zemenu.",
			meta: ["Portfolio", "Case studies"],
			footer: "Endekalu Zemenu",
			titleSize: 88
		})
	}

	const titleSize =
		project.title.length > 28 ? 58 : project.title.length > 18 ? 72 : 92

	return createOgImage({
		eyebrow: "KALU / CASE STUDY",
		title: project.title,
		description: project.description,
		meta: [project.category, `${project.year}`],
		footer: "Endekalu Zemenu",
		titleSize
	})
}
