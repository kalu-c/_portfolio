export type ProjectStackGroup = {
	label: string
	items: string[]
}

export type ProjectScreenshot = {
	src: string
	alt: string
	caption: string
	orientation?: "landscape" | "portrait"
	fit?: "cover" | "contain"
}

export type Project = {
	slug: string
	title: string
	description: string
	src: string
	year: number
	category: string
	status: string
	problem: string
	approach: string
	stack: ProjectStackGroup[]
	highlights: string[]
	screenshots: ProjectScreenshot[]
	link?: string
	linkLabel?: string
	repo?: string
}

export type ProjectCardProps = Pick<
	Project,
	"slug" | "title" | "description" | "src" | "year" | "category"
>
