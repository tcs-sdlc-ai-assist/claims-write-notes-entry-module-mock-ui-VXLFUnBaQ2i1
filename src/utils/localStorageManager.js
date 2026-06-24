import { STORAGE_KEY } from '../constants';

/**
 * Saves form data to localStorage.
 * @param {object} data - The form data object to persist.
 * @returns {{ success: boolean }} Result of the save operation.
 */
export function saveFormData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return { success: true };
  } catch (e) {
    console.error('Failed to save form data to localStorage:', e);
    return { success: false };
  }
}

/**
 * Loads form data from localStorage.
 * @returns {object|null} The parsed form data object, or null if not found or on error.
 */
export function loadFormData() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.error('Failed to load form data from localStorage:', e);
    return null;
  }
}

/**
 * Clears form data from localStorage.
 */
export function clearFormData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear form data from localStorage:', e);
  }
}