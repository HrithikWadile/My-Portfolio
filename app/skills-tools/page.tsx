import { Icons } from '@/components/icons';
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';
import { Badge } from '@/components/ui/badge';
import { skillCategories } from '@/constants';
import { AnimateIn } from '@/components/animate-in';
import { RevealText } from '@/components/reveal-text';

const SkillsToolsPage = () => {
  return (
    <>
      <PageHeader>
        <PageHeaderHeading>
          <RevealText as="span" text="Skills & Tools" stagger={70} />
        </PageHeaderHeading>
        <AnimateIn variant="fade-up" delay={250}>
          <PageHeaderHeading className="mt-2 text-muted-foreground">
            Learned by coding all night and debugging all day!
          </PageHeaderHeading>
        </AnimateIn>
        <AnimateIn variant="blur-in" delay={400}>
          <PageHeaderDescription>
            As a full-stack Software Engineer, I specialize in building scalable
            web applications using modern technologies such as Next.js, React,
            and Tailwind CSS. I&apos;m also expanding my expertise into DevOps
            and cloud practices to create efficient, maintainable, robust web
            solutions.
          </PageHeaderDescription>
        </AnimateIn>
      </PageHeader>

      {/* Grouped skill categories */}
      <div className="mt-10 flex flex-col gap-8">
        {skillCategories.map((group, gi) => (
          <AnimateIn key={group.category} variant="fade-up" delay={gi * 90}>
            <div className="rounded-xl border border-border/40 bg-card/30 p-5 backdrop-blur-sm transition-colors hover:border-primary/30">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary/80">
                {group.category}
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                {group.skills.map((item) => (
                  <Badge
                    key={item.title}
                    className="cursor-default p-4 py-2 border border-secondary bg-secondary-foreground text-secondary transition-transform duration-200 hover:scale-105 hover:shadow-md hover:shadow-primary/10"
                  >
                    {Icons[item.icon as keyof typeof Icons]?.({
                      className: 'mr-2 size-4',
                    })}
                    {item.title}
                  </Badge>
                ))}
              </div>
            </div>
          </AnimateIn>
        ))}
      </div>

      <Pager
        prevHref="/projects"
        nextHref="/experience"
        prevTitle="Projects"
        nextTitle="Experience"
      />
    </>
  );
};
export default SkillsToolsPage;
