const reportWebVitals = async (onPerfEntry) => {
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    const { getCLS, getFID, getFCP, getLCP, getTTFB } = await import('web-vitals');
    
    // Use Promise.all for parallel execution
    await Promise.all([
      getCLS(onPerfEntry),
      getFID(onPerfEntry),
      getFCP(onPerfEntry),
      getLCP(onPerfEntry),
      getTTFB(onPerfEntry)
    ]);
  }
};

export default reportWebVitals;
