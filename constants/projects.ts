import type { Project } from "@/types/project"

export const projects: Project[] = [
	{
		slug: "open-bible",
		title: "Open Bible",
		description: "An offline Bible reader and study app for Linux, Windows, and macOS, with English and Amharic reading on the web.",
		src: "/projects/open-bible.webp",
		year: 2026,
		category: "Desktop & Web",
		status: "Live",
		problem: "Bible study tools often split reading, listening, and note-taking across accounts and cloud services. Readers needed a calm, private space that still worked without a connection, plus a lightweight web experience for English and Amharic reading.",
		approach: "I built an offline-first Tauri desktop app around a local SQLite library, with notes, highlights, bookmarks, search, and chapter audio. A focused web reader complements the desktop app with English and Amharic access without getting in the way of the text.",
		stack: [
			{ label: "App", items: ["Tauri", "React", "TypeScript", "Vite"] },
			{ label: "Data", items: ["SQLite", "Prisma"] },
			{ label: "Interface", items: ["TipTap", "Radix UI", "Tailwind CSS"] },
		],
		highlights: [
			"Offline reading, search, notes, bookmarks, and highlights stored locally.",
			"Cross-platform desktop installers for Windows, macOS, and Linux.",
			"English and Amharic reading available on the web.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/open-bible/desktop.webp",
				alt: "Open Bible homepage with the desktop app preview",
				caption: "Homepage and desktop app preview",
			},
			{
				src: "/projects/case-studies/open-bible/mobile.webp",
				alt: "Open Bible mobile homepage",
				caption: "Responsive web reading experience",
				orientation: "portrait",
			},
		],
		link: "https://openbible.kalu.dev",
		repo: "https://github.com/KALU-c/bible-app"
	},
	{
		slug: "hmyc-church",
		title: "HMYC Church",
		description: "A bilingual church website for sermons, ministries, and events, with a CMS the church team can manage.",
		src: "/projects/hmyc.webp",
		year: 2026,
		category: "Church Website & CMS",
		status: "Live",
		problem: "HMYC needed one bilingual home for service times, sermons, ministries, events, giving, and visitor information. The church team also needed to publish changes themselves without waiting on a developer.",
		approach: "I built a localized Next.js site backed by Payload CMS on PostgreSQL. Editors manage services, ministries, sermons, events, pastors, giving details, and church settings from the admin panel, while visitors can switch between English and Amharic on the same page.",
		stack: [
			{ label: "Web", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
			{ label: "CMS", items: ["Payload CMS", "PostgreSQL", "Vercel Blob"] },
			{ label: "Delivery", items: ["Vercel", "GraphQL"] },
		],
		highlights: [
			"English and Amharic routes with localized metadata and sitemaps.",
			"Admin-managed sermons, ministries, events, pastors, services, and giving details.",
			"Publishing clears page caches so updates appear immediately.",
			"Visitor flows for planning a visit, prayer requests, and giving.",
		],
		screenshots: [
			{
				src: "/projects/hmyc.webp",
				alt: "HMYC Church homepage with bilingual navigation",
				caption: "Bilingual church homepage",
			},
		],
		link: "https://hmyc.et",
		repo: "https://github.com/KALU-c/hmyc"
	},
	{
		slug: "betna",
		title: "Betna",
		description: "An Ethiopian real estate app for finding homes to rent or buy and connecting with property owners.",
		src: "/projects/betna.webp",
		year: 2026,
		category: "Marketplace Platform",
		status: "Live",
		problem: "Finding a home, guest house, car, or vehicle in Ethiopia often means scattered messages and classifieds. Seekers need trustworthy listings they can filter and browse, while owners and admins need one moderated pipeline across very different listing types.",
		approach: "Betna is a multi-platform marketplace built around a unified listing model: an Expo mobile app for browsing, a Next.js web presence, a Next.js admin console for moderation, and a Bun/Hono API backed by PostgreSQL, Redis, and Typesense. Phone OTP authentication, signed Cloudinary uploads, favorites, notifications, ratings, and city facets work across five listing types.",
		stack: [
			{ label: "Mobile", items: ["React Native", "Expo", "Expo Router", "TanStack Query"] },
			{ label: "Web & admin", items: ["Next.js", "React", "Tailwind CSS", "TanStack Table"] },
			{ label: "API", items: ["Bun", "Hono", "Better Auth", "Zod", "Cloudinary", "Typesense"] },
			{ label: "Data", items: ["PostgreSQL", "Prisma", "Redis"] },
		],
		highlights: [
			"Rental houses, guest houses, rental cars, house sales, and car sales share one catalog and moderation flow.",
			"Phone-OTP accounts, 30-day sessions, favorites, ratings, and bilingual notifications.",
			"Cursor-paginated filters, city facets, map coordinates, and listing moderation.",
			"Signed direct uploads keep image bytes off the API.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/betna/desktop.webp",
				alt: "Betna landing page with app screenshots",
				caption: "Marketplace landing page",
			},
			{
				src: "/projects/case-studies/betna/mobile.webp",
				alt: "Betna mobile landing page",
				caption: "Mobile web experience",
				orientation: "portrait",
			},
		],
		link: "https://betna.kalu.dev",
		repo: "https://github.com/KALU-c/betna"
	},
	{
		slug: "logos-training-center",
		title: "LOGOS Training Center",
		description: "A training center website for exploring courses in graphic design, fashion, and software development.",
		src: "/projects/logos.webp",
		year: 2026,
		category: "Education Website",
		status: "Live",
		problem: "LOGOS needed to present three intensive creative and technology tracks in a way that felt credible, clear, and easy to act on. Prospective students had to understand the programs, outcomes, and next step without digging.",
		approach: "I built a responsive Next.js site that moves from a focused program overview into features, outcomes, learning environment, testimonials, FAQs, and a direct inquiry form. Each section answers a practical question and keeps the enrollment call to action close.",
		stack: [
			{ label: "Web", items: ["Next.js", "React", "TypeScript"] },
			{ label: "Interface", items: ["Tailwind CSS", "Base UI", "Radix UI", "tw-animate-css"] },
			{ label: "Validation", items: ["Zod"] },
		],
		highlights: [
			"Program overview for Graphic Design & Video Editing, Fashion Design, and Web & App Development.",
			"Outcomes, learning environment, testimonials, FAQ, and inquiry form in one flow.",
			"Responsive layout built for both desktop and mobile visitors.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/logos/desktop.webp",
				alt: "LOGOS Training Center homepage",
				caption: "Program-focused homepage",
			},
			{
				src: "/projects/case-studies/logos/mobile.webp",
				alt: "LOGOS Training Center mobile homepage",
				caption: "Mobile program overview",
				orientation: "portrait",
			},
		],
		link: "https://logos.com.et",
		repo: "https://github.com/KALU-c/logos"
	},
	{
		slug: "lingua-language-school",
		title: "Lingua Language School",
		description: "A collaborative school platform with online enrollment, student dashboards, and tools for teachers and staff.",
		src: "/projects/lingua.webp",
		year: 2026,
		category: "Education Platform",
		status: "Live",
		problem: "Lingua needed more than a brochure website. Students needed a clear way to discover courses and enroll, while learners and staff needed connected tools for lessons, practice, and registration.",
		approach: "The platform combines a public Next.js school site, a Supabase-backed registration flow, and an Expo learning app with lessons, audio, pronunciation practice, quizzes, XP, and progress tracking. The result is a connected journey from first visit to daily practice.",
		stack: [
			{ label: "Web", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
			{ label: "Mobile", items: ["Expo", "React Native", "Expo Router", "HeroUI Native"] },
			{ label: "Data & state", items: ["Supabase", "TanStack Query", "Zustand"] },
		],
		highlights: [
			"Public course discovery and enrollment flow with an admin view for registrations.",
			"Mobile learning experience with lessons, audio playback, streaks, and progress cards.",
			"Five quiz formats, including matching, word arrangement, pronunciation, and true/false.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/lingua/desktop.webp",
				alt: "Lingua Language School homepage",
				caption: "School homepage and course discovery",
			},
			{
				src: "/projects/case-studies/lingua/mobile.webp",
				alt: "Lingua Language School mobile homepage",
				caption: "Mobile enrollment path",
				orientation: "portrait",
			},
		],
		link: "https://linguaschool.et",
		repo: "https://github.com/KALU-c/lingua-app"
	},
	{
		slug: "easypay",
		title: "EasyPay",
		description: "An open-source TypeScript SDK for creating and verifying Chapa payments.",
		src: "/projects/easypay.png",
		year: 2025,
		category: "Developer SDK",
		status: "Open source",
		problem: "Adding Chapa payments to a TypeScript app meant repeating checkout setup, OTP handling, webhook checks, and server-side verification. Small inconsistencies in that flow can turn into serious payment bugs.",
		approach: "I built EasyPay as a typed SDK for direct charges, hosted checkout, OTP authorization, and server-side transaction verification. It ships separate browser, Node, and React Native exports, validates inputs with Zod, and documents how to pair verification with an idempotent order update.",
		stack: [
			{ label: "Language", items: ["TypeScript", "Zod", "Axios"] },
			{ label: "Packaging", items: ["tsup", "pnpm"] },
			{ label: "Runtime", items: ["Node.js", "Browser", "React Native"] },
		],
		highlights: [
			"Typed APIs for creating, authorizing, and verifying Chapa payments.",
			"Server-side verification guidance that avoids trusting client-only callbacks.",
			"Browser, Node.js, and React Native package exports.",
			"Open-source MIT package with documentation and tests.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/easypay/desktop.webp",
				alt: "EasyPay documentation homepage",
				caption: "Documentation and checkout preview",
			},
			{
				src: "/projects/case-studies/easypay/mobile.webp",
				alt: "EasyPay mobile documentation homepage",
				caption: "Responsive documentation",
				orientation: "portrait",
			},
		],
		link: "https://easypay.kalu.dev",
		repo: "https://github.com/KALU-c/easy-pay"
	},
	{
		slug: "cheret",
		title: "CherEt",
		description: "A simple and transparent donation platform.",
		src: "/projects/cheret.png",
		year: 2025,
		category: "Donation Platform",
		status: "Live",
		problem: "People raising money for causes need a straightforward way to tell their story, collect donations, and request withdrawals. Donors need to understand where their money goes and trust that campaigns are legitimate.",
		approach: "CherEt is a full fundraising platform with campaign discovery, detailed campaign pages, donation checkout, sharing tools, creator dashboards, and an admin console. It uses Better Auth for accounts, Prisma for campaign and payment data, Cloudinary for media, and the EasyPay SDK for Chapa payments.",
		stack: [
			{ label: "Web", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
			{ label: "Data & auth", items: ["PostgreSQL", "Prisma", "Better Auth"] },
			{ label: "Payments & media", items: ["EasyPay", "Chapa", "Cloudinary"] },
			{ label: "UI & state", items: ["TanStack Query", "Motion", "Recharts"] },
		],
		highlights: [
			"Campaign discovery by category and detailed campaign pages.",
			"Donation flow with Chapa verification and success states.",
			"Creator dashboard for campaign editing, sharing, and withdrawal requests.",
			"Admin tools for review, moderation, and campaign verification.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/cher/desktop.webp",
				alt: "CherEt homepage with a featured fundraiser",
				caption: "Campaign discovery homepage",
			},
			{
				src: "/projects/case-studies/cher/mobile.webp",
				alt: "CherEt mobile homepage",
				caption: "Mobile donation experience",
				orientation: "portrait",
			},
		],
		link: "https://cher.et",
		repo: "https://github.com/KALU-c/cher.et"
	},
	{
		slug: "urlpix",
		title: "Link & QR Generator",
		description: "Generate short links and QR codes instantly.",
		src: "/projects/urlpix.png",
		year: 2024,
		category: "Web Utility",
		status: "Live",
		problem: "Long URLs are awkward to share and hard to measure, while many link tools bury the basics behind accounts or cluttered dashboards. Users wanted to shorten a link, generate a QR code, and understand clicks immediately.",
		approach: "I built a focused Next.js utility that lets visitors shorten links without signing up, generate QR codes, and review recent links with click counts and status. The interface keeps the paste-shorten-share loop front and center.",
		stack: [
			{ label: "Web", items: ["Next.js", "React"] },
			{ label: "Delivery", items: ["Vercel"] },
		],
		highlights: [
			"Instant URL shortening with no account required.",
			"QR code generation for short links.",
			"Click counts, status, creation dates, and recent-link history.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/urlpix/desktop.webp",
				alt: "URLpix link shortener homepage",
				caption: "Shorten, manage, and track links",
			},
			{
				src: "/projects/case-studies/urlpix/mobile.webp",
				alt: "URLpix mobile link shortener",
				caption: "Mobile short-link dashboard",
				orientation: "portrait",
			},
		],
		link: "https://urlpix.vercel.app"
	},
	{
		slug: "visionpad",
		title: "VisionPad",
		description: "A modern, offline-first whiteboard desktop app built with Tauri.",
		src: "/projects/visionpad.png",
		year: 2025,
		category: "Desktop App",
		status: "Early development",
		problem: "Whiteboard tools often lock ideas into one canvas style or require a connection. VisionPad needed to combine infinite-canvas brainstorming, hand-drawn diagrams, and quick sketching in one lightweight desktop app that stayed offline.",
		approach: "I built VisionPad with Tauri and React so it runs as a native desktop app without a browser tab. The app combines tldraw's infinite canvas with Excalidraw's hand-drawn mode, adds a dark/light interface, and keeps work local to the device.",
		stack: [
			{ label: "Desktop", items: ["Tauri 2", "Rust"] },
			{ label: "Frontend", items: ["React 19", "TypeScript", "Vite"] },
			{ label: "Canvas & UI", items: ["tldraw", "Excalidraw", "Tailwind CSS"] },
		],
		highlights: [
			"Two complementary drawing modes in one workspace: tldraw and Excalidraw.",
			"Offline-first desktop app with local data.",
			"Cross-platform builds for Windows, Linux, and macOS.",
			"Light and dark themes built in.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/visionpad/canvas-1.webp",
				alt: "VisionPad workspace with canvas tools",
				caption: "Canvas workspace and tool controls",
			},
			{
				src: "/projects/case-studies/visionpad/canvas-2.webp",
				alt: "VisionPad offline drawing canvas",
				caption: "Offline drawing canvas",
			},
		],
		link: "https://github.com/KALU-c/vision-pad/releases",
		linkLabel: "Download builds",
		repo: "https://github.com/KALU-c/vision-pad"
	},
	{
		slug: "telegram-template-bot",
		title: "Telegram Bot Template Generator",
		description: "Send a photo and instantly get it styled with a custom template.",
		src: "/projects/template-generator.png",
		year: 2024,
		category: "Telegram Bot",
		status: "Live on Telegram",
		problem: "People wanted to turn a photo into a finished graphic for a specific occasion, but opening a design tool to apply one template adds friction and requires editing skills.",
		approach: "I built a Telegram bot that accepts a photo, composites it with a template using Sharp, and sends the finished image back in the same chat. The bot runs as a Telegraf webhook on Vercel Functions, keeping the flow inside a tool users already have open.",
		stack: [
			{ label: "Bot", items: ["Telegraf", "TypeScript"] },
			{ label: "Image processing", items: ["Sharp"] },
			{ label: "Runtime", items: ["Vercel Functions", "Node.js", "Axios"] },
		],
		highlights: [
			"Simple start and photo-based flow inside Telegram.",
			"Server-side image composition with Sharp.",
			"Serverless webhook deployment on Vercel.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/telegram-template-bot/chat.webp",
				alt: "Telegram chat showing the template bot commands and responses",
				caption: "Bot conversation flow",
			},
			{
				src: "/projects/case-studies/telegram-template-bot/output.webp",
				alt: "Finished image generated by the Telegram template bot",
				caption: "Generated template example",
				fit: "contain",
			},
		],
		link: "https://t.me/gubznaye_bot",
		linkLabel: "Open Telegram bot",
		repo: "https://github.com/KALU-c/telegram-template-bot-test"
	},
	{
		slug: "lambadina-mentorship",
		title: "Lambadina Mentorship",
		description: "Mentorship booking tool.",
		src: "/projects/lambadina.png",
		year: 2024,
		category: "Mentorship Platform",
		status: "Live",
		problem: "Finding the right mentor is difficult when expertise, pricing, availability, and booking live across different channels. Lambadina needed one place for clients to compare mentors and request time, and for mentors to manage sessions.",
		approach: "I built a Next.js mentorship platform with a mentor directory, category browsing, detailed profiles, pricing, availability, ratings, and booking flows. Prisma and PostgreSQL hold the marketplace data, while Chapa handles payments and an admin dashboard supports operations.",
		stack: [
			{ label: "Web", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
			{ label: "Data & auth", items: ["PostgreSQL", "Prisma", "JWT", "Argon2"] },
			{ label: "Payments", items: ["Chapa", "Axios"] },
			{ label: "UI & media", items: ["TanStack Query", "Radix UI", "Cloudinary"] },
		],
		highlights: [
			"Mentor directory with categories and detailed profiles.",
			"Availability, pricing models, booking status, payments, and reviews in one system.",
			"Client and mentor dashboards for managing profiles, bookings, and history.",
			"Dedicated admin console for platform operations.",
		],
		screenshots: [
			{
				src: "/projects/lambadina.png",
				alt: "Lambadina mentorship booking platform",
				caption: "Mentorship booking platform",
			},
		],
		link: "https://lambadina.net",
		repo: "https://github.com/KALU-c/lambadina-next"
	},
]
