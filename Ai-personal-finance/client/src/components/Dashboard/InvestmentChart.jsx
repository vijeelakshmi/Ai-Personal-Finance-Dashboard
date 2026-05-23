import React from 'react';
import { DoughnutChart } from '../common/Chart';

const InvestmentChart = ({ allocation }) => {
  const data = {
    labels: ['Domestic Stocks', 'International Stocks', 'Bonds', 'Real Estate'],
    datasets: [{
      data: [allocation.domestic, allocation.international, allocation.bonds, allocation.realEstate],
      backgroundColor: ['#4a6fa5', '#5dbea3', '#f39c12', '#e74c3c'],
      borderWidth: 0,
    }],
  };

  return (
    <div className="feature-card" style={{ background: 'white', borderRadius: '15px', padding: '25px', boxShadow: 'var(--shadow)' }}>
      <h2><i className="fas fa-chart-line"></i> Investment Strategies</h2>
      <p>Your risk tolerance: <strong>Moderate</strong></p>
      <div className="chart-container" style={{ height: '200px', margin: '20px 0' }}>
        <DoughnutChart data={data} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />
      </div>
      <button className="btn btn-primary" style={{ width: '100%', marginTop: '20px', backgroundColor: 'var(--primary)', color: 'white', padding: '12px', borderRadius: '8px', border: 'none', fontWeight: 600 }}>
        <i className="fas fa-robot"></i> Optimize My Portfolio
      </button>
    </div>
  );
};

export default InvestmentChart;