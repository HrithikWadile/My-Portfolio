import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
} from '@/components/page-header';
import Pager from '@/components/pager';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site';
import { ExternalLink, Mail } from 'lucide-react';
import Link from 'next/link';
import { AnimateIn } from '@/components/animate-in';
import { Ticker } from '@/components/ticker';
import { RevealText } from '@/components/reveal-text';
import { Magnetic } from '@/components/magnetic';

const tickerItems = [
  'AI Engineer',
  'Full-Stack Developer',
  'Data Science',
  'Python',
  'TypeScript',
  'Machine Learning',
  'Next.js',
  'Open to Work',
  'Mannheim · Germany',
];

const IntroductionPage = async () => {
  return (
    <>
      <PageHeader>
        {/* Big display name with word-by-word mask reveal */}
        <RevealText
          as="h1"
          text="Hrithik Wadile"
          stagger={90}
          className="gradient-text text-4xl font-bold leading-[1.05] tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl"
        />

        <RevealText
          as="h2"
          text="AI Engineer • Full-Stack Developer • Data Science Enthusiast"
          delay={350}
          stagger={28}
          className="mt-3 text-xl font-bold leading-tight tracking-tighter text-muted-foreground sm:text-2xl md:text-3xl"
        />

        <AnimateIn variant="blur-in" delay={700}>
          <PageHeaderDescription>
            MS Data Science &amp; AI student at SRH University with hands-on
            experience in building AI agents, full-stack applications, and
            data-driven solutions. I specialize in developing intelligent
            systems using modern frameworks and technologies. Currently based in
            Mannheim, Germany, seeking Working Student opportunities.
          </PageHeaderDescription>
        </AnimateIn>

        <AnimateIn variant="fade-up" delay={950}>
          <PageActions>
            <Magnetic>
              <Button asChild size="sm" className="rounded-md">
                <Link href={siteConfig.links.resume} target="_blank">
                  Get Resume
                  <ExternalLink className="size-3" strokeWidth={2} />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="sm" variant="ghost" className="rounded-md">
                <Link href={siteConfig.links.email}>
                  <Mail className="size-4" />
                  Send Mail
                </Link>
              </Button>
            </Magnetic>
          </PageActions>
        </AnimateIn>
      </PageHeader>

      <AnimateIn variant="fade-up" delay={1100}>
        <Ticker items={tickerItems} />
      </AnimateIn>

      <Pager
        prevHref="/"
        nextHref="/about"
        prevTitle="Previous"
        nextTitle="About Me"
      />
    </>
  );
};
export default IntroductionPage;
