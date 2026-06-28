import { projects } from '@/constants/projects';
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import { Badge } from '@/components/ui/badge';

import { siteConfig } from '@/config/site';
import { ArrowLeftIcon, ExternalLinkIcon } from 'lucide-react';
import Link from 'next/link';
import { AnimateIn } from '@/components/animate-in';
import { RevealText } from '@/components/reveal-text';

const getProject = async (slug: string) => {
  return projects.find((project) => project.slug === slug);
};

const ProjectDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const project = await getProject(id);

  // await new Promise((resolve) => setTimeout(resolve, 1000));

  if (!project) {
    return (
      <>
        <h2 className="text-destructive">Project not found</h2>
        <Link
          href="/projects"
          className="text-muted-foreground flex items-center gap-2"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back to projects
        </Link>
      </>
    );
  }

  return (
    <div>
      <div className="navigation">
        <Link
          href="/projects"
          className="flex items-center gap-2 mb-4 text-muted-foreground cursor-pointer w-fit"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back to projects
        </Link>
      </div>

      <PageHeader>
        <PageHeaderHeading>
          <RevealText as="span" text={project.title} stagger={50} />
        </PageHeaderHeading>
        <AnimateIn variant="blur-in" delay={300}>
          <PageHeaderDescription>{project.tagline}</PageHeaderDescription>
        </AnimateIn>
        <AnimateIn variant="fade-up" delay={450}>
          <PageHeaderDescription>{project.overview}</PageHeaderDescription>
        </AnimateIn>
      </PageHeader>

      <AnimateIn variant="fade-up" delay={0}>
        <div id="badges" className="my-4">
          <h2 className="text-lg font-semibold">Tech Stack</h2>
          <div className="flex flex-wrap items-center gap-2">
            {project.techStack?.map((tech) => (
              <Badge
                variant="outline"
                className="px-4 text-base shadow-md transition-transform duration-200 hover:scale-105 hover:border-primary/40"
                key={tech}
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </AnimateIn>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-light">
        <AnimateIn variant="fade-up" delay={0}>
          <div id="features" className="my-4">
            <h2 className="text-lg font-semibold">Features</h2>
            <ul className="list-disc list-outside">
              {project.features?.map((feature) => (
                <li className="ml-4 pl-2" key={feature}>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </AnimateIn>

        <AnimateIn variant="fade-up" delay={90}>
          <div id="challenges" className="my-4">
            <h2 className="text-lg font-semibold">Challenges</h2>
            <ul className="list-disc list-outside">
              {project.challenges?.map((challenge) => (
                <li className="ml-4 pl-2" key={challenge}>
                  {challenge}
                </li>
              ))}
            </ul>
          </div>
        </AnimateIn>

        <AnimateIn variant="fade-up" delay={180}>
          <div id="learnings" className="my-4">
            <h2 className="text-lg font-semibold">Learnings</h2>
            <ul className="list-disc list-outside ">
              {project.learnings?.map((learning) => (
                <li className="ml-4 pl-2" key={learning}>
                  {learning}
                </li>
              ))}
            </ul>
          </div>
        </AnimateIn>

        {project.feedback && (
          <AnimateIn variant="fade-up" delay={270}>
            <div id="feedback" className="my-4">
              <h2 className="text-lg font-semibold">Feedback</h2>
              <p>
                For feedback or suggestions, contact me at:{' '}
                <Link href={siteConfig.links.email}>
                  <span className="text-primary">
                    {siteConfig.links.email.replace('mailto:', '')}
                  </span>
                </Link>
              </p>
            </div>
          </AnimateIn>
        )}

        {project.links && (
          <AnimateIn variant="fade-up" delay={360}>
            <div id="links" className="my-4">
            <h2 className="text-lg font-semibold">
              {project.links.live && project.links.github ? 'Links' : 'Link'}
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              {project.links.live && (
                <Link href={project.links.live} target="_blank">
                  <Badge variant="default" className="px-4 text-base">
                    Live <ExternalLinkIcon className="w-4 h-4 -mt-2" />
                  </Badge>
                </Link>
              )}

              {project.links.github && (
                <Link href={project.links.github} target="_blank">
                  <Badge variant="outline" className="px-4 text-base">
                    Github <ExternalLinkIcon className="w-4 h-4 -mt-2" />
                  </Badge>
                </Link>
              )}
            </div>
            </div>
          </AnimateIn>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
