import { useClaimsForm } from '../hooks/useClaimsForm';
import { LABELS } from '../constants';

/**
 * AddressSection renders the Address section of the form.
 * Includes a multi-line textarea for address and a ZIP Code input field.
 * All input fields accept unrestricted input (including emojis, non-ASCII characters).
 * @returns {JSX.Element}
 */
function AddressSection() {
  const { formData, setFormData } = useClaimsForm();

  const handleAddressChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      address: e.target.value,
    }));
  };

  const handleZipCodeChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      zipCode: e.target.value,
    }));
  };

  return (
    <fieldset className="border border-gray-300 rounded-lg p-4 mb-6">
      <legend className="text-lg font-semibold text-gray-700 px-2">
        {LABELS.SECTION_ADDRESS}
      </legend>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        <div className="flex flex-col md:col-span-2">
          <label
            htmlFor="address"
            className="text-sm font-medium text-gray-600 mb-1"
          >
            {LABELS.ADDRESS}
          </label>
          <textarea
            id="address"
            aria-label={LABELS.ADDRESS}
            value={formData.address}
            onChange={handleAddressChange}
            rows={3}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y"
          />
        </div>
        <div className="flex flex-col">
          <label
            htmlFor="zipCode"
            className="text-sm font-medium text-gray-600 mb-1"
          >
            {LABELS.ZIP_CODE}
          </label>
          <input
            id="zipCode"
            type="text"
            aria-label={LABELS.ZIP_CODE}
            value={formData.zipCode}
            onChange={handleZipCodeChange}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </fieldset>
  );
}

export default AddressSection;