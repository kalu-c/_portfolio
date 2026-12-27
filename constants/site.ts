const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kalu.dev").replace(/\/$/, "")

const fallbackBookingUrl =
	"mailto:endekalu.dev@gmail.com?subject=Intro%20call%20with%20Kalu"

export const siteConfig = {
	name: "Endekalu Zemenu",
	shortName: "Kalu",
	title: "Kalu — Full-stack developer & designer",
	description:
		"Portfolio of Endekalu Zemenu (Kalu), a full-stack developer and designer building fast web, mobile, and desktop products.",
	url: siteUrl,
	location: "Addis Ababa, Ethiopia",
	email: "endekalu.dev@gmail.com",
	phone: "+251 934 898 608",
	phoneHref: "tel:+251934898608",
	github: "https://github.com/KALU-c",
	linkedin: "https://linkedin.com/in/endekalu",
	telegram: "https://t.me/real_kal",
	resume:
		"https://raw.githubusercontent.com/KALU-c/files/afb0b8bc9e8b19e426528f4160ad1d4aa835025d/Endekalu_Zemenu_Resume_2025.pdf",
	availability: {
		status: "Open to freelance / full-time",
		responseTime: "Replies within 1 business day",
		preferred: ["Full-stack web", "SaaS products", "Product design"],
		bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? fallbackBookingUrl,
		bookingLabel: "Book an intro call"
	},
	keywords: [
		"Endekalu Zemenu",
		"Kalu",
		"Full-stack developer",
		"Next.js developer",
		"React developer",
		"TypeScript",
		"Product designer",
		"Addis Ababa developer",
		"Ethiopia software engineer"
	]
} as const
