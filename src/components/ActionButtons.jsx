import { useCallback } from 'react';
import { useClaimsForm } from '../hooks/useClaimsForm';
import { LABELS } from '../constants';
import ToastNotification from './ToastNotification';

/**
 * ActionButtons renders Save, Reset/Clear, and simulated Submit buttons.
 * Uses the useClaimsForm hook to call saveFormData, resetFormData, and submitFormData.
 * Displays ToastNotification for user feedback on each action.
 * @returns {JSX.Element}
 */
function ActionButtons() {
  const { saveFormData, resetFormData, submitFormData, statusMessage } = useClaimsForm();

  const handleSave = useCallback(() => {
    saveFormData();
  }, [saveFormData]);

  const handleReset = useCallback(() => {
    resetFormData();
  }, [resetFormData]);

  const handleSubmit = useCallback(() => {
    submitFormData();
  }, [submitFormData]);

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 mt-6">
        <button
          type="button"
          aria-label={LABELS.BUTTON_SAVE}
          onClick={handleSave}
          className="inline-flex items-center rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          {LABELS.BUTTON_SAVE}
        </button>
        <button
          type="button"
          aria-label={LABELS.BUTTON_RESET}
          onClick={handleReset}
          className="inline-flex items-center rounded-md bg-gray-500 px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
        >
          {LABELS.BUTTON_RESET}
        </button>
        <button
          type="button"
          aria-label={LABELS.BUTTON_SUBMIT}
          onClick={handleSubmit}
          className="inline-flex items-center rounded-md bg-green-600 px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
        >
          {LABELS.BUTTON_SUBMIT}
        </button>
      </div>
      <ToastNotification
        message={statusMessage}
        visible={!!statusMessage}
      />
    </>
  );
}

export default ActionButtons;