import { siteConfig } from "@/constants/site"
import { createOgImage } from "@/lib/og"

export const alt = siteConfig.title
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
	return createOgImage({
		eyebrow: "KALU / PORTFOLIO",
		title: "Full-stack developer & designer.",
		description: siteConfig.description,
		meta: [siteConfig.availability.status, "Addis Ababa, ET"],
		footer: "Endekalu Zemenu",
		titleSize: 80
	})
}
