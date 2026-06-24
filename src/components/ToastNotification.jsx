import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

/**
 * ToastNotification displays a brief success/info message that auto-dismisses after a timeout.
 * @param {{ message: string, visible: boolean, duration: number, onDismiss: Function }} props
 * @returns {JSX.Element|null}
 */
function ToastNotification({ message, visible, duration = 3000, onDismiss }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible && message) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        if (onDismiss) {
          onDismiss();
        }
      }, duration);
      return () => clearTimeout(timer);
    } else {
      setShow(false);
    }
  }, [visible, message, duration, onDismiss]);

  if (!show || !message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-medium text-white shadow-lg transition-opacity duration-300"
    >
      <svg
        className="h-5 w-5 flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 13l4 4L19 7"
        />
      </svg>
      <span>{message}</span>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => {
          setShow(false);
          if (onDismiss) {
            onDismiss();
          }
        }}
        className="ml-2 rounded p-1 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-white"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}

ToastNotification.propTypes = {
  message: PropTypes.string,
  visible: PropTypes.bool,
  duration: PropTypes.number,
  onDismiss: PropTypes.func,
};

ToastNotification.defaultProps = {
  message: '',
  visible: false,
  duration: 3000,
  onDismiss: undefined,
};

export default ToastNotification;