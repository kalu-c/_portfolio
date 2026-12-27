import NavBar from "@/components/NavBar";
import Footer from "@/components/sections/footer";
import { Button } from "@/components/ui/button";
import { projects } from "@/constants/projects";
import {
  createPageMetadata,
  getProjectJsonLd,
  serializeJsonLd,
} from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { ProjectScreenshot } from "@/types/project";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Clock,
  Github,
  Network,
  Scale,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return createPageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    type: "article",
    imagePath: `/projects/${project.slug}/opengraph-image`,
    imageAlt: `${project.title} — ${project.category}`,
  });
}

const screenshotSizes = (
  screenshot: ProjectScreenshot,
  projectScreenshotCount: number,
  hasPortrait: boolean
) => {
  if (screenshot.orientation === "portrait") {
    return "(min-width: 768px) 26vw, 320px";
  }

  if (projectScreenshotCount === 1) {
    return "(min-width: 1280px) 1080px, 100vw";
  }

  return hasPortrait
    ? "(min-width: 768px) 68vw, 100vw"
    : "(min-width: 768px) 50vw, 100vw";
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const hasPortrait = project.screenshots.some(
    (screenshot) => screenshot.orientation === "portrait"
  );
  const architecture = project.architecture;

  return (
    <main className="w-full">
      <div className="md:px-[50px] xl:px-[180px] px-3">
        <NavBar />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getProjectJsonLd(project)),
          }}
        />

        <article className="pb-24 pt-28 md:pt-36">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-sm text-muted-dark transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            All projects
          </Link>

          <header className="grid gap-10 border-b pb-14 pt-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">
            <div className="max-w-5xl">
              <p className="mb-5 text-sm font-medium uppercase tracking-[0.18em] text-muted-dark">
                {project.category} · {project.year}
              </p>
              <h1 className="text-[clamp(3.25rem,8vw,8.5rem)] font-korium font-light leading-[0.9]">
                {project.title}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-dark md:text-xl">
                {project.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.link ? (
                  <Button asChild size="lg" className="rounded-full">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.linkLabel ?? "Visit live site"}
                      <ArrowUpRight />
                    </a>
                  </Button>
                ) : null}
                {project.repo ? (
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-full"
                  >
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github />
                      View source
                    </a>
                  </Button>
                ) : null}
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-5 text-sm lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <div className="col-span-2 lg:col-span-1">
                <dt className="flex items-center gap-2 text-muted-dark">
                  <BriefcaseBusiness className="size-3.5" />
                  Role
                </dt>
                <dd className="mt-1 font-medium">{project.role}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-muted-dark">
                  <Clock className="size-3.5" />
                  Timeline
                </dt>
                <dd className="mt-1 font-medium">{project.timeline}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-muted-dark">
                  <Users className="size-3.5" />
                  Team
                </dt>
                <dd className="mt-1 font-medium">{project.team}</dd>
              </div>
              <div>
                <dt className="text-muted-dark">Year</dt>
                <dd className="mt-1 font-medium">{project.year}</dd>
              </div>
              <div>
                <dt className="text-muted-dark">Category</dt>
                <dd className="mt-1 font-medium">{project.category}</dd>
              </div>
              <div>
                <dt className="text-muted-dark">Status</dt>
                <dd className="mt-1 font-medium">{project.status}</dd>
              </div>
            </dl>
          </header>

          <section
            aria-labelledby="outcomes-heading"
            className="border-b py-12 md:py-16"
          >
            <div className="mb-7 flex items-end justify-between gap-6">
              <div>
                <p className="text-sm font-medium">/Outcomes</p>
                <h2
                  id="outcomes-heading"
                  className="mt-2 text-3xl font-medium tracking-tight md:text-4xl"
                >
                  Measured in what shipped.
                </h2>
              </div>
              <span className="shrink-0 text-muted-dark">(01)</span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {project.outcomes.map((outcome) => (
                <div
                  key={`${outcome.value}-${outcome.label}`}
                  className="rounded-2xl border bg-card p-5 md:p-6"
                >
                  <p className="font-korium text-5xl font-light leading-none">
                    {outcome.value}
                  </p>
                  <p className="mt-5 text-sm font-medium">{outcome.label}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-dark">
                    {outcome.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="screenshots-heading"
            className="border-b py-14 md:py-20"
          >
            <div className="mb-7 flex items-end justify-between">
              <div>
                <p className="text-sm font-medium">/Screenshots</p>
                <h2
                  id="screenshots-heading"
                  className="mt-2 text-3xl font-medium tracking-tight md:text-4xl"
                >
                  A look at the product.
                </h2>
              </div>
              <span className="text-muted-dark">(02)</span>
            </div>

            <div
              className={cn(
                "grid gap-6",
                project.screenshots.length > 1 &&
                  (hasPortrait
                    ? "items-start md:grid-cols-[minmax(0,1.75fr)_minmax(240px,0.75fr)]"
                    : "md:grid-cols-2")
              )}
            >
              {project.screenshots.map((screenshot, index) => (
                <figure
                  key={`${screenshot.src}-${index}`}
                  className={cn(
                    "flex flex-col gap-3",
                    screenshot.orientation === "portrait" &&
                      "mx-auto w-full max-w-[320px] md:mx-0 md:max-w-none"
                  )}
                >
                  <div
                    className={cn(
                      "relative overflow-hidden rounded-2xl border bg-muted",
                      screenshot.orientation === "portrait"
                        ? "aspect-[9/19]"
                        : "aspect-[16/10]"
                    )}
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      fill
                      priority={index === 0}
                      sizes={screenshotSizes(
                        screenshot,
                        project.screenshots.length,
                        hasPortrait
                      )}
                      className={cn(
                        screenshot.fit === "contain"
                          ? "object-contain p-4"
                          : "object-cover object-top"
                      )}
                    />
                  </div>
                  <figcaption className="text-sm text-muted-dark">
                    {screenshot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="problem-heading"
            className="grid gap-10 border-b py-14 md:py-20 lg:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.7fr)] lg:gap-16"
          >
            <div>
              <p className="text-sm font-medium">/The problem</p>
              <h2
                id="problem-heading"
                className="mt-2 text-3xl font-medium tracking-tight md:text-4xl"
              >
                What needed to change.
              </h2>
            </div>
            <div className="space-y-10">
              <p className="max-w-3xl text-2xl leading-snug tracking-tight text-primary md:text-[2rem]">
                {project.problem}
              </p>
              <div className="max-w-3xl space-y-3 border-t pt-7">
                <p className="text-sm font-medium text-muted-dark">
                  What I built
                </p>
                <p className="text-base leading-relaxed text-muted-dark md:text-lg">
                  {project.approach}
                </p>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="decisions-heading"
            className="grid gap-10 border-b py-14 md:py-20 lg:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.7fr)] lg:gap-16"
          >
            <div>
              <p className="flex items-center gap-2 text-sm font-medium">
                <Scale className="size-4" />
                /Key decisions & trade-offs
              </p>
              <h2
                id="decisions-heading"
                className="mt-2 text-3xl font-medium tracking-tight md:text-4xl"
              >
                Why it works this way.
              </h2>
            </div>

            <div className="grid gap-4">
              {project.decisions.map((decision) => (
                <article
                  key={decision.title}
                  className="rounded-2xl border bg-card p-5 md:p-6"
                >
                  <h3 className="text-lg font-medium tracking-tight">
                    {decision.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-dark">
                    <span className="font-medium text-primary">Decision. </span>
                    {decision.decision}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-dark">
                    <span className="font-medium text-primary">Trade-off. </span>
                    {decision.tradeoff}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {architecture ? (
            <section
              aria-labelledby="architecture-heading"
              className="border-b py-14 md:py-20"
            >
              <div className="max-w-3xl">
                <p className="flex items-center gap-2 text-sm font-medium">
                  <Network className="size-4" />
                  /Architecture & user flow
                </p>
                <h2
                  id="architecture-heading"
                  className="mt-2 text-3xl font-medium tracking-tight md:text-4xl"
                >
                  {architecture.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-dark md:text-lg">
                  {architecture.description}
                </p>
              </div>

              <ol
                className={cn(
                  "mt-8 grid gap-4 md:grid-cols-2",
                  architecture.steps.length === 3 && "xl:grid-cols-3",
                  architecture.steps.length === 4 && "xl:grid-cols-4",
                  architecture.steps.length >= 5 && "xl:grid-cols-5"
                )}
              >
                {architecture.steps.map((step, index) => (
                  <li
                    key={`${step.title}-${index}`}
                    className="relative flex h-full flex-col rounded-2xl border bg-card p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border bg-background text-xs font-medium text-muted-dark">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {index < architecture.steps.length - 1 ? (
                        <ArrowRight
                          aria-hidden="true"
                          className="size-4 shrink-0 text-muted-dark xl:absolute xl:-right-[18px] xl:top-1/2 xl:z-10 xl:-translate-y-1/2 xl:rounded-full xl:bg-background"
                        />
                      ) : null}
                    </div>
                    <h3 className="mt-5 text-lg font-medium leading-snug tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-dark">
                      {step.description}
                    </p>
                    {step.tech ? (
                      <span className="mt-5 w-fit rounded-full border bg-muted px-3 py-1 text-xs text-muted-dark">
                        {step.tech}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section className="grid gap-12 border-b py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-sm font-medium">/Stack</p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight md:text-4xl">
                Tools behind the product.
              </h2>
              <div className="mt-8 grid gap-3">
                {project.stack.map((group) => (
                  <div key={group.label} className="rounded-2xl border p-5">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-dark">
                      {group.label}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border bg-muted px-3 py-1.5 text-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium">/Highlights</p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight md:text-4xl">
                What shipped.
              </h2>
              <ul className="mt-8 grid gap-3">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 rounded-2xl border p-4 text-muted-dark"
                  >
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                      <Check className="size-3.5" />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="pt-14 md:pt-20">
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col gap-5 rounded-3xl border p-6 transition-colors hover:bg-secondary md:flex-row md:items-end md:justify-between md:p-10"
            >
              <div>
                <p className="text-sm text-muted-dark">Next project</p>
                <h2 className="mt-2 text-[clamp(2.5rem,5vw,5rem)] font-korium font-light leading-none">
                  {nextProject.title}
                </h2>
                <p className="mt-3 max-w-xl text-muted-dark">
                  {nextProject.description}
                </p>
              </div>
              <span
                className="grid size-12 shrink-0 place-items-center rounded-full border transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                aria-hidden="true"
              >
                <ArrowRight />
              </span>
            </Link>
          </section>
        </article>
      </div>

      <Footer />
    </main>
  );
}
