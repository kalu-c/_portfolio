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

export type ProjectOutcome = {
	value: string
	label: string
	detail: string
}

export type ProjectDecision = {
	title: string
	decision: string
	tradeoff: string
}

export type ProjectFlowStep = {
	title: string
	description: string
	tech?: string
}

export type ProjectArchitecture = {
	title: string
	description: string
	steps: ProjectFlowStep[]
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
	role: string
	timeline: string
	team: string
	outcomes: ProjectOutcome[]
	decisions: ProjectDecision[]
	architecture?: ProjectArchitecture
	link?: string
	linkLabel?: string
	repo?: string
}

export type ProjectCardProps = Pick<
	Project,
	"slug" | "title" | "description" | "src" | "year" | "category"
>
