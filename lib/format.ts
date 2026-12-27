const relativeTimeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" })

const relativeTimeUnits: Array<[Intl.RelativeTimeFormatUnit, number]> = [
	["year", 31_536_000],
	["month", 2_592_000],
	["week", 604_800],
	["day", 86_400],
	["hour", 3_600],
	["minute", 60]
]

export function formatRelativeTime(value: string | Date) {
	const date = value instanceof Date ? value : new Date(value)
	const seconds = Math.round((date.getTime() - Date.now()) / 1_000)

	for (const [unit, unitSeconds] of relativeTimeUnits) {
		if (Math.abs(seconds) >= unitSeconds) {
			return relativeTimeFormatter.format(Math.round(seconds / unitSeconds), unit)
		}
	}

	return "just now"
}
