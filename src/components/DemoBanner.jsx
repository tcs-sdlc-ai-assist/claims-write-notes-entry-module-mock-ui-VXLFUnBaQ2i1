import { LABELS } from '../constants';

/**
 * DemoBanner displays a prominent warning banner at the top of the page
 * clearly labeling the application as a mock/demo UI.
 * Warns users that no validation or backend processing occurs.
 * @returns {JSX.Element}
 */
function DemoBanner() {
  return (
    <div
      role="banner"
      className="w-full rounded-md bg-amber-100 border border-amber-400 px-4 py-3 mb-6 flex items-center gap-3"
    >
      <svg
        className="h-6 w-6 flex-shrink-0 text-amber-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 9v2m0 4h.01M10.29 3.86l-8.6 14.86A1 1 0 002.56 20h18.88a1 1 0 00.87-1.28l-8.6-14.86a1 1 0 00-1.72 0z"
        />
      </svg>
      <div>
        <p className="text-sm font-semibold text-amber-800">
          Demo / Mock UI Only
        </p>
        <p className="text-xs text-amber-700">
          This is a simulated {LABELS.APP_TITLE} interface for demonstration purposes.
          No input validation, sanitization, or backend processing is performed.
          All characters, including emojis and non-ASCII input, are accepted without restriction.
        </p>
      </div>
    </div>
  );
}

export default DemoBanner;