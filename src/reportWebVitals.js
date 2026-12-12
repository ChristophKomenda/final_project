const reportWebVitals = async (onPerfEntry) => {
  if (typeof onPerfEntry !== 'function') return;

  const {
    onCLS,
    onINP,
    onFCP,
    onLCP,
    onTTFB,
  } = await import('web-vitals');

  [onCLS, onINP, onFCP, onLCP, onTTFB].forEach(
    metric => metric(onPerfEntry)
  );
};

export default reportWebVitals;
