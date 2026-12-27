"use client"

import { projects } from "@/constants/projects"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ProjectCard from "../ProjectCard"

const Projects = () => {
	useGSAP(() => {
		gsap.from('.projects-heading', {
			scrollTrigger: {
				trigger: '.projects-container',
				scrub: true,
				start: 'top 90%',
				end: 'top 75%'
			},
			y: 200,
			duration: 0.5,
			opacity: 0,
			filter: "blur(4px)"
		})
	})

	return (
		<section id="projects" aria-labelledby="selected-projects" className="flex flex-col gap-2 md:px-10 md:py-40 py-24 projects-container">
			<div className="overflow-hidden">
				<h2 id="selected-projects" className="projects-heading text-center font-korium text-[clamp(3rem,2.5714rem+2.1429vw,4.5rem)] font-light leading-none sm:text-start">
					Selected Projects
				</h2>
			</div>

			<div className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-2">
				{projects.map(({ slug, title, description, src, year, category }) => (
					<ProjectCard
						key={slug}
						slug={slug}
						title={title}
						description={description}
						src={src}
						year={year}
						category={category}
					/>
				))}
			</div>
		</section>
	)
}
export default Projects
