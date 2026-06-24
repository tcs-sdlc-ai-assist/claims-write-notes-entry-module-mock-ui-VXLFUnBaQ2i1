import { createContext, useState, useEffect, useCallback, useContext } from 'react';
import PropTypes from 'prop-types';
import { DEFAULT_FORM_DATA, LABELS } from '../constants';
import { saveFormData as persistFormData, loadFormData, clearFormData } from '../utils/localStorageManager';

const ClaimsWriteMockFormContext = createContext(null);

/**
 * Custom hook to consume the ClaimsWriteMockFormContext.
 * Throws if used outside of ClaimsWriteMockFormProvider.
 * @returns {{ formData: object, setFormData: Function, saveFormData: Function, resetFormData: Function, submitFormData: Function, statusMessage: string }}
 */
export function useClaimsWriteMockForm() {
  const context = useContext(ClaimsWriteMockFormContext);
  if (!context) {
    throw new Error('useClaimsWriteMockForm must be used within a ClaimsWriteMockFormProvider');
  }
  return context;
}

/**
 * Provider component that manages form state, persistence, and action handlers.
 * @param {{ children: React.ReactNode }} props
 */
function ClaimsWriteMockFormProvider({ children }) {
  const [formData, setFormData] = useState(() => {
    const saved = loadFormData();
    return saved || { ...DEFAULT_FORM_DATA, claimDetails: { ...DEFAULT_FORM_DATA.claimDetails } };
  });
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    const saved = loadFormData();
    if (saved) {
      setFormData(saved);
    }
  }, []);

  const saveFormDataHandler = useCallback(() => {
    const result = persistFormData(formData);
    if (result.success) {
      setStatusMessage(LABELS.SAVE_CONFIRMATION);
    } else {
      setStatusMessage('Failed to save form data.');
    }
  }, [formData]);

  const resetFormData = useCallback(() => {
    clearFormData();
    setFormData({ ...DEFAULT_FORM_DATA, claimDetails: { ...DEFAULT_FORM_DATA.claimDetails } });
    setStatusMessage(LABELS.RESET_CONFIRMATION);
  }, []);

  const submitFormData = useCallback(() => {
    setStatusMessage(LABELS.SUBMIT_CONFIRMATION);
  }, []);

  const value = {
    formData,
    setFormData,
    saveFormData: saveFormDataHandler,
    resetFormData,
    submitFormData,
    statusMessage,
  };

  return (
    <ClaimsWriteMockFormContext.Provider value={value}>
      {children}
    </ClaimsWriteMockFormContext.Provider>
  );
}

ClaimsWriteMockFormProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export { ClaimsWriteMockFormContext };
export default ClaimsWriteMockFormProvider;