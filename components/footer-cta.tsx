import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Button } from '@/components/ui/button';
import { Magnetic } from '@/components/magnetic';
import { RevealText } from '@/components/reveal-text';
import { AnimateIn } from '@/components/animate-in';

/** Big agency-style pre-footer CTA shown on every page. */
export function FooterCta() {
  return (
    <section className="border-t border-grid">
      <div className="container-wrapper">
        <div className="container flex flex-col items-start gap-6 py-16 md:py-24">
          <AnimateIn variant="fade-up">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Have a project in mind?
            </p>
          </AnimateIn>

          <h2 className="mb-0 text-4xl font-bold leading-[1.05] tracking-tighter sm:text-5xl md:text-6xl">
            <RevealText as="span" text="Let's build" stagger={70} />
            <RevealText
              as="span"
              text="something great together."
              delay={200}
              stagger={55}
              className="gradient-text"
            />
          </h2>

          <AnimateIn variant="fade-up" delay={500}>
            <div className="flex flex-wrap items-center gap-5">
              <Magnetic>
                <Button asChild size="lg" className="rounded-full px-8">
                  <Link href="/contact">
                    Say hello
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </Magnetic>
              <Link
                href={siteConfig.links.email}
                className="link-underline text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {siteConfig.links.email.replace('mailto:', '')}
              </Link>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
