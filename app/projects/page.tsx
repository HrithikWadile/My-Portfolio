import { PageHeader, PageHeaderHeading } from '@/components/page-header';
import Pager from '@/components/pager';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { projects } from '@/constants/projects';
import { ArrowRight, ExternalLinkIcon, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { AnimateIn } from '@/components/animate-in';
import { RevealText } from '@/components/reveal-text';
import { Magnetic } from '@/components/magnetic';

const FEATURED_SLUG = 'mcp-gateway';

const ProjectsPage = () => {
  const featured =
    projects.find((p) => p.slug === FEATURED_SLUG) ?? projects[0];
  const others = projects.filter((p) => p.slug !== featured.slug);

  return (
    <>
      <PageHeader className="mb-10">
        <PageHeaderHeading>
          <RevealText as="span" text="Projects" stagger={70} />
        </PageHeaderHeading>
        <AnimateIn variant="fade-up" delay={250}>
          <PageHeaderHeading className="mt-2 text-muted-foreground">
            A lot of ideas, but some are still under construction!
          </PageHeaderHeading>
        </AnimateIn>
      </PageHeader>

      {/* Featured project spotlight */}
      <AnimateIn variant="blur-in" delay={350}>
        <div className="card-glow relative mb-8 overflow-hidden rounded-xl border border-primary/30 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 md:p-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge className="gap-1.5 bg-primary/15 text-primary hover:bg-primary/20">
              <Sparkles className="size-3.5" />
              Featured
            </Badge>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Hackathon · Berlin
            </span>
          </div>

          <h2 className="mb-2 text-2xl font-bold leading-tight tracking-tight md:text-3xl">
            {featured.title}
          </h2>
          <p className="mb-4 max-w-3xl font-light text-muted-foreground">
            {featured.tagline}
          </p>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            {featured.techStack?.slice(0, 6).map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="border-primary/20 px-3 transition-colors hover:border-primary/50"
              >
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild className="rounded-md">
                <Link href={`/projects/${featured.slug}`}>
                  Case Study
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </Magnetic>
            {featured.links?.live && featured.links.live !== '#' && (
              <Button asChild variant="outline" className="rounded-md">
                <Link href={featured.links.live} target="_blank">
                  Live Demo
                  <ExternalLinkIcon className="size-3.5" />
                </Link>
              </Button>
            )}
            {featured.links?.github && (
              <Button asChild variant="ghost" className="rounded-md">
                <Link href={featured.links.github} target="_blank">
                  GitHub
                  <ExternalLinkIcon className="size-3.5" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </AnimateIn>

      {/* Remaining projects grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 card-container">
        {others.map((project, index) => (
          <AnimateIn key={project.slug} delay={index * 90}>
            <Card
              title={project.overview}
              className="relative w-full h-full transition-all duration-300 cursor-pointer isolate hover:scale-[1.03] hover:shadow-lg hover:shadow-primary/10 hover:border-primary/30 card-glow"
            >
              <CardHeader>
                <CardTitle className="leading-6">{project.title}</CardTitle>
                <CardDescription className="flex flex-col gap-3">
                  {project.tagline}
                  <span className="flex flex-wrap gap-1.5">
                    {project.techStack?.slice(0, 3).map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="px-2 py-0 text-xs font-normal text-muted-foreground"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-muted-foreground"
                  >
                    Learn More...
                    <span className="absolute inset-0"></span>
                  </Link>
                </CardDescription>
              </CardHeader>
            </Card>
          </AnimateIn>
        ))}
      </div>

      <Pager
        prevHref="/about"
        nextHref="/skills-tools"
        prevTitle="About"
        nextTitle="Skills & Tools"
      />
    </>
  );
};
export default ProjectsPage;
