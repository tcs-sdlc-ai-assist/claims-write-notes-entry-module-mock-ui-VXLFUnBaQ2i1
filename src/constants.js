/**
 * Shared constants for the Claims Write Mock UI
 */

/** localStorage key for persisting form data */
export const STORAGE_KEY = 'claimsWriteMockForm';

/** Default form data shape with all fields as empty strings */
export const DEFAULT_FORM_DATA = {
  claimDetails: {
    claimId: '',
    patientName: '',
    dateOfService: '',
    providerName: '',
  },
  address: '',
  zipCode: '',
  claimNotes: '',
  remittanceComments: '',
};

/** UI section labels */
export const LABELS = {
  APP_TITLE: 'Claims Enquiry / Remittance Advice',
  SECTION_CLAIM_DETAILS: 'Claim Details',
  CLAIM_ID: 'Claim ID',
  PATIENT_NAME: 'Patient Name',
  DATE_OF_SERVICE: 'Date of Service',
  PROVIDER_NAME: 'Provider Name',
  SECTION_ADDRESS: 'Address',
  ADDRESS: 'Address',
  ZIP_CODE: 'ZIP Code',
  SECTION_NOTES: 'Notes',
  CLAIM_NOTES: 'Claim Notes',
  REMITTANCE_COMMENTS: 'Remittance Comments',
  BUTTON_SAVE: 'Save',
  BUTTON_RESET: 'Reset / Clear',
  BUTTON_SUBMIT: 'Submit',
  SUBMIT_CONFIRMATION: 'Form submitted successfully (simulated).',
  RESET_CONFIRMATION: 'Form has been cleared.',
  SAVE_CONFIRMATION: 'Form data saved.',
};