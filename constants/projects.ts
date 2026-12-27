import type { Project } from "@/types/project"

export const projects: Project[] = [
	{
		slug: "examly",
		title: "Examly",
		description: "An interactive exit-exam prep platform for Ethiopian Computer Science and Software Engineering students, with lessons, practice questions, timed mocks, and an Android app.",
		src: "/projects/examly.webp",
		year: 2026,
		category: "Education Platform & Android App",
		status: "Live",
		problem: "Students preparing for Ethiopia's university exit exams often revise from scattered PDFs, unlabeled past papers, and static notes. They need a structured path that follows the exam blueprint, gives immediate feedback, and works on both the web and Android.",
		approach: "Examly combines an Astro website and API with a React Native Android app. Courses, lessons, interactive boards, past-paper practice, mixed-course mocks, and review queues share one catalog. Clerk handles accounts, PostgreSQL stores content and progress, and EasyPay supports department-specific study passes.",
		role: "Full-stack developer & product designer",
		timeline: "2026 · Ongoing",
		team: "Solo builder · web, API, Android",
		outcomes: [
			{ value: "33", label: "Courses", detail: "Computer Science and Software Engineering tracks" },
			{ value: "462", label: "Lessons", detail: "Structured lessons with interactive practice" },
			{ value: "3,177", label: "Practice questions", detail: "Past-paper practice, mocks, and review queues" },
		],
		decisions: [
			{
				title: "One catalog for web and Android",
				decision: "Share courses, lessons, and progress through a single API and data model.",
				tradeoff: "Cross-platform consistency adds API discipline, but it avoids duplicated content and drift between clients."
			},
			{
				title: "Interactive boards over static diagrams",
				decision: "Use React Flow, CodeMirror, and D3 for relationship modeling, SQL tracing, and code-token exercises.",
				tradeoff: "More front-end complexity, but students get immediate feedback where confusion usually happens."
			},
			{
				title: "Study passes by department",
				decision: "Gate passes by department instead of selling one all-access subscription.",
				tradeoff: "More billing rules to manage, but pricing matches how students actually prepare."
			},
		],
		stack: [
			{ label: "Web", items: ["Astro", "React", "TypeScript", "Motion"] },
			{ label: "Learning tools", items: ["React Flow", "CodeMirror", "D3", "KaTeX"] },
			{ label: "Mobile", items: ["React Native", "Expo", "Expo Router", "TanStack Query"] },
			{ label: "Platform", items: ["PostgreSQL", "Clerk", "EasyPay", "Vercel"] },
		],
		highlights: [
			"33 courses, 462 lessons, and 3,177 practice questions across Computer Science and Software Engineering.",
			"Interactive boards for relationship modeling, SQL query tracing, and code tokenization.",
			"Past-paper practice, timed mock exams, and review queues for missed questions.",
			"Shared web and Android catalog with department-specific study passes and English/Amharic access.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/examly/desktop.webp",
				alt: "Examly homepage with interactive exit-exam previews",
				caption: "Exit-exam homepage and interactive practice previews",
			},
			{
				src: "/projects/case-studies/examly/mobile.webp",
				alt: "Examly mobile homepage",
				caption: "Responsive study experience on mobile",
				orientation: "portrait",
			},
		],
		architecture: {
			title: "Web and Android on one learning catalog",
			description: "A shared content and progress model feeds both clients while identity and payments stay behind the API.",
			steps: [
				{ title: "Web + Android clients", description: "Astro study site and React Native app", tech: "Astro · Expo" },
				{ title: "Shared learning API", description: "Courses, lessons, mocks, and review state", tech: "API" },
				{ title: "PostgreSQL catalog", description: "Content, progress, and past-paper data", tech: "PostgreSQL" },
				{ title: "Identity + payments", description: "Clerk sessions and department study passes", tech: "Clerk · EasyPay" },
			],
		},
		link: "https://examly.et",
	},
	{
		slug: "tsedey",
		title: "Tsedey",
		description: "A guest marketplace for discovering, comparing, and booking Ethiopian hotels, guest houses, and restaurants.",
		src: "/projects/tsedey.webp",
		year: 2026,
		category: "Hospitality Marketplace",
		status: "Live",
		problem: "Travellers in Ethiopia often discover hotels, guest houses, and restaurants through scattered social posts and phone calls. They need one trustworthy place to compare stays, check live availability, and book directly, while property teams need their public listings to stay aligned with daily operations.",
		approach: "Tsedey is a bilingual guest marketplace built with Next.js and a shared Bun/Hono API. Guests can search by destination, dates, price, and amenities; reserve rooms or restaurant tables; pay through Chapa or mobile wallets; manage trips, invoices, ratings, and requests; and ask an AI guest assistant for help. Listings, rates, and availability come directly from the Tsedey ERP.",
		role: "Full-stack developer & product designer",
		timeline: "2026 · Ongoing",
		team: "Solo builder · web, API, integrations",
		outcomes: [
			{ value: "2", label: "Languages", detail: "English and Amharic guest experience" },
			{ value: "5", label: "Payment options", detail: "Chapa, Telebirr, CBE Birr, EBirr, and M-Pesa" },
			{ value: "1", label: "Live inventory source", detail: "Rates and availability sync from Tsedey ERP" },
		],
		decisions: [
			{
				title: "One API for marketplace and ERP",
				decision: "Share listings, rates, and availability through a common Bun/Hono API.",
				tradeoff: "Couples two products at the data layer, but keeps public availability aligned with daily operations."
			},
			{
				title: "Search-first discovery",
				decision: "Lead with city, dates, guests, price, amenities, and policy filters instead of a long landing page.",
				tradeoff: "More filter state to manage, but visitors reach bookable stays faster."
			},
			{
				title: "AI assistant as a helper",
				decision: "Let Gemini answer guest questions while booking and payments stay in the typed flow.",
				tradeoff: "Keeps the assistant useful without putting payment safety behind generated text."
			},
		],
		stack: [
			{ label: "Web", items: ["Next.js 16", "React 19", "TypeScript", "next-intl"] },
			{ label: "Interface", items: ["Tailwind CSS 4", "Base UI", "Motion", "Lucide"] },
			{ label: "API & data", items: ["Bun", "Hono", "Prisma", "PostgreSQL", "Redis"] },
			{ label: "Integrations", items: ["Chapa", "EasyPay", "Cloudinary", "Gemini", "Resend"] },
		],
		highlights: [
			"Search hotels, guest houses, and restaurants by city, dates, guests, price, amenities, and cancellation policy.",
			"Live room and table availability synced from each property's ERP workspace.",
			"Direct booking with Chapa, Telebirr, CBE Birr, EBirr, and M-Pesa checkout options.",
			"Guest trips, changes, cancellations, invoices, ratings, service requests, and an AI assistant.",
			"English and Amharic interface for Ethiopian guests.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/tsedey/desktop.webp",
				alt: "Tsedey guest marketplace homepage with stays and restaurant discovery",
				caption: "Stay and restaurant discovery on the guest marketplace",
			},
			{
				src: "/projects/case-studies/tsedey/mobile.webp",
				alt: "Tsedey guest marketplace on mobile",
				caption: "Responsive search and discovery on mobile",
				orientation: "portrait",
			},
		],
		architecture: {
			title: "Marketplace and ERP share one source of truth",
			description: "Guest discovery and booking read from the same operational data that property teams manage.",
			steps: [
				{ title: "Guest marketplace", description: "Search, booking, trips, and AI help", tech: "Next.js" },
				{ title: "Shared Hono API", description: "Auth, bookings, payments, and listings", tech: "Bun · Hono" },
				{ title: "PostgreSQL + Redis", description: "Properties, availability, cache, and sessions", tech: "Prisma" },
				{ title: "Tsedey ERP", description: "Property teams publish rates and inventory", tech: "Operations workspace" },
			],
		},
		link: "https://tsedey.kalu.dev",
	},
	{
		slug: "tsedey-erp",
		title: "Tsedey ERP",
		description: "A multi-property hotel operations workspace covering reservations, front desk, billing, housekeeping, restaurant POS, inventory, finance, HR, and reporting.",
		src: "/projects/tsedey-erp.webp",
		year: 2026,
		category: "Hospitality ERP & SaaS",
		status: "Live",
		problem: "Hotel and restaurant teams often run reservations, rooms, housekeeping, billing, stock, and finance across spreadsheets and disconnected tools. Growing operators need a shared workspace with clear staff permissions, property-level billing, and an accurate view of daily operations.",
		approach: "Tsedey ERP is a multi-property hospitality workspace built on Next.js and a shared Hono API. Owners and staff manage front desk, reservations, housekeeping, restaurant POS, inventory, purchasing, accounting, HR, and reporting under role-based access. Each property chooses its own modules and subscription, while realtime notifications, scheduled reports, PII encryption, and the guest marketplace keep operations connected.",
		role: "Full-stack developer & product designer",
		timeline: "2026 · Ongoing",
		team: "Solo builder · multi-module SaaS",
		outcomes: [
			{ value: "12", label: "Operational modules", detail: "Front desk, POS, housekeeping, finance, HR, and reporting" },
			{ value: "6", label: "Staff roles", detail: "Owner, manager, receptionist, housekeeper, HR, and accountant" },
			{ value: "2", label: "Languages", detail: "English and Amharic workspace" },
		],
		decisions: [
			{
				title: "Modular per-property subscriptions",
				decision: "Let each property enable only the modules it needs and buy them through Chapa.",
				tradeoff: "More entitlement logic, but small operators do not pay for tools they never use."
			},
			{
				title: "Role-based access from the start",
				decision: "Model owner, manager, front desk, housekeeping, HR, and accountant permissions as first-class rules.",
				tradeoff: "Adds authorization overhead, but keeps billing, HR, and PII isolated."
			},
			{
				title: "Publish to the guest marketplace",
				decision: "Write listings and inventory from the ERP directly to Tsedey.",
				tradeoff: "Tight product coupling, but eliminates duplicate listing maintenance."
			},
		],
		stack: [
			{ label: "ERP", items: ["Next.js 16", "React 19", "TypeScript", "next-intl"] },
			{ label: "Interface", items: ["Tailwind CSS 4", "Base UI", "Recharts", "TanStack Table", "Leaflet"] },
			{ label: "API & data", items: ["Bun", "Hono", "Prisma", "PostgreSQL", "Redis", "Better Auth"] },
			{ label: "Operations", items: ["Chapa", "EasyPay", "Resend", "Hizcore SMS", "Cloudinary", "Gemini"] },
		],
		highlights: [
			"Front desk, reservations, guests, billing, housekeeping, rooms, restaurant POS, inventory, purchasing, accounting, HR, and reporting.",
			"Multi-property workspaces with owner, manager, receptionist, housekeeper, HR, and accountant permissions.",
			"Per-property module subscriptions with trials, quotes, and Chapa checkout.",
			"Realtime notifications, audit history, scheduled reports, PII encryption, and bilingual English/Amharic UI.",
			"Publishes live listings and inventory directly to the Tsedey guest marketplace.",
		],
		screenshots: [
			{
				src: "/projects/case-studies/tsedey-erp/desktop.webp",
				alt: "Tsedey ERP reservation calendar with room status, arrivals, and departures",
				caption: "Reservation calendar with room status, arrivals, and departures",
			},
			{
				src: "/projects/case-studies/tsedey-erp/reporting.webp",
				alt: "Tsedey ERP multi-property financial report",
				caption: "Multi-property financial reporting and occupancy snapshot",
			},
		],
		architecture: {
			title: "One operations workspace per property, with marketplace publishing",
			description: "Staff actions update the same operational data that feeds guest-facing listings and availability.",
			steps: [
				{ title: "Staff workspace", description: "Front desk, POS, housekeeping, finance, and HR", tech: "Next.js" },
				{ title: "Access + billing", description: "Roles, modules, trials, and Chapa checkout", tech: "Better Auth · Chapa" },
				{ title: "Shared core API", description: "Bookings, inventory, notifications, and reports", tech: "Bun · Hono" },
				{ title: "Data + marketplace", description: "PostgreSQL, Redis, and Tsedey listings", tech: "Prisma" },
			],
		},
		link: "https://erp.tsedey.kalu.dev",
	},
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
		role: "Desktop & web developer · product designer",
		timeline: "2026 · Ongoing",
		team: "Solo builder · desktop, web, content",
		outcomes: [
			{ value: "3", label: "Desktop platforms", detail: "Linux, Windows, and macOS installers" },
			{ value: "2", label: "Reading languages", detail: "English and Amharic on the web" },
			{ value: "100%", label: "Offline reading", detail: "Local SQLite library for notes, bookmarks, and highlights" },
		],
		decisions: [
			{
				title: "Offline-first by default",
				decision: "Keep reading, notes, highlights, and bookmarks in a local SQLite library instead of requiring an account or connection.",
				tradeoff: "There is no automatic cross-device sync yet, but reading stays fast, private, and available anywhere."
			},
			{
				title: "Tauri over Electron",
				decision: "Use Tauri and React for lightweight cross-platform installers.",
				tradeoff: "The Rust shell has more platform constraints than Chromium, but the app starts faster and uses fewer resources."
			},
			{
				title: "A separate, calmer web reader",
				decision: "Serve English and Amharic reading on the web without duplicating the full desktop studio.",
				tradeoff: "The web experience has fewer study tools, but it stays fast to open and easy to share."
			},
		],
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
		architecture: {
			title: "A local-first desktop app with a lightweight web reader",
			description: "The desktop app keeps a private library on-device, while the web reader serves English and Amharic reading in the browser.",
			steps: [
				{ title: "Tauri desktop app", description: "Reading, search, notes, highlights, and chapter audio", tech: "Tauri · React" },
				{ title: "Local SQLite library", description: "Private on-device content and annotations", tech: "SQLite · Prisma" },
				{ title: "Web reader", description: "English and Amharic reading in the browser", tech: "React" },
				{ title: "Shared content", description: "Scripture text and chapter audio kept consistent", tech: "Content" },
			],
		},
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
		role: "Full-stack developer & CMS integrator",
		timeline: "2026",
		team: "Solo builder · site, CMS, content model",
		outcomes: [
			{ value: "2", label: "Languages", detail: "English and Amharic routes with localized metadata" },
			{ value: "6", label: "Content collections", detail: "Services, ministries, sermons, events, pastors, and giving" },
			{ value: "3", label: "Visitor flows", detail: "Plan a visit, prayer requests, and giving" },
		],
		decisions: [
			{
				title: "Payload CMS in the same codebase",
				decision: "Model the church's content in Payload on PostgreSQL and keep the admin close to the site.",
				tradeoff: "The team owns the CMS and its upgrades, but content types stay typed, portable, and free of SaaS limits."
			},
			{
				title: "Localized routes over a duplicated site",
				decision: "Share one page structure with English and Amharic routes and localized metadata.",
				tradeoff: "Translations still need editorial care, but navigation and visitor flows stay consistent."
			},
			{
				title: "Publish triggers cache clearing",
				decision: "Clear page caches whenever an editor publishes a change.",
				tradeoff: "A small revalidation hook adds moving parts, but the public site never shows stale service times or events."
			},
		],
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
		architecture: {
			title: "A bilingual site edited from one CMS",
			description: "Visitors read localized pages while the church team edits content in Payload and publishing clears cached pages.",
			steps: [
				{ title: "Localized site", description: "English and Amharic pages, metadata, and sitemaps", tech: "Next.js" },
				{ title: "Payload CMS", description: "Sermons, ministries, events, pastors, and settings", tech: "Admin" },
				{ title: "PostgreSQL + Blob", description: "Structured content and media storage", tech: "Payload · Vercel Blob" },
				{ title: "Cache revalidation", description: "Publishing refreshes the public pages", tech: "Vercel" },
			],
		},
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
		role: "Full-stack developer & product designer",
		timeline: "2026 · Ongoing",
		team: "Solo builder · mobile, web, admin, API",
		outcomes: [
			{ value: "5", label: "Listing types", detail: "Rentals, guest houses, cars, house sales, and car sales" },
			{ value: "3", label: "Client surfaces", detail: "Expo app, Next.js web, and admin console" },
			{ value: "1", label: "Shared catalog", detail: "One listing model and moderation pipeline" },
		],
		decisions: [
			{
				title: "One listing model across five verticals",
				decision: "Represent rentals, guest houses, cars, houses, and car sales in a shared catalog instead of five separate schemas.",
				tradeoff: "Some fields are optional per vertical, but search, favorites, and moderation stay consistent across the marketplace."
			},
			{
				title: "Typesense for discovery",
				decision: "Use a dedicated search index for cursor pagination, city facets, and filter combinations.",
				tradeoff: "Keeping the index in sync adds work, but browsing stays fast as the catalog grows."
			},
			{
				title: "Signed direct uploads to Cloudinary",
				decision: "Let clients upload images directly with signed credentials instead of proxying files through the API.",
				tradeoff: "Signing adds a small client-side step, but image bytes stay off the Hono server."
			},
		],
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
		architecture: {
			title: "One listing catalog behind mobile, web, and admin",
			description: "Expo and Next.js clients read and write through a shared Hono API, with search, cache, and media split from the core database.",
			steps: [
				{ title: "Expo + web clients", description: "Listing discovery, favorites, ratings, and notifications", tech: "Expo · Next.js" },
				{ title: "Admin console", description: "Moderation, users, and listing review", tech: "Next.js · TanStack Table" },
				{ title: "Hono API", description: "Phone OTP, listings, favorites, and signed uploads", tech: "Bun · Better Auth" },
				{ title: "Data + search", description: "Core data, cache, and city facets", tech: "PostgreSQL · Redis · Typesense" },
				{ title: "Cloudinary media", description: "Images upload directly with signed requests", tech: "Cloudinary" },
			],
		},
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
		role: "Web developer & designer",
		timeline: "2026",
		team: "Solo builder · design, build, launch",
		outcomes: [
			{ value: "3", label: "Program tracks", detail: "Graphic design, fashion design, and web/app development" },
			{ value: "1", label: "Inquiry funnel", detail: "Program overview to direct inquiry form" },
			{ value: "100%", label: "Responsive", detail: "Desktop and mobile layout" },
		],
		decisions: [
			{
				title: "One narrative landing page",
				decision: "Guide prospective students from programs through outcomes, environment, testimonials, FAQ, and inquiry on one page.",
				tradeoff: "There is less room for deep subpages, but the path from interest to application stays short."
			},
			{
				title: "Accessible interface primitives",
				decision: "Build interactive pieces on Base UI and Radix UI instead of custom controls from scratch.",
				tradeoff: "Composition takes a little more setup, but keyboard and focus behavior stay reliable."
			},
			{
				title: "Validated inquiry form",
				decision: "Keep the inquiry form direct and validate submissions with Zod.",
				tradeoff: "Spam handling may need more work later, but asking for the next step stays low-friction."
			},
		],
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
		role: "Full-stack developer & product designer",
		timeline: "2026",
		team: "Solo builder · web, mobile, data",
		outcomes: [
			{ value: "5", label: "Quiz formats", detail: "Matching, word arrangement, pronunciation, and more" },
			{ value: "2", label: "Learning surfaces", detail: "Public enrollment site and Expo practice app" },
			{ value: "1", label: "Shared backend", detail: "Supabase for enrollment and learner progress" },
		],
		decisions: [
			{
				title: "Supabase as the shared backend",
				decision: "Keep enrollment, accounts, and learner progress in one Postgres-backed service.",
				tradeoff: "The platform depends on a hosted provider, but the web and mobile journey stays connected without a custom auth stack."
			},
			{
				title: "A native-feeling practice app",
				decision: "Build daily lessons and quizzes with Expo, React Native, audio, and local streaks.",
				tradeoff: "The app has its own release cadence, but practice feels at home on a phone."
			},
			{
				title: "One journey from discovery to practice",
				decision: "Share course structure between the public site, registration, and the learning app.",
				tradeoff: "Content needs coordination across surfaces, but students never hit a dead end after enrolling."
			},
		],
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
		architecture: {
			title: "From public course discovery to daily mobile practice",
			description: "A public Next.js site and an Expo app share Supabase for registrations, course content, and learning progress.",
			steps: [
				{ title: "Public school site", description: "Course discovery, enrollment, and admin view", tech: "Next.js" },
				{ title: "Learning app", description: "Lessons, audio, quizzes, streaks, and progress", tech: "Expo · React Native" },
				{ title: "Shared backend", description: "Registrations, learner records, and progress", tech: "Supabase" },
				{ title: "Progress sync", description: "XP, streaks, and quiz results stay in step", tech: "TanStack Query · Zustand" },
			],
		},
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
		role: "SDK author & maintainer",
		timeline: "2025",
		team: "Solo maintainer · SDK, docs, tests",
		outcomes: [
			{ value: "4", label: "Payment flows", detail: "Direct charge, hosted checkout, OTP authorization, and verification" },
			{ value: "3", label: "Runtime targets", detail: "Browser, Node.js, and React Native exports" },
			{ value: "MIT", label: "Open source", detail: "Typed package with documentation and tests" },
		],
		decisions: [
			{
				title: "Separate runtime entry points",
				decision: "Ship browser, Node.js, and React Native exports that share types without pulling server code into the client.",
				tradeoff: "Packaging takes more care, but each runtime stays lean and predictable."
			},
			{
				title: "Validate at the boundary",
				decision: "Run request and response shapes through Zod before the SDK hands them back.",
				tradeoff: "Validation adds a little code and bundle weight, but malformed payment calls fail early with useful errors."
			},
			{
				title: "Server-side verification by default",
				decision: "Document transaction verification alongside an idempotent order update, and never trust client-only callbacks.",
				tradeoff: "Consumers still need a backend step, but the guide starts from the safe pattern instead of patching it later."
			},
		],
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
		role: "Full-stack developer & product designer",
		timeline: "2025",
		team: "Solo builder · web, payments, admin",
		outcomes: [
			{ value: "3", label: "Account roles", detail: "Donor, creator, and admin workflows" },
			{ value: "1", label: "Verified payment flow", detail: "Chapa checkout with server-side confirmation" },
			{ value: "4", label: "Core surfaces", detail: "Discovery, campaign pages, creator dashboard, and admin console" },
		],
		decisions: [
			{
				title: "Own auth and campaign data",
				decision: "Use Better Auth with Prisma and PostgreSQL so creator, donor, and admin roles live in one data model.",
				tradeoff: "The app owns more security surface, but campaign permissions and payment history stay easy to connect."
			},
			{
				title: "Reuse the EasyPay SDK for Chapa",
				decision: "Route payments through the typed EasyPay SDK instead of reimplementing Chapa calls.",
				tradeoff: "Another internal dependency to maintain, but checkout and verification behave consistently across products."
			},
			{
				title: "Separate review and withdrawal paths",
				decision: "Keep admin campaign review and creator withdrawal requests explicit steps.",
				tradeoff: "Review adds manual work, but donors see a moderated platform and payouts stay accountable."
			},
		],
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
		role: "Full-stack developer",
		timeline: "2024",
		team: "Solo builder · web utility",
		outcomes: [
			{ value: "0", label: "Sign-up required", detail: "Shorten links and generate QR codes immediately" },
			{ value: "2", label: "Core tools", detail: "Short links and QR codes in one flow" },
			{ value: "1", label: "Click history", detail: "Recent links with click counts and status" },
		],
		decisions: [
			{
				title: "No-account shortening",
				decision: "Let visitors paste, shorten, and share without creating an account.",
				tradeoff: "There is no private long-term dashboard, but the tool has zero onboarding friction."
			},
			{
				title: "Keep management next to creation",
				decision: "Show recent links, click counts, and status directly below the shorten and QR actions.",
				tradeoff: "The utility has fewer analytics than a full link platform, but the core loop stays obvious."
			},
			{
				title: "Serverless delivery on Vercel",
				decision: "Deploy the utility as a small Next.js app on Vercel.",
				tradeoff: "Persistence is intentionally simple, but shipping and operating the tool stay lightweight."
			},
		],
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
		role: "Desktop app developer & designer",
		timeline: "2025 · Early development",
		team: "Solo builder · desktop, UI",
		outcomes: [
			{ value: "2", label: "Canvas modes", detail: "tldraw infinite canvas and Excalidraw hand-drawn mode" },
			{ value: "3", label: "Desktop targets", detail: "Windows, Linux, and macOS builds" },
			{ value: "100%", label: "Local-first", detail: "Work stays on-device without a connection" },
		],
		decisions: [
			{
				title: "Tauri 2 over Electron",
				decision: "Use Tauri with a Rust shell for native installers and a React interface.",
				tradeoff: "Platform APIs are less uniform than Electron, but startup and resource use stay light."
			},
			{
				title: "Two canvas engines in one app",
				decision: "Combine tldraw for structured thinking with Excalidraw for sketchy, hand-drawn diagrams.",
				tradeoff: "Integrating two engines adds complexity, but each mode covers a genuinely different way of thinking."
			},
			{
				title: "Local-first storage",
				decision: "Keep work on the device instead of requiring an account or cloud connection.",
				tradeoff: "There is no built-in sync yet, but privacy and offline access work immediately."
			},
		],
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
		role: "Bot developer",
		timeline: "2024",
		team: "Solo builder · bot, image pipeline",
		outcomes: [
			{ value: "1", label: "Chat flow", detail: "Send a photo and receive the finished template" },
			{ value: "0", label: "App installs", detail: "Works inside Telegram" },
			{ value: "1", label: "Webhook runtime", detail: "Telegraf on Vercel Functions" },
		],
		decisions: [
			{
				title: "Telegram-native flow",
				decision: "Keep upload, processing, and delivery inside one Telegram conversation.",
				tradeoff: "There is no custom web interface, but users do not need to learn or install another app."
			},
			{
				title: "Sharp image composition on the server",
				decision: "Use Sharp to apply templates server-side before returning the result.",
				tradeoff: "Function cold starts and memory limits matter, but clients avoid native image tooling."
			},
			{
				title: "Serverless webhook",
				decision: "Deploy a stateless Telegraf webhook on Vercel Functions.",
				tradeoff: "Long-running jobs are not a fit, but a one-photo workflow runs with very little operational overhead."
			},
		],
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
		role: "Full-stack developer & product designer",
		timeline: "2024",
		team: "Solo builder · marketplace, payments, admin",
		outcomes: [
			{ value: "3", label: "Workspaces", detail: "Client, mentor, and admin dashboards" },
			{ value: "1", label: "Booking flow", detail: "Compare mentors, choose availability, and request time" },
			{ value: "1", label: "Payment path", detail: "Chapa checkout with booking history" },
		],
		decisions: [
			{
				title: "Role-specific dashboards on one marketplace",
				decision: "Give clients, mentors, and admins separate views over the same profile, booking, and review data.",
				tradeoff: "Authorization and navigation take more work, but bookings and session history stay consistent."
			},
			{
				title: "JWT and Argon2 for auth",
				decision: "Keep authentication inside the Next.js app with JWT sessions and Argon2 password hashing.",
				tradeoff: "The app owns more security surface, but there are fewer external services in the stack."
			},
			{
				title: "Payments inside the booking flow",
				decision: "Connect Chapa checkout directly to the session request and status.",
				tradeoff: "Payment edge cases need careful handling, but checkout stays in context instead of becoming a separate step."
			},
		],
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
