"use client"

import LogoMarquee from "@/components/motion/LogoMarquee"
import NavBar from "@/components/NavBar"
import AboutMe from "@/components/sections/about-me"
import AvailabilityStrip from "@/components/sections/availability"
import Footer from "@/components/sections/footer"
import GitHubActivity from "@/components/sections/github-activity"
import Guestbook from "@/components/sections/guestbook"
import Hero from "@/components/sections/hero"
import Process from "@/components/sections/process"
import Projects from "@/components/sections/projects"
import Services from "@/components/sections/services"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"

gsap.registerPlugin(ScrollTrigger)

export default function HomePage() {
	return (
		<main className="w-full">
			<div className="md:px-[50px] xl:px-[180px] px-3">
				<NavBar />
				<Hero />
				<LogoMarquee />
				<AvailabilityStrip />
				<Projects />
				<AboutMe />
				<Services />
				<Process />
				<GitHubActivity />
				<Guestbook />
			</div>
			<Footer />
		</main>
	)
}
