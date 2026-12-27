import { siteConfig } from "@/constants/site"
import { OG_IMAGE_SIZE } from "@/lib/seo"
import { ImageResponse } from "next/og"

type OgImageOptions = {
	eyebrow: string
	title: string
	description: string
	meta: string[]
	footer: string
	titleSize?: number
}

export function createOgImage({
	eyebrow,
	title,
	description,
	meta,
	footer,
	titleSize = 88
}: OgImageOptions) {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					backgroundColor: "#09090b",
					color: "#fafafa",
					padding: 64,
					fontFamily: "sans-serif"
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						fontSize: 22,
						letterSpacing: 4,
						color: "#a1a1aa"
					}}
				>
					<span>{eyebrow}</span>
					<span>{siteConfig.url.replace(/^https?:\/\//, "")}</span>
				</div>

				<div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
					<div
						style={{
							fontSize: titleSize,
							lineHeight: 0.95,
							letterSpacing: -3,
							color: "#fafafa",
							maxWidth: 1040
						}}
					>
						{title}
					</div>
					<div
						style={{
							fontSize: 28,
							lineHeight: 1.35,
							color: "#a1a1aa",
							maxWidth: 980
						}}
					>
						{description}
					</div>
				</div>

				<div
					style={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						borderTop: "1px solid #27272a",
						paddingTop: 28
					}}
				>
					<div style={{ display: "flex", gap: 14 }}>
						{meta.map((item) => (
							<div
								key={item}
								style={{
									display: "flex",
									border: "1px solid #3f3f46",
									borderRadius: 999,
									padding: "10px 18px",
									fontSize: 20,
									color: "#e4e4e7"
								}}
							>
								{item}
							</div>
						))}
					</div>
					<div style={{ display: "flex", fontSize: 24, color: "#fafafa" }}>
						{footer}
					</div>
				</div>
			</div>
		),
		{
			width: OG_IMAGE_SIZE.width,
			height: OG_IMAGE_SIZE.height
		}
	)
}
