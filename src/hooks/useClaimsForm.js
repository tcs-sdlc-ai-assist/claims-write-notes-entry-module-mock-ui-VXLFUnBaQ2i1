import { useClaimsWriteMockForm } from '../context/ClaimsWriteMockFormProvider';

/**
 * Custom React hook that consumes the ClaimsWriteMockFormContext.
 * Returns formData, setFormData, saveFormData, resetFormData, submitFormData, and statusMessage.
 * Throws an error if used outside of ClaimsWriteMockFormProvider.
 * @returns {{ formData: object, setFormData: Function, saveFormData: Function, resetFormData: Function, submitFormData: Function, statusMessage: string }}
 */
export function useClaimsForm() {
  return useClaimsWriteMockForm();
}

export default useClaimsForm;