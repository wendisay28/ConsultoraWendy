import CaseStudies from '../CaseStudies';

export default function CaseStudiesExample() {
  return (
    <CaseStudies onViewMore={(caseId) => console.log('View more case study:', caseId)} />
  );
}