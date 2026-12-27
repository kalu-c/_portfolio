import { projects } from "@/constants/projects"
import { siteConfig } from "@/constants/site"
import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date()

	return [
		{
			url: siteConfig.url,
			lastModified,
			changeFrequency: "weekly",
			priority: 1
		},
		{
			url: `${siteConfig.url}/uses`,
			lastModified,
			changeFrequency: "monthly",
			priority: 0.7
		},
		{
			url: `${siteConfig.url}/contact`,
			lastModified,
			changeFrequency: "monthly",
			priority: 0.6
		},
		...projects.map((project) => ({
			url: `${siteConfig.url}/projects/${project.slug}`,
			lastModified,
			changeFrequency: "monthly" as const,
			priority: 0.8
		}))
	]
}
