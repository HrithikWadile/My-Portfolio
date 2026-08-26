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
          text="AI Engineer • Agent Systems • Full-Stack Products"
          delay={350}
          stagger={28}
          className="mt-3 text-xl font-bold leading-tight tracking-tighter text-muted-foreground sm:text-2xl md:text-3xl"
        />

        <AnimateIn variant="blur-in" delay={700}>
          <PageHeaderDescription>
            I build AI agent systems — and the full-stack products around them.
            From an agent payment gateway on the MCP protocol to RAG-powered
            automation with LangGraph, I turn frontier AI into working
            software. MS Data Science &amp; AI student at SRH University,
            currently working as a Full-Stack Developer (Working Student) at
            Control Engineering Systems in Mannheim, Germany.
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

      {/* Numbered highlights, Fable-style */}
      <AnimateIn variant="fade-up" delay={1000}>
        <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              n: '01',
              title: 'Published Researcher',
              detail: 'Multimodal CNN research in an international journal',
            },
            {
              n: '02',
              title: '2× Hackathon Builds',
              detail: 'MCP-Gateway in Berlin · TenderFlow at Q-Hack Mannheim',
            },
            {
              n: '03',
              title: 'Production Deployments',
              detail: 'CI/CD to Google Cloud Run, Vercel & Cloudflare edge',
            },
          ].map((item) => (
            <div
              key={item.n}
              className="rounded-lg border border-border/40 bg-card/30 p-4 backdrop-blur-sm transition-colors hover:border-primary/30"
            >
              <span className="font-mono text-xs text-primary">{item.n}</span>
              <div className="mt-1 text-sm font-semibold">{item.title}</div>
              <div className="mt-0.5 text-xs font-light text-muted-foreground">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </AnimateIn>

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
