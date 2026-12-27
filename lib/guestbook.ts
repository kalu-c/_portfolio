import { get, list, put } from "@vercel/blob"
import type { GuestbookEntry } from "@/types/guestbook"

const GUESTBOOK_PREFIX = "guestbook/"
const MAX_VISIBLE_ENTRIES = 18

export function isGuestbookConfigured() {
	return Boolean(
		process.env.BLOB_READ_WRITE_TOKEN ||
			(process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN)
	)
}

function isGuestbookEntry(value: unknown): value is GuestbookEntry {
	if (!value || typeof value !== "object") {
		return false
	}

	const entry = value as Record<string, unknown>
	return (
		typeof entry.id === "string" &&
		typeof entry.name === "string" &&
		typeof entry.message === "string" &&
		typeof entry.createdAt === "string"
	)
}

export async function getGuestbookEntries(): Promise<GuestbookEntry[]> {
	const { blobs } = await list({ prefix: GUESTBOOK_PREFIX, limit: 1000 })
	const recentBlobs = blobs
		.sort((first, second) => second.uploadedAt.getTime() - first.uploadedAt.getTime())
		.slice(0, MAX_VISIBLE_ENTRIES)

	const entries = await Promise.all(
		recentBlobs.map(async (blob) => {
			try {
				const result = await get(blob.url, { access: "private" })
				if (!result || !result.stream) {
					return null
				}

				const text = await new Response(result.stream).text()
				const parsed: unknown = JSON.parse(text)
				return isGuestbookEntry(parsed) ? parsed : null
			} catch {
				return null
			}
		})
	)

	return entries.filter((entry): entry is GuestbookEntry => entry !== null)
}

export async function addGuestbookEntry(input: { name: string; message: string }) {
	const entry: GuestbookEntry = {
		id: crypto.randomUUID(),
		name: input.name,
		message: input.message,
		createdAt: new Date().toISOString()
	}

	const pathname = `${GUESTBOOK_PREFIX}${entry.createdAt.replace(/[:.]/g, "-")}-${entry.id}.json`

	await put(pathname, JSON.stringify(entry), {
		access: "private",
		contentType: "application/json",
		addRandomSuffix: false,
		cacheControlMaxAge: 60
	})

	return entry
}
