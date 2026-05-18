import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';

const AboutMePage = () => {
  return (
    <>
      <PageHeader>
        <PageHeaderHeading>About Hrithik</PageHeaderHeading>
        <PageHeaderHeading className="mt-2 text-muted-foreground">
          AI Engineer • Full-Stack Developer • Problem Solver
        </PageHeaderHeading>
        <PageHeaderDescription>
          I am an MSc Data Science & AI student at SRH University with a passion for building intelligent systems and scalable web applications. My journey in tech has been driven by a fascination with artificial intelligence, machine learning, and building solutions that solve real-world problems.
        </PageHeaderDescription>

        <PageHeaderDescription>
          With hands-on experience in full-stack development, AI agents, and data science, I specialize in designing and implementing intelligent systems using modern frameworks and tools. Currently based in Mannheim, Germany, I focus on combining theoretical knowledge with practical applications to create impactful solutions.
        </PageHeaderDescription>

        <PageHeaderDescription>
          Beyond technical work, I thrive in collaborative environments and enjoy mentoring others. I'm passionate about contributing to open-source projects, learning from the global developer community, and building products that make a real difference. I'm actively seeking Working Student opportunities to expand my expertise and contribute to innovative projects.
        </PageHeaderDescription>
      </PageHeader>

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
