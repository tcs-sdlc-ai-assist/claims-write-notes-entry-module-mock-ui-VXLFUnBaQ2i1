# Changelog

All notable changes to the **CLMSWR Notes Entry** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-12-01

### Added

- **Mock UI for Claims Enquiry / Remittance Advice** — Full-page form layout built with Vite + React + Tailwind CSS for demonstration purposes.
- **Claim Details Section** — Input fields for Claim ID, Patient Name, Date of Service, and Provider Name.
- **Address Section** — Multi-line textarea for address entry and a text input for ZIP Code.
- **Claim Notes Section** — Large textarea for free-text claim notes.
- **Remittance Comments Section** — Large textarea for free-text remittance comments.
- **Unrestricted Input Fields** — All form fields accept any characters without validation or sanitization, including emojis, CJK, Cyrillic, Arabic, currency symbols, and other non-ASCII input.
- **localStorage Persistence** — Form data is saved to and loaded from `localStorage` using a dedicated `localStorageManager` utility module.
- **Save Button** — Persists current form data to `localStorage` with toast confirmation.
- **Reset / Clear Button** — Clears all form fields and removes saved data from `localStorage` with toast confirmation.
- **Submit Button** — Simulates form submission with toast confirmation; no backend call is made.
- **Toast Notification Component** — Auto-dismissing notification with manual dismiss support, displayed after Save, Reset, and Submit actions.
- **Demo Banner** — Prominent warning banner indicating the application is a mock/demo UI with no validation or backend processing.
- **Accessibility Support** — Semantic HTML with `<fieldset>`, `<legend>`, `<label>`, `aria-label`, `aria-live="polite"`, and `role` attributes for screen reader compatibility.
- **Context Provider** — `ClaimsWriteMockFormProvider` manages form state and action handlers via React Context.
- **Custom Hook** — `useClaimsForm` hook for consuming form context throughout the component tree.
- **Shared Constants** — Centralized labels, default form data shape, and localStorage key in `constants.js`.
- **Unit and Integration Tests** — Comprehensive test suite using Vitest and React Testing Library covering component rendering, user interactions, unrestricted input acceptance, localStorage round-trips, and error handling.
- **Vercel Deployment Configuration** — `vercel.json` with SPA rewrite rules for single-page application routing.
- **Tailwind CSS Integration** — Utility-first styling with responsive design support via PostCSS and Autoprefixer.