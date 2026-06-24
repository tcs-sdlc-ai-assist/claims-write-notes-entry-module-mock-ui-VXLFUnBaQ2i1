# CLMSWR Notes Entry

A mock **Claims Enquiry / Remittance Advice** notes entry form built with **Vite + React + Tailwind CSS**. This application is a demonstration UI for entering and managing claim details, addresses, notes, and remittance comments. No backend processing, input validation, or sanitization is performed — all input (including emojis and non-ASCII characters) is accepted without restriction.

## Tech Stack

- **Vite** — Fast build tool and dev server
- **React 18** — Component-based UI library
- **Tailwind CSS 3** — Utility-first CSS framework
- **PropTypes** — Runtime prop type checking
- **Vitest** — Unit testing framework
- **React Testing Library** — Component testing utilities

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (included with Node.js)

### Installation

```bash
npm install
```

### Development

Start the local development server on port 3000:

```bash
npm run dev
```

The app will open automatically at [http://localhost:3000](http://localhost:3000).

### Build

Create a production build in the `dist/` directory:

```bash
npm run build
```

### Preview

Preview the production build locally:

```bash
npm run preview
```

### Testing

Run all tests:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

### Linting

```bash
npm run lint
```

## Folder Structure

```
clmswr-notes-entry/
├── index.html                          # HTML entry point
├── package.json                        # Dependencies and scripts
├── vite.config.js                      # Vite configuration
├── vitest.config.js                    # Vitest configuration
├── tailwind.config.js                  # Tailwind CSS configuration
├── postcss.config.js                   # PostCSS configuration
├── vercel.json                         # Vercel deployment config
├── .env.example                        # Example environment variables
├── src/
│   ├── main.jsx                        # Application entry point
│   ├── App.jsx                         # Root component with provider
│   ├── index.css                       # Tailwind CSS imports
│   ├── setupTests.js                   # Test setup (jest-dom)
│   ├── constants.js                    # Shared constants and labels
│   ├── components/
│   │   ├── ActionButtons.jsx           # Save, Reset, Submit buttons
│   │   ├── ActionButtons.test.jsx      # ActionButtons tests
│   │   ├── AddressSection.jsx          # Address and ZIP Code fields
│   │   ├── ClaimDetailsSection.jsx     # Claim ID, Patient, Date, Provider fields
│   │   ├── ClaimNotesSection.jsx       # Claim Notes textarea
│   │   ├── DemoBanner.jsx             # Demo/mock UI warning banner
│   │   ├── RemittanceCommentsSection.jsx # Remittance Comments textarea
│   │   └── ToastNotification.jsx       # Auto-dismissing toast component
│   ├── context/
│   │   └── ClaimsWriteMockFormProvider.jsx # Form state context provider
│   ├── hooks/
│   │   └── useClaimsForm.js            # Custom hook for form context
│   ├── pages/
│   │   ├── ClaimsWriteMockForm.jsx     # Main form page layout
│   │   └── ClaimsWriteMockForm.test.jsx # Form page integration tests
│   └── utils/
│       ├── localStorageManager.js      # localStorage persistence utilities
│       └── localStorageManager.test.js # localStorage utility tests
```

## Usage

1. **Fill in form fields** — Enter claim details, address, notes, and remittance comments. All fields accept any characters including emojis, CJK, Cyrillic, Arabic, and special symbols.
2. **Save** — Click the **Save** button to persist form data to `localStorage`. A toast notification confirms the save.
3. **Reset / Clear** — Click the **Reset / Clear** button to clear all fields and remove saved data from `localStorage`.
4. **Submit** — Click the **Submit** button to simulate a form submission. No actual backend call is made; a confirmation toast is displayed.

Form data is automatically loaded from `localStorage` on page load if previously saved.

## Environment Variables

Environment variables are optional and accessed via `import.meta.env.VITE_*`.

| Variable         | Description              | Default              |
| ---------------- | ------------------------ | -------------------- |
| `VITE_APP_TITLE` | Custom application title | CLMSWR Notes Entry   |

Copy `.env.example` to `.env` to configure:

```bash
cp .env.example .env
```

## Deployment

### Vercel

The project includes a `vercel.json` configuration with SPA rewrites. Deploy directly from your repository:

1. Connect your repository to [Vercel](https://vercel.com/)
2. Vercel will auto-detect the Vite framework
3. Build command: `npm run build`
4. Output directory: `dist`

### Other Platforms

For any static hosting platform:

1. Run `npm run build`
2. Deploy the contents of the `dist/` directory
3. Configure SPA fallback to serve `index.html` for all routes

## License

Private