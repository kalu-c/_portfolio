export type GuestbookEntry = {
	id: string
	name: string
	message: string
	createdAt: string
}

export type GuestbookListResponse = {
	entries: GuestbookEntry[]
	configured: boolean
}

export type GuestbookCreateResponse = {
	entry?: GuestbookEntry
	skipped?: boolean
	error?: string
}
