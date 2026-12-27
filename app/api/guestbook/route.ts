import { NextResponse } from "next/server"
import { addGuestbookEntry, getGuestbookEntries, isGuestbookConfigured } from "@/lib/guestbook"
import { guestbookSchema } from "@/schema/guestbook-schema"
import type { GuestbookListResponse } from "@/types/guestbook"

export const dynamic = "force-dynamic"

export async function GET() {
	if (!isGuestbookConfigured()) {
		return NextResponse.json<GuestbookListResponse>({ entries: [], configured: false })
	}

	try {
		const entries = await getGuestbookEntries()
		return NextResponse.json<GuestbookListResponse>({ entries, configured: true })
	} catch (error) {
		console.error("Guestbook load failed:", error)
		return NextResponse.json<GuestbookListResponse>(
			{ entries: [], configured: true },
			{ status: 500 }
		)
	}
}

export async function POST(request: Request) {
	if (!isGuestbookConfigured()) {
		return NextResponse.json(
			{ error: "The guestbook is not configured yet." },
			{ status: 503 }
		)
	}

	const body: unknown = await request.json().catch(() => null)
	if (!body || typeof body !== "object") {
		return NextResponse.json({ error: "Invalid request." }, { status: 400 })
	}

	const payload = body as Record<string, unknown>

	if (typeof payload.website === "string" && payload.website.trim().length > 0) {
		return NextResponse.json({ skipped: true })
	}

	const parsed = guestbookSchema.safeParse({
		name: payload.name,
		message: payload.message
	})

	if (!parsed.success) {
		return NextResponse.json(
			{ error: parsed.error.issues[0]?.message ?? "Please check your note and try again." },
			{ status: 400 }
		)
	}

	try {
		const entry = await addGuestbookEntry(parsed.data)
		return NextResponse.json({ entry }, { status: 201 })
	} catch (error) {
		console.error("Guestbook save failed:", error)
		return NextResponse.json(
			{ error: "Unable to save your note right now. Please try again." },
			{ status: 500 }
		)
	}
}
