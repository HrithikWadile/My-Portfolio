import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import Pager from '@/components/pager';
import TimelineViewer from '@/components/timeline-viewer';
import { certifications } from '@/constants/certifications';

const CertificationsPage = () => {
  return (
    <>
      <PageHeader className="mb-10">
        <PageHeaderHeading>Certifications</PageHeaderHeading>
        <PageHeaderDescription>
          Professional certifications validating my expertise in specialized
          domains and technical competencies.
        </PageHeaderDescription>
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
