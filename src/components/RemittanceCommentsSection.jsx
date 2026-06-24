import { useClaimsForm } from '../hooks/useClaimsForm';
import { LABELS } from '../constants';

/**
 * RemittanceCommentsSection renders the Remittance Comments section of the form.
 * Includes a large textarea for free-text remittance comments accepting unrestricted input
 * (including emojis, non-ASCII characters).
 * @returns {JSX.Element}
 */
function RemittanceCommentsSection() {
  const { formData, setFormData } = useClaimsForm();

  const handleRemittanceCommentsChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      remittanceComments: e.target.value,
    }));
  };

  return (
    <fieldset className="border border-gray-300 rounded-lg p-4 mb-6">
      <legend className="text-lg font-semibold text-gray-700 px-2">
        {LABELS.REMITTANCE_COMMENTS}
      </legend>
      <div className="grid grid-cols-1 gap-4 mt-2">
        <div className="flex flex-col">
          <label
            htmlFor="remittanceComments"
            className="text-sm font-medium text-gray-600 mb-1"
          >
            {LABELS.REMITTANCE_COMMENTS}
          </label>
          <textarea
            id="remittanceComments"
            aria-label={LABELS.REMITTANCE_COMMENTS}
            value={formData.remittanceComments}
            onChange={handleRemittanceCommentsChange}
            rows={6}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y"
          />
        </div>
      </div>
    </fieldset>
  );
}

export default RemittanceCommentsSection;