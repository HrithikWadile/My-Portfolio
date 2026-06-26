import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site';
import { ExternalLink, Mail } from 'lucide-react';
import Link from 'next/link';
import { AnimateIn } from '@/components/animate-in';
import { Ticker } from '@/components/ticker';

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
      <AnimateIn delay={0}>
        <PageHeader>
          <PageHeaderHeading className="gradient-text">
            Hrithik Wadile
          </PageHeaderHeading>
          <PageHeaderHeading className="mt-2 text-muted-foreground">
            AI Engineer • Full-Stack Developer • Data Science Enthusiast
          </PageHeaderHeading>
          <PageHeaderDescription>
            MS Data Science &amp; AI student at SRH University with hands-on
            experience in building AI agents, full-stack applications, and
            data-driven solutions. I specialize in developing intelligent
            systems using modern frameworks and technologies. Currently based in
            Mannheim, Germany, seeking Working Student opportunities.
          </PageHeaderDescription>
          <PageActions>
            <Button asChild size="sm" className="rounded-md">
              <Link href={siteConfig.links.resume} target="_blank">
                Get Resume
                <ExternalLink className="size-3" strokeWidth={2} />
              </Link>
            </Button>
            <Button asChild size="sm" variant="ghost" className="rounded-md">
              <Link href={siteConfig.links.email}>
                <Mail className="size-4" />
                Send Mail
              </Link>
            </Button>
          </PageActions>
        </PageHeader>
      </AnimateIn>

      <AnimateIn delay={180}>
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
