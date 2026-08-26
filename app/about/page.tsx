import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';
import { AnimateIn } from '@/components/animate-in';

const AboutMePage = () => {
  return (
    <>
      <AnimateIn delay={0}>
        <PageHeader>
          <PageHeaderHeading>About Hrithik</PageHeaderHeading>
          <PageHeaderHeading className="mt-2 text-muted-foreground">
            AI Engineer • Agent Systems • Full-Stack Products
          </PageHeaderHeading>
        </PageHeader>
      </AnimateIn>

      <AnimateIn delay={120}>
        <PageHeaderDescription className="mt-4">
          I am an MSc Data Science &amp; AI student at SRH University with a
          passion for building intelligent systems and scalable web applications.
          My journey in tech has been driven by a fascination with artificial
          intelligence, machine learning, and building solutions that solve
          real-world problems.
        </PageHeaderDescription>
      </AnimateIn>

      <AnimateIn delay={200}>
        <PageHeaderDescription>
          With hands-on experience in full-stack development, AI agents, and
          data science, I specialize in designing and implementing intelligent
          systems using modern frameworks and tools. My research on multimodal
          deep learning for bird species identification was published in an
          international journal. Currently based in Mannheim, Germany, I focus
          on combining theoretical knowledge with practical applications to
          create impactful solutions.
        </PageHeaderDescription>
      </AnimateIn>

      <AnimateIn delay={280}>
        <PageHeaderDescription>
          Beyond technical work, I thrive in collaborative environments and
          enjoy mentoring others. I&apos;m passionate about contributing to
          open-source projects, learning from the global developer community,
          and building products that make a real difference. Currently, I&apos;m
          working as a Full-Stack Developer (Working Student) at Control
          Engineering Systems in Mannheim, building responsive web applications
          and contributing to application architecture.
        </PageHeaderDescription>
      </AnimateIn>

      <Pager
        prevHref="/"
        nextHref="/projects"
        prevTitle="Introduction"
        nextTitle="Projects"
      />
    </>
  );
};
export default AboutMePage;
