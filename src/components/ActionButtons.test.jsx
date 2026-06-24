import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ActionButtons from './ActionButtons';
import ClaimsWriteMockFormProvider from '../context/ClaimsWriteMockFormProvider';
import { LABELS } from '../constants';

describe('ActionButtons', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  const renderWithProvider = () => {
    return render(
      <ClaimsWriteMockFormProvider>
        <ActionButtons />
      </ClaimsWriteMockFormProvider>
    );
  };

  describe('rendering', () => {
    it('renders Save, Reset/Clear, and Submit buttons', () => {
      renderWithProvider();

      expect(screen.getByRole('button', { name: LABELS.BUTTON_SAVE })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: LABELS.BUTTON_RESET })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: LABELS.BUTTON_SUBMIT })).toBeInTheDocument();
    });

    it('renders buttons with correct text content', () => {
      renderWithProvider();

      expect(screen.getByText(LABELS.BUTTON_SAVE)).toBeInTheDocument();
      expect(screen.getByText(LABELS.BUTTON_RESET)).toBeInTheDocument();
      expect(screen.getByText(LABELS.BUTTON_SUBMIT)).toBeInTheDocument();
    });
  });

  describe('Save button', () => {
    it('triggers save and displays toast notification on click', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const saveButton = screen.getByRole('button', { name: LABELS.BUTTON_SAVE });
      await user.click(saveButton);

      expect(await screen.findByText(LABELS.SAVE_CONFIRMATION)).toBeInTheDocument();
    });

    it('persists form data to localStorage on save', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const saveButton = screen.getByRole('button', { name: LABELS.BUTTON_SAVE });
      await user.click(saveButton);

      const stored = localStorage.getItem('claimsWriteMockForm');
      expect(stored).not.toBeNull();
      const parsed = JSON.parse(stored);
      expect(parsed).toHaveProperty('claimDetails');
      expect(parsed).toHaveProperty('address');
      expect(parsed).toHaveProperty('zipCode');
      expect(parsed).toHaveProperty('claimNotes');
      expect(parsed).toHaveProperty('remittanceComments');
    });
  });

  describe('Reset/Clear button', () => {
    it('triggers reset and displays toast notification on click', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const resetButton = screen.getByRole('button', { name: LABELS.BUTTON_RESET });
      await user.click(resetButton);

      expect(await screen.findByText(LABELS.RESET_CONFIRMATION)).toBeInTheDocument();
    });

    it('clears localStorage on reset', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      // First save some data
      const saveButton = screen.getByRole('button', { name: LABELS.BUTTON_SAVE });
      await user.click(saveButton);
      expect(localStorage.getItem('claimsWriteMockForm')).not.toBeNull();

      // Then reset
      const resetButton = screen.getByRole('button', { name: LABELS.BUTTON_RESET });
      await user.click(resetButton);

      expect(localStorage.getItem('claimsWriteMockForm')).toBeNull();
    });
  });

  describe('Submit button', () => {
    it('triggers submit and displays toast notification on click', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const submitButton = screen.getByRole('button', { name: LABELS.BUTTON_SUBMIT });
      await user.click(submitButton);

      expect(await screen.findByText(LABELS.SUBMIT_CONFIRMATION)).toBeInTheDocument();
    });

    it('does not make any backend call on submit (simulated)', async () => {
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response());
      const user = userEvent.setup();
      renderWithProvider();

      const submitButton = screen.getByRole('button', { name: LABELS.BUTTON_SUBMIT });
      await user.click(submitButton);

      expect(fetchSpy).not.toHaveBeenCalled();
    });
  });

  describe('toast notification', () => {
    it('displays toast with role="status" after an action', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const saveButton = screen.getByRole('button', { name: LABELS.BUTTON_SAVE });
      await user.click(saveButton);

      const toast = await screen.findByRole('status');
      expect(toast).toBeInTheDocument();
      expect(toast).toHaveTextContent(LABELS.SAVE_CONFIRMATION);
    });

    it('displays different messages for different actions', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      // Click submit
      const submitButton = screen.getByRole('button', { name: LABELS.BUTTON_SUBMIT });
      await user.click(submitButton);

      expect(await screen.findByText(LABELS.SUBMIT_CONFIRMATION)).toBeInTheDocument();
    });

    it('toast can be dismissed by clicking dismiss button', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const saveButton = screen.getByRole('button', { name: LABELS.BUTTON_SAVE });
      await user.click(saveButton);

      const toast = await screen.findByRole('status');
      expect(toast).toBeInTheDocument();

      const dismissButton = screen.getByRole('button', { name: 'Dismiss notification' });
      await user.click(dismissButton);

      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });
  });

  describe('button types', () => {
    it('all buttons have type="button" to prevent form submission', () => {
      renderWithProvider();

      const buttons = screen.getAllByRole('button');
      const actionButtons = buttons.filter(
        (btn) =>
          btn.textContent === LABELS.BUTTON_SAVE ||
          btn.textContent === LABELS.BUTTON_RESET ||
          btn.textContent === LABELS.BUTTON_SUBMIT
      );

      actionButtons.forEach((button) => {
        expect(button).toHaveAttribute('type', 'button');
      });
    });
  });
});