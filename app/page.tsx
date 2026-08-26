import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
} from '@/components/page-header';
import Pager from '@/components/pager';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site';
import { ArrowDown, ExternalLink, Mail } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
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
  'Full-Stack Developer @ Control Engineering Systems',
  'Mannheim · Germany',
];

const IntroductionPage = async () => {
  return (
    <>
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto]">
      <PageHeader>
        {/* Big display name with mask reveal + Fable-style gradient blocks */}
        <h1 className="flex flex-wrap items-center gap-x-4 gap-y-1 text-4xl font-bold leading-[1.05] tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          <RevealText
            as="span"
            text="Hrithik"
            stagger={90}
            className="gradient-text"
          />
          <AnimateIn variant="scale-in" delay={220}>
            <span className="gradient-block animate-float-y block size-7 sm:size-9 md:size-11 lg:size-12" />
          </AnimateIn>
          <RevealText
            as="span"
            text="Wadile"
            delay={280}
            stagger={90}
            className="gradient-text"
          />
          <AnimateIn variant="scale-in" delay={480}>
            <span
              className="gradient-block gradient-block-cool animate-float-y block size-7 sm:size-9 md:size-11 lg:size-12"
              style={{ animationDelay: '1.6s' }}
            />
          </AnimateIn>
        </h1>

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
            Mannheim, Germany, working as a Full-Stack Developer (Working
            Student) at Control Engineering Systems.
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

      {/* Profile photo with gradient ring */}
      <AnimateIn variant="scale-in" delay={600} className="justify-self-center md:justify-self-end">
        <div className="animate-float-y rounded-2xl bg-gradient-to-br from-primary via-violet-400 to-blue-400 p-[3px] shadow-lg shadow-primary/20">
          <Image
            src="/profile.png"
            alt="Hrithik Wadile"
            width={640}
            height={640}
            priority
            className="block w-44 rounded-[calc(1rem-2px)] object-cover sm:w-52 md:w-60 lg:w-64"
          />
        </div>
      </AnimateIn>
      </div>

      <AnimateIn variant="fade-up" delay={1100}>
        <Ticker items={tickerItems} />
      </AnimateIn>

      <AnimateIn variant="fade-in" delay={1400}>
        <div className="mt-8 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          Scroll to explore
          <ArrowDown className="size-3.5 animate-scroll-hint" />
        </div>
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
