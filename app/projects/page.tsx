import { PageHeader, PageHeaderHeading } from '@/components/page-header';
import Pager from '@/components/pager';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { projects } from '@/constants/projects';
import Link from 'next/link';
import { AnimateIn } from '@/components/animate-in';

const ProjectsPage = () => {
  return (
    <>
      <AnimateIn delay={0}>
        <PageHeader className="mb-10">
          <PageHeaderHeading>Projects</PageHeaderHeading>
          <PageHeaderHeading className="mt-2 text-muted-foreground">
            A lot of ideas, but some are still under construction!
          </PageHeaderHeading>
        </PageHeader>
      </AnimateIn>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 card-container">
        {projects.map((project, index) => (
          <AnimateIn key={index} delay={index * 90}>
            <Card
              title={project.overview}
              className="relative w-full h-full transition-all duration-300 cursor-pointer isolate hover:scale-[1.03] hover:shadow-lg hover:shadow-primary/10 hover:border-primary/30 card-glow"
            >
              <CardHeader>
                <CardTitle className="leading-6">{project.title}</CardTitle>
                <CardDescription className="flex flex-col gap-2">
                  {project.tagline}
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
