import { useClaimsForm } from '../hooks/useClaimsForm';
import { LABELS } from '../constants';

/**
 * ClaimNotesSection renders the Claim Notes section of the form.
 * Includes a large textarea for free-text claim notes accepting unrestricted input
 * (including emojis, non-ASCII characters).
 * @returns {JSX.Element}
 */
function ClaimNotesSection() {
  const { formData, setFormData } = useClaimsForm();

  const handleClaimNotesChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      claimNotes: e.target.value,
    }));
  };

  return (
    <fieldset className="border border-gray-300 rounded-lg p-4 mb-6">
      <legend className="text-lg font-semibold text-gray-700 px-2">
        {LABELS.SECTION_NOTES}
      </legend>
      <div className="grid grid-cols-1 gap-4 mt-2">
        <div className="flex flex-col">
          <label
            htmlFor="claimNotes"
            className="text-sm font-medium text-gray-600 mb-1"
          >
            {LABELS.CLAIM_NOTES}
          </label>
          <textarea
            id="claimNotes"
            aria-label={LABELS.CLAIM_NOTES}
            value={formData.claimNotes}
            onChange={handleClaimNotesChange}
            rows={6}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y"
          />
        </div>
      </div>
    </fieldset>
  );
}

export default ClaimNotesSection;