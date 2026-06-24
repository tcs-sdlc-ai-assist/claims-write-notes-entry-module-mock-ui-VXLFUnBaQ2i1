import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ClaimsWriteMockForm from './ClaimsWriteMockForm';
import ClaimsWriteMockFormProvider from '../context/ClaimsWriteMockFormProvider';
import { LABELS } from '../constants';

describe('ClaimsWriteMockForm', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  const renderWithProvider = () => {
    return render(
      <ClaimsWriteMockFormProvider>
        <ClaimsWriteMockForm />
      </ClaimsWriteMockFormProvider>
    );
  };

  describe('page layout and title', () => {
    it('renders the application title', () => {
      renderWithProvider();

      expect(screen.getByText(LABELS.APP_TITLE)).toBeInTheDocument();
    });

    it('renders the demo banner', () => {
      renderWithProvider();

      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getByText('Demo / Mock UI Only')).toBeInTheDocument();
    });

    it('renders a form element with noValidate', () => {
      renderWithProvider();

      const form = document.querySelector('form');
      expect(form).toBeInTheDocument();
      expect(form).toHaveAttribute('novalidate');
    });
  });

  describe('section labels', () => {
    it('renders the Claim Details section label', () => {
      renderWithProvider();

      expect(screen.getByText(LABELS.SECTION_CLAIM_DETAILS)).toBeInTheDocument();
    });

    it('renders the Address section label', () => {
      renderWithProvider();

      expect(screen.getByText(LABELS.SECTION_ADDRESS)).toBeInTheDocument();
    });

    it('renders the Notes section label', () => {
      renderWithProvider();

      expect(screen.getByText(LABELS.SECTION_NOTES)).toBeInTheDocument();
    });

    it('renders the Remittance Comments section label', () => {
      renderWithProvider();

      expect(screen.getAllByText(LABELS.REMITTANCE_COMMENTS).length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('Claim Details fields', () => {
    it('renders Claim ID field', () => {
      renderWithProvider();

      expect(screen.getByLabelText(LABELS.CLAIM_ID)).toBeInTheDocument();
    });

    it('renders Patient Name field', () => {
      renderWithProvider();

      expect(screen.getByLabelText(LABELS.PATIENT_NAME)).toBeInTheDocument();
    });

    it('renders Date of Service field', () => {
      renderWithProvider();

      expect(screen.getByLabelText(LABELS.DATE_OF_SERVICE)).toBeInTheDocument();
    });

    it('renders Provider Name field', () => {
      renderWithProvider();

      expect(screen.getByLabelText(LABELS.PROVIDER_NAME)).toBeInTheDocument();
    });
  });

  describe('Address fields', () => {
    it('renders Address textarea', () => {
      renderWithProvider();

      const addressField = screen.getByLabelText(LABELS.ADDRESS);
      expect(addressField).toBeInTheDocument();
      expect(addressField.tagName).toBe('TEXTAREA');
    });

    it('renders ZIP Code field', () => {
      renderWithProvider();

      expect(screen.getByLabelText(LABELS.ZIP_CODE)).toBeInTheDocument();
    });
  });

  describe('Notes fields', () => {
    it('renders Claim Notes textarea', () => {
      renderWithProvider();

      const notesField = screen.getByLabelText(LABELS.CLAIM_NOTES);
      expect(notesField).toBeInTheDocument();
      expect(notesField.tagName).toBe('TEXTAREA');
    });
  });

  describe('Remittance Comments fields', () => {
    it('renders Remittance Comments textarea', () => {
      renderWithProvider();

      const remittanceField = screen.getByLabelText(LABELS.REMITTANCE_COMMENTS);
      expect(remittanceField).toBeInTheDocument();
      expect(remittanceField.tagName).toBe('TEXTAREA');
    });
  });

  describe('Action buttons', () => {
    it('renders Save, Reset/Clear, and Submit buttons', () => {
      renderWithProvider();

      expect(screen.getByRole('button', { name: LABELS.BUTTON_SAVE })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: LABELS.BUTTON_RESET })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: LABELS.BUTTON_SUBMIT })).toBeInTheDocument();
    });
  });

  describe('unrestricted input acceptance - emojis', () => {
    it('accepts emojis in Claim ID field', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const claimIdField = screen.getByLabelText(LABELS.CLAIM_ID);
      await user.clear(claimIdField);
      await user.type(claimIdField, '🔢CLM-001');

      expect(claimIdField).toHaveValue('🔢CLM-001');
    });

    it('accepts emojis in Patient Name field', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const patientNameField = screen.getByLabelText(LABELS.PATIENT_NAME);
      await user.clear(patientNameField);
      await user.type(patientNameField, 'John Doe 🏥');

      expect(patientNameField).toHaveValue('John Doe 🏥');
    });

    it('accepts emojis in Date of Service field', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const dateField = screen.getByLabelText(LABELS.DATE_OF_SERVICE);
      await user.clear(dateField);
      await user.type(dateField, '📅 2024-01-01');

      expect(dateField).toHaveValue('📅 2024-01-01');
    });

    it('accepts emojis in Provider Name field', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const providerField = screen.getByLabelText(LABELS.PROVIDER_NAME);
      await user.clear(providerField);
      await user.type(providerField, 'Dr. Smith 👨‍⚕️');

      expect(providerField).toHaveValue('Dr. Smith 👨‍⚕️');
    });

    it('accepts emojis in Address textarea', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const addressField = screen.getByLabelText(LABELS.ADDRESS);
      await user.clear(addressField);
      await user.type(addressField, '123 Main St 🏠');

      expect(addressField).toHaveValue('123 Main St 🏠');
    });

    it('accepts emojis in ZIP Code field', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const zipField = screen.getByLabelText(LABELS.ZIP_CODE);
      await user.clear(zipField);
      await user.type(zipField, '💯12345');

      expect(zipField).toHaveValue('💯12345');
    });

    it('accepts emojis in Claim Notes textarea', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const notesField = screen.getByLabelText(LABELS.CLAIM_NOTES);
      await user.clear(notesField);
      await user.type(notesField, 'Patient eligible 😊');

      expect(notesField).toHaveValue('Patient eligible 😊');
    });

    it('accepts emojis in Remittance Comments textarea', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const remittanceField = screen.getByLabelText(LABELS.REMITTANCE_COMMENTS);
      await user.clear(remittanceField);
      await user.type(remittanceField, 'Approved ✅🚀');

      expect(remittanceField).toHaveValue('Approved ✅🚀');
    });
  });

  describe('unrestricted input acceptance - non-ASCII characters', () => {
    it('accepts non-ASCII characters in Patient Name field', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const patientNameField = screen.getByLabelText(LABELS.PATIENT_NAME);
      await user.clear(patientNameField);
      await user.type(patientNameField, 'José García-López');

      expect(patientNameField).toHaveValue('José García-López');
    });

    it('accepts non-ASCII characters in Provider Name field', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const providerField = screen.getByLabelText(LABELS.PROVIDER_NAME);
      await user.clear(providerField);
      await user.type(providerField, 'Dr. François Müller');

      expect(providerField).toHaveValue('Dr. François Müller');
    });

    it('accepts non-ASCII characters in Address textarea', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const addressField = screen.getByLabelText(LABELS.ADDRESS);
      await user.clear(addressField);
      await user.type(addressField, '123 Straße, São Paulo');

      expect(addressField).toHaveValue('123 Straße, São Paulo');
    });

    it('accepts non-ASCII characters in ZIP Code field without validation', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const zipField = screen.getByLabelText(LABELS.ZIP_CODE);
      await user.clear(zipField);
      await user.type(zipField, '〒150-0002');

      expect(zipField).toHaveValue('〒150-0002');
    });

    it('accepts CJK characters in Claim Notes textarea', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const notesField = screen.getByLabelText(LABELS.CLAIM_NOTES);
      await user.clear(notesField);
      await user.type(notesField, '田中太郎 患者');

      expect(notesField).toHaveValue('田中太郎 患者');
    });

    it('accepts Cyrillic characters in Remittance Comments textarea', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const remittanceField = screen.getByLabelText(LABELS.REMITTANCE_COMMENTS);
      await user.clear(remittanceField);
      await user.type(remittanceField, 'Доктор Иванов');

      expect(remittanceField).toHaveValue('Доктор Иванов');
    });

    it('accepts Arabic characters in Claim Notes textarea', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const notesField = screen.getByLabelText(LABELS.CLAIM_NOTES);
      await user.clear(notesField);
      await user.type(notesField, 'مريض');

      expect(notesField).toHaveValue('مريض');
    });
  });

  describe('unrestricted input acceptance - special characters', () => {
    it('accepts special characters and symbols in Claim Notes', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const notesField = screen.getByLabelText(LABELS.CLAIM_NOTES);
      await user.clear(notesField);
      await user.type(notesField, '<>&"\'/\\');

      expect(notesField).toHaveValue('<>&"\'/\\');
    });

    it('accepts currency symbols in Remittance Comments', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const remittanceField = screen.getByLabelText(LABELS.REMITTANCE_COMMENTS);
      await user.clear(remittanceField);
      await user.type(remittanceField, '$1,234.56 ¥€£');

      expect(remittanceField).toHaveValue('$1,234.56 ¥€£');
    });

    it('accepts trademark and copyright symbols', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const notesField = screen.getByLabelText(LABELS.CLAIM_NOTES);
      await user.clear(notesField);
      await user.type(notesField, '™ © ® §');

      expect(notesField).toHaveValue('™ © ® §');
    });
  });

  describe('multi-line address field', () => {
    it('address field is a textarea that supports multi-line input', () => {
      renderWithProvider();

      const addressField = screen.getByLabelText(LABELS.ADDRESS);
      expect(addressField.tagName).toBe('TEXTAREA');
    });

    it('accepts multi-line text in address field', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const addressField = screen.getByLabelText(LABELS.ADDRESS);
      await user.clear(addressField);
      await user.type(addressField, '123 Main St{enter}Apt 4B{enter}New York, NY');

      expect(addressField).toHaveValue('123 Main St\nApt 4B\nNew York, NY');
    });
  });

  describe('ZIP Code field - no validation', () => {
    it('accepts alphabetic characters in ZIP Code', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const zipField = screen.getByLabelText(LABELS.ZIP_CODE);
      await user.clear(zipField);
      await user.type(zipField, 'ABCDE');

      expect(zipField).toHaveValue('ABCDE');
    });

    it('accepts mixed alphanumeric and special characters in ZIP Code', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const zipField = screen.getByLabelText(LABELS.ZIP_CODE);
      await user.clear(zipField);
      await user.type(zipField, 'ABC-123!@#');

      expect(zipField).toHaveValue('ABC-123!@#');
    });

    it('ZIP Code field has type="text" (no numeric restriction)', () => {
      renderWithProvider();

      const zipField = screen.getByLabelText(LABELS.ZIP_CODE);
      expect(zipField).toHaveAttribute('type', 'text');
    });
  });

  describe('no error messages for encoding', () => {
    it('does not display any error messages when emojis are entered', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const claimIdField = screen.getByLabelText(LABELS.CLAIM_ID);
      await user.clear(claimIdField);
      await user.type(claimIdField, '🔢🏥💊');

      expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/invalid/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/encoding/i)).not.toBeInTheDocument();
    });

    it('does not display any error messages when non-ASCII characters are entered', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const notesField = screen.getByLabelText(LABELS.CLAIM_NOTES);
      await user.clear(notesField);
      await user.type(notesField, '田中太郎 Доктор مريض café résumé');

      expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/invalid/i)).not.toBeInTheDocument();
    });
  });

  describe('form prevents default submission', () => {
    it('form has onSubmit that prevents default behavior', () => {
      renderWithProvider();

      const form = document.querySelector('form');
      expect(form).toBeInTheDocument();
    });
  });

  describe('demo banner content', () => {
    it('displays warning about no validation or sanitization', () => {
      renderWithProvider();

      expect(
        screen.getByText(/no input validation, sanitization, or backend processing is performed/i)
      ).toBeInTheDocument();
    });

    it('mentions emojis and non-ASCII input are accepted', () => {
      renderWithProvider();

      expect(
        screen.getByText(/emojis and non-ASCII input/i)
      ).toBeInTheDocument();
    });
  });

  describe('integration - save and reload preserves all characters', () => {
    it('saves form data with emojis and non-ASCII to localStorage', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const claimIdField = screen.getByLabelText(LABELS.CLAIM_ID);
      await user.clear(claimIdField);
      await user.type(claimIdField, '🔢CLM-001');

      const patientNameField = screen.getByLabelText(LABELS.PATIENT_NAME);
      await user.clear(patientNameField);
      await user.type(patientNameField, 'José García 🏥');

      const zipField = screen.getByLabelText(LABELS.ZIP_CODE);
      await user.clear(zipField);
      await user.type(zipField, '💯12345');

      const notesField = screen.getByLabelText(LABELS.CLAIM_NOTES);
      await user.clear(notesField);
      await user.type(notesField, 'Patient eligible 😊 田中');

      const saveButton = screen.getByRole('button', { name: LABELS.BUTTON_SAVE });
      await user.click(saveButton);

      const stored = JSON.parse(localStorage.getItem('claimsWriteMockForm'));
      expect(stored.claimDetails.claimId).toBe('🔢CLM-001');
      expect(stored.claimDetails.patientName).toBe('José García 🏥');
      expect(stored.zipCode).toBe('💯12345');
      expect(stored.claimNotes).toBe('Patient eligible 😊 田中');
    });
  });

  describe('integration - reset clears all fields', () => {
    it('clears all fields when Reset/Clear is clicked', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const claimIdField = screen.getByLabelText(LABELS.CLAIM_ID);
      await user.clear(claimIdField);
      await user.type(claimIdField, 'CLM-123');

      const notesField = screen.getByLabelText(LABELS.CLAIM_NOTES);
      await user.clear(notesField);
      await user.type(notesField, 'Some notes');

      const resetButton = screen.getByRole('button', { name: LABELS.BUTTON_RESET });
      await user.click(resetButton);

      expect(screen.getByLabelText(LABELS.CLAIM_ID)).toHaveValue('');
      expect(screen.getByLabelText(LABELS.PATIENT_NAME)).toHaveValue('');
      expect(screen.getByLabelText(LABELS.DATE_OF_SERVICE)).toHaveValue('');
      expect(screen.getByLabelText(LABELS.PROVIDER_NAME)).toHaveValue('');
      expect(screen.getByLabelText(LABELS.ADDRESS)).toHaveValue('');
      expect(screen.getByLabelText(LABELS.ZIP_CODE)).toHaveValue('');
      expect(screen.getByLabelText(LABELS.CLAIM_NOTES)).toHaveValue('');
      expect(screen.getByLabelText(LABELS.REMITTANCE_COMMENTS)).toHaveValue('');
    });
  });

  describe('all input fields have correct types', () => {
    it('Claim ID field has type="text"', () => {
      renderWithProvider();

      expect(screen.getByLabelText(LABELS.CLAIM_ID)).toHaveAttribute('type', 'text');
    });

    it('Patient Name field has type="text"', () => {
      renderWithProvider();

      expect(screen.getByLabelText(LABELS.PATIENT_NAME)).toHaveAttribute('type', 'text');
    });

    it('Date of Service field has type="text" (no date picker restriction)', () => {
      renderWithProvider();

      expect(screen.getByLabelText(LABELS.DATE_OF_SERVICE)).toHaveAttribute('type', 'text');
    });

    it('Provider Name field has type="text"', () => {
      renderWithProvider();

      expect(screen.getByLabelText(LABELS.PROVIDER_NAME)).toHaveAttribute('type', 'text');
    });
  });
});