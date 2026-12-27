import NavBar from '@/components/NavBar'
import Footer from '@/components/sections/footer'
import { createPageMetadata } from '@/lib/seo'

export const metadata = createPageMetadata({
	title: 'Contact',
	description:
		'Get in touch with Endekalu Zemenu about freelance work, full-time roles, or product collaborations.',
	path: '/contact',
	imagePath: '/opengraph-image',
	imageAlt: 'Contact — Kalu'
})

const ContactLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<main>
			<div className="md:px-[50px] xl:px-[180px] px-3">
				<NavBar />
				{children}
			</div>
			<Footer />
		</main>
	)
}

export default ContactLayout
