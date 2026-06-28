import { PageHeader, PageHeaderHeading } from "@/components/page-header";
import { AnimateIn } from "@/components/animate-in";
import { RevealText } from "@/components/reveal-text";

const TestimonialsPage = () => {
  return (
    <>
      <PageHeader>
        <PageHeaderHeading>
          <RevealText as="span" text="Testimonials" stagger={70} />
        </PageHeaderHeading>
        <AnimateIn variant="fade-up" delay={250}>
          <PageHeaderHeading className="mt-2 text-muted-foreground">
            Get the truth from those who’ve seen my work firsthand!
          </PageHeaderHeading>
        </AnimateIn>
      </PageHeader>
    </>
  );
};
export default TestimonialsPage;
