import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';
import TimelineViewer from '@/components/timeline-viewer';
import { certifications } from '@/constants/certifications';
import { AnimateIn } from '@/components/animate-in';
import { RevealText } from '@/components/reveal-text';

const CertificationsPage = () => {
  return (
    <>
      <PageHeader className="mb-10">
        <PageHeaderHeading>
          <RevealText as="span" text="Certifications" stagger={70} />
        </PageHeaderHeading>
        <AnimateIn variant="blur-in" delay={300}>
          <PageHeaderDescription>
            Professional certifications validating my expertise in specialized
            domains and technical competencies.
          </PageHeaderDescription>
        </AnimateIn>
      </PageHeader>

      <TimelineViewer data={certifications} />

      <Pager
        prevHref="/education"
        nextHref="/contact"
        prevTitle="Education"
        nextTitle="Contact"
      />
    </>
  );
};
export default CertificationsPage;
