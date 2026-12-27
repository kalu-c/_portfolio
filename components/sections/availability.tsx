import { Button } from "@/components/ui/button"
import { siteConfig } from "@/constants/site"
import { ArrowUpRight, Calendar, Clock, MapPin } from "lucide-react"
import Link from "next/link"

export default function AvailabilityStrip() {
	const { availability } = siteConfig
	const isExternalBooking = /^https?:\/\//.test(availability.bookingUrl)

	return (
		<section
			id="availability"
			aria-labelledby="availability-heading"
			className="px-0 py-6 md:px-10 md:py-10"
		>
			<div className="overflow-hidden rounded-3xl border bg-card p-5 md:p-8">
				<div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
					<div>
						<div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-dark">
							<span className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-medium uppercase tracking-[0.14em]">
								<span className="relative flex size-2">
									<span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-70 motion-safe:animate-ping" />
									<span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
								</span>
								Available
							</span>
							<span className="inline-flex items-center gap-1.5">
								<MapPin className="size-3.5" />
								{siteConfig.location}
							</span>
						</div>

						<h2
							id="availability-heading"
							className="mt-4 text-3xl font-medium tracking-tight md:text-4xl"
						>
							{availability.status}
						</h2>

						<p className="mt-3 inline-flex items-center gap-2 text-sm text-muted-dark">
							<Clock className="size-4" />
							{availability.responseTime}
						</p>

						<div className="mt-5 flex flex-wrap items-center gap-2">
							<span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-dark">
								Preferred projects
							</span>
							{availability.preferred.map((type) => (
								<span
									key={type}
									className="rounded-full border bg-muted px-3 py-1.5 text-sm"
								>
									{type}
								</span>
							))}
						</div>
					</div>

					<div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
						<Button asChild size="lg" className="rounded-full">
							<a
								href={availability.bookingUrl}
								{...(isExternalBooking
									? { target: "_blank", rel: "noopener noreferrer" }
									: {})}
							>
								<Calendar />
								{availability.bookingLabel}
							</a>
						</Button>
						<Button asChild size="lg" variant="outline" className="rounded-full">
							<Link href="/uses">
								See the setup
								<ArrowUpRight />
							</Link>
						</Button>
					</div>
				</div>
			</div>
		</section>
	)
}
