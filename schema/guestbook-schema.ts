import { z } from "zod"

export const guestbookSchema = z.object({
	name: z
		.string()
		.trim()
		.min(2, "Name must be at least 2 characters.")
		.max(40, "Name must be 40 characters or fewer."),
	message: z
		.string()
		.trim()
		.min(2, "Message must be at least 2 characters.")
		.max(280, "Message must be 280 characters or fewer.")
})

export type GuestbookInput = z.infer<typeof guestbookSchema>
