import { LABELS } from '../constants';
import DemoBanner from '../components/DemoBanner';
import ClaimDetailsSection from '../components/ClaimDetailsSection';
import AddressSection from '../components/AddressSection';
import ClaimNotesSection from '../components/ClaimNotesSection';
import RemittanceCommentsSection from '../components/RemittanceCommentsSection';
import ActionButtons from '../components/ActionButtons';

/**
 * ClaimsWriteMockForm is the main form page component that composes all section components
 * into a single cohesive Claims Enquiry / Remittance Advice form layout.
 * Includes DemoBanner, ClaimDetailsSection, AddressSection, ClaimNotesSection,
 * RemittanceCommentsSection, and ActionButtons.
 * @returns {JSX.Element}
 */
function ClaimsWriteMockForm() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          {LABELS.APP_TITLE}
        </h1>
        <DemoBanner />
        <form
          onSubmit={(e) => e.preventDefault()}
          noValidate
          className="space-y-0"
        >
          <ClaimDetailsSection />
          <AddressSection />
          <ClaimNotesSection />
          <RemittanceCommentsSection />
          <ActionButtons />
        </form>
      </div>
    </div>
  );
}

export default ClaimsWriteMockForm;