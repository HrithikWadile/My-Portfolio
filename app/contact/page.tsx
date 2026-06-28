import { PageHeader, PageHeaderHeading } from '@/components/page-header';
import Pager from '@/components/pager';
import ContactForm from './ContactForm';
import { AnimateIn } from '@/components/animate-in';
import { RevealText } from '@/components/reveal-text';

const ContactPage = async () => {
  return (
    <>
      <PageHeader>
        <PageHeaderHeading>
          <RevealText as="span" text="Contact" stagger={70} />
        </PageHeaderHeading>
        <AnimateIn variant="fade-up" delay={250}>
          <PageHeaderHeading className="mt-2 text-muted-foreground">
            Get in touch before I write another line of code!
          </PageHeaderHeading>
        </AnimateIn>
      </PageHeader>

      <div className="mt-4">
        <ContactForm /> 
      </div>

      <Pager
        prevHref="/certifications"
        nextHref="/stats"
        prevTitle="Certifications"
        nextTitle="Stats"
      />
    </>
  );
};
export default ContactPage;
