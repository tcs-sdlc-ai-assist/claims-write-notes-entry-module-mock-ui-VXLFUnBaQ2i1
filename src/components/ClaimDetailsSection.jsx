import { useClaimsForm } from '../hooks/useClaimsForm';
import { LABELS } from '../constants';

/**
 * ClaimDetailsSection renders the Claim Details section of the form.
 * All input fields accept unrestricted input (including emojis, non-ASCII characters).
 * @returns {JSX.Element}
 */
function ClaimDetailsSection() {
  const { formData, setFormData } = useClaimsForm();

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({
      ...prev,
      claimDetails: {
        ...prev.claimDetails,
        [field]: e.target.value,
      },
    }));
  };

  return (
    <fieldset className="border border-gray-300 rounded-lg p-4 mb-6">
      <legend className="text-lg font-semibold text-gray-700 px-2">
        {LABELS.SECTION_CLAIM_DETAILS}
      </legend>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        <div className="flex flex-col">
          <label
            htmlFor="claimId"
            className="text-sm font-medium text-gray-600 mb-1"
          >
            {LABELS.CLAIM_ID}
          </label>
          <input
            id="claimId"
            type="text"
            aria-label={LABELS.CLAIM_ID}
            value={formData.claimDetails.claimId}
            onChange={handleChange('claimId')}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="flex flex-col">
          <label
            htmlFor="patientName"
            className="text-sm font-medium text-gray-600 mb-1"
          >
            {LABELS.PATIENT_NAME}
          </label>
          <input
            id="patientName"
            type="text"
            aria-label={LABELS.PATIENT_NAME}
            value={formData.claimDetails.patientName}
            onChange={handleChange('patientName')}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="flex flex-col">
          <label
            htmlFor="dateOfService"
            className="text-sm font-medium text-gray-600 mb-1"
          >
            {LABELS.DATE_OF_SERVICE}
          </label>
          <input
            id="dateOfService"
            type="text"
            aria-label={LABELS.DATE_OF_SERVICE}
            value={formData.claimDetails.dateOfService}
            onChange={handleChange('dateOfService')}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="flex flex-col">
          <label
            htmlFor="providerName"
            className="text-sm font-medium text-gray-600 mb-1"
          >
            {LABELS.PROVIDER_NAME}
          </label>
          <input
            id="providerName"
            type="text"
            aria-label={LABELS.PROVIDER_NAME}
            value={formData.claimDetails.providerName}
            onChange={handleChange('providerName')}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </fieldset>
  );
}

export default ClaimDetailsSection;