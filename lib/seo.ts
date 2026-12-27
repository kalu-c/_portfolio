import { siteConfig } from "@/constants/site"
import type { Project } from "@/types/project"
import type { Metadata } from "next"

export const OG_IMAGE_SIZE = {
	width: 1200,
	height: 630
}

export const DEFAULT_OG_IMAGE = "/opengraph-image"

export function absoluteUrl(path = "/") {
	return new URL(path, siteConfig.url).toString()
}

type PageMetadataOptions = {
	title?: string
	description: string
	path: string
	type?: "website" | "article"
	imagePath?: string
	imageAlt?: string
}

export function createPageMetadata({
	title,
	description,
	path,
	type = "website",
	imagePath = DEFAULT_OG_IMAGE,
	imageAlt
}: PageMetadataOptions): Metadata {
	const fullTitle = title ? `${title} — ${siteConfig.shortName}` : siteConfig.title
	const image = {
		url: imagePath,
		width: OG_IMAGE_SIZE.width,
		height: OG_IMAGE_SIZE.height,
		alt: imageAlt ?? fullTitle
	}

	return {
		...(title ? { title } : { title: { absolute: siteConfig.title } }),
		description,
		alternates: { canonical: path },
		openGraph: {
			type,
			locale: "en_US",
			url: absoluteUrl(path),
			siteName: siteConfig.shortName,
			title: fullTitle,
			description,
			images: [image]
		},
		twitter: {
			card: "summary_large_image",
			title: fullTitle,
			description,
			images: [imagePath]
		}
	}
}

export function getPersonJsonLd() {
	return {
		"@type": "Person",
		"@id": `${siteConfig.url}/#person`,
		name: siteConfig.name,
		alternateName: siteConfig.shortName,
		url: siteConfig.url,
		jobTitle: "Full-stack developer and designer",
		email: `mailto:${siteConfig.email}`,
		telephone: siteConfig.phoneHref.replace("tel:", ""),
		address: {
			"@type": "PostalAddress",
			addressLocality: "Addis Ababa",
			addressCountry: "ET"
		},
		sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.telegram],
		knowsAbout: [
			"Next.js",
			"React",
			"TypeScript",
			"Tailwind CSS",
			"PostgreSQL",
			"Prisma",
			"React Native",
			"Tauri",
			"Product design"
		]
	}
}

export function getWebSiteJsonLd() {
	return {
		"@type": "WebSite",
		"@id": `${siteConfig.url}/#website`,
		url: siteConfig.url,
		name: siteConfig.shortName,
		description: siteConfig.description,
		inLanguage: "en",
		publisher: { "@id": `${siteConfig.url}/#person` }
	}
}

export function getProjectJsonLd(project: Project) {
	const projectUrl = absoluteUrl(`/projects/${project.slug}`)
	const image = absoluteUrl(project.screenshots[0]?.src ?? project.src)

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "CreativeWork",
				"@id": `${projectUrl}/#case-study`,
				name: project.title,
				description: project.description,
				url: projectUrl,
				image,
				genre: project.category,
				dateCreated: String(project.year),
				inLanguage: "en",
				creator: {
					"@type": "Person",
					"@id": `${siteConfig.url}/#person`,
					name: siteConfig.name,
					url: siteConfig.url
				},
				keywords: [
					project.category,
					project.role,
					...project.stack.flatMap((group) => group.items)
				].join(", ")
			},
			{
				"@type": "BreadcrumbList",
				"@id": `${projectUrl}/#breadcrumb`,
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Home",
						item: siteConfig.url
					},
					{
						"@type": "ListItem",
						position: 2,
						name: "Projects",
						item: `${siteConfig.url}/#projects`
					},
					{
						"@type": "ListItem",
						position: 3,
						name: project.title,
						item: projectUrl
					}
				]
			}
		]
	}
}

export function serializeJsonLd(data: unknown) {
	return JSON.stringify(data).replace(/</g, "\\u003c")
}
