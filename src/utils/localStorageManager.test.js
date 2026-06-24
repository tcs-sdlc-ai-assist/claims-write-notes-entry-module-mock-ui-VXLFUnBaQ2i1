import { describe, it, expect, beforeEach, vi } from 'vitest';
import { saveFormData, loadFormData, clearFormData } from './localStorageManager';
import { STORAGE_KEY } from '../constants';

describe('localStorageManager', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  describe('saveFormData', () => {
    it('saves form data to localStorage and returns success', () => {
      const data = {
        claimDetails: {
          claimId: '123',
          patientName: 'John Doe',
          dateOfService: '2024-01-01',
          providerName: 'Dr. Smith',
        },
        address: '123 Main St\nApt 4B',
        zipCode: '12345',
        claimNotes: 'Some notes',
        remittanceComments: 'Some comments',
      };

      const result = saveFormData(data);

      expect(result).toEqual({ success: true });
      expect(localStorage.getItem(STORAGE_KEY)).toBe(JSON.stringify(data));
    });

    it('preserves emojis and non-ASCII characters through save', () => {
      const data = {
        claimDetails: {
          claimId: '🔢123',
          patientName: 'José García 🏥',
          dateOfService: '2024-01-01',
          providerName: 'Dr. Müller',
        },
        address: '123 Straße\nApt 4B 🏠',
        zipCode: '💯',
        claimNotes: 'Patient eligible 😊 —�',
        remittanceComments: 'No issues 🚀 café résumé naïve',
      };

      const result = saveFormData(data);

      expect(result).toEqual({ success: true });
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      expect(stored.claimDetails.claimId).toBe('🔢123');
      expect(stored.claimDetails.patientName).toBe('José García 🏥');
      expect(stored.claimDetails.providerName).toBe('Dr. Müller');
      expect(stored.address).toBe('123 Straße\nApt 4B 🏠');
      expect(stored.zipCode).toBe('💯');
      expect(stored.claimNotes).toBe('Patient eligible 😊 — 於');
      expect(stored.remittanceComments).toBe('No issues 🚀 café résumé naïve');
    });

    it('returns failure when localStorage.setItem throws', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('QuotaExceededError');
      });

      const data = { claimDetails: { claimId: '1' }, address: '', zipCode: '', claimNotes: '', remittanceComments: '' };
      const result = saveFormData(data);

      expect(result).toEqual({ success: false });
      expect(consoleSpy).toHaveBeenCalled();
    });
  });

  describe('loadFormData', () => {
    it('returns parsed form data from localStorage', () => {
      const data = {
        claimDetails: {
          claimId: '456',
          patientName: 'Jane Doe',
          dateOfService: '2024-06-15',
          providerName: 'Dr. Jones',
        },
        address: '456 Oak Ave',
        zipCode: '67890',
        claimNotes: 'Follow up needed',
        remittanceComments: 'Approved',
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

      const result = loadFormData();

      expect(result).toEqual(data);
    });

    it('returns null when no data exists in localStorage', () => {
      const result = loadFormData();

      expect(result).toBeNull();
    });

    it('preserves emojis and non-ASCII characters through save/load cycle', () => {
      const data = {
        claimDetails: {
          claimId: '🆔789',
          patientName: '田中太郎',
          dateOfService: '2024-03-15',
          providerName: 'Доктор Иванов',
        },
        address: '東京都渋谷区 🗼\n2-1-1',
        zipCode: '〒150-0002',
        claimNotes: 'مريض 🩺 Ελληνικά',
        remittanceComments: '✅ Ñoño — ™ © ® £ € ¥',
      };

      saveFormData(data);
      const loaded = loadFormData();

      expect(loaded).toEqual(data);
      expect(loaded.claimDetails.patientName).toBe('田中太郎');
      expect(loaded.claimDetails.providerName).toBe('Доктор Иванов');
      expect(loaded.address).toBe('東京都渋谷区 🗼\n2-1-1');
      expect(loaded.zipCode).toBe('〒150-0002');
      expect(loaded.claimNotes).toBe('مريض 🩺 Ελληνικά');
      expect(loaded.remittanceComments).toBe('✅ Ñoño — ™ © ® £ € ¥');
    });

    it('returns null when localStorage contains invalid JSON', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      localStorage.setItem(STORAGE_KEY, '{invalid json}');

      const result = loadFormData();

      expect(result).toBeNull();
      expect(consoleSpy).toHaveBeenCalled();
    });

    it('returns null when localStorage.getItem throws', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('SecurityError');
      });

      const result = loadFormData();

      expect(result).toBeNull();
      expect(consoleSpy).toHaveBeenCalled();
    });
  });

  describe('clearFormData', () => {
    it('removes form data from localStorage', () => {
      const data = {
        claimDetails: { claimId: '999', patientName: '', dateOfService: '', providerName: '' },
        address: '',
        zipCode: '',
        claimNotes: '',
        remittanceComments: '',
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      expect(localStorage.getItem(STORAGE_KEY)).not.toBeNull();

      clearFormData();

      expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
    });

    it('does not throw when no data exists in localStorage', () => {
      expect(() => clearFormData()).not.toThrow();
    });

    it('handles localStorage.removeItem throwing gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
        throw new Error('SecurityError');
      });

      expect(() => clearFormData()).not.toThrow();
      expect(consoleSpy).toHaveBeenCalled();
    });
  });

  describe('full round-trip with special characters', () => {
    it('preserves multi-line text with mixed Unicode through save/load/clear cycle', () => {
      const data = {
        claimDetails: {
          claimId: 'CLM-2024-🏥-001',
          patientName: 'Ñoño García-López',
          dateOfService: '01/15/2024',
          providerName: 'Dr. François Müller-Østergaard',
        },
        address: '123 Main St, Apt #4B\n"Suite" 200\nSão Paulo, SP 01310-100\n🇧🇷 Brazil',
        zipCode: '01310-100 🏠',
        claimNotes: 'Line 1: Patient presented with symptoms 🤒\nLine 2: Prescribed medication 💊\nLine 3: Follow-up in 2 weeks ✅\n\nSpecial chars: <>&"\'\\/ àáâãäå èéêë ìíîï',
        remittanceComments: 'Payment processed ✓\nAmount: $1,234.56\nCurrency: ¥€£\nStatus: 已批准 (approved) ✅',
      };

      saveFormData(data);
      const loaded = loadFormData();

      expect(loaded).toEqual(data);

      clearFormData();

      const afterClear = loadFormData();
      expect(afterClear).toBeNull();
    });
  });
});