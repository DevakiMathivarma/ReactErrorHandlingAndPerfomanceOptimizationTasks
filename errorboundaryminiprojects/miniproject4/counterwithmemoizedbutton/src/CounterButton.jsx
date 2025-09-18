import React from 'react';

/**
 * CounterButton:
 * - memoized with React.memo so it only re-renders when its props change
 * - receives:
 *    - onClick (function)
 *    - label (string)
 *    - ariaLabel (string)
 *
 * NOTE: Keep props shallow-serializable (primitives or stable callbacks) so memoization works well.
 */
function CounterButtonComponent({ onClick, label = 'Click', ariaLabel }) {
  // This console.log is intentional for demonstration — remove in production.
  console.log('CounterButton re-render:', label);

  return (
    <button
      className="btn primary"
      onClick={onClick}
      aria-label={ariaLabel}
      type="button"
    >
      {label}
    </button>
  );
}

// Custom compare: optionally, we can provide a custom comparator.
// For now shallow compare of props is fine — React.memo does shallow compare by default.
// Example of custom comparator (uncomment to use):
// function areEqual(prev, next) {
//   return prev.label === next.label && prev.onClick === next.onClick && prev.ariaLabel === next.ariaLabel;
// }
// export default React.memo(CounterButtonComponent, areEqual);

export default React.memo(CounterButtonComponent);
