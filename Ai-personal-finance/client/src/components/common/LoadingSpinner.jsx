import React from 'react';

const LoadingSpinner = () => (
  <div style={{ textAlign: 'center', padding: '2rem' }}>
    <i className="fas fa-spinner fa-spin fa-3x" style={{ color: 'var(--primary)' }}></i>
    <p>Loading your financial data...</p>
  </div>
);

export default LoadingSpinner;