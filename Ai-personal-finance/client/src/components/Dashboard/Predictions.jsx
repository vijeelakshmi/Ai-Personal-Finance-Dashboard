import React from 'react';
import { BarChart } from '../common/Chart';
import { formatCurrency } from '../../utils/formatters';

const Predictions = ({ upcomingBills, forecastData }) => {
  const barChartData = {
    labels: forecastData.map(f => f.month),
    datasets: [{
      label: 'Predicted Spending',
      data: forecastData.map(f => f.total),
      backgroundColor: '#5dbea3',
    }],
  };

  return (
    <div className="feature-card" style={{ background: 'white', borderRadius: '15px', padding: '25px', boxShadow: 'var(--shadow)', marginBottom: '30px' }}>
      <h2><i className="fas fa-crystal-ball"></i> Future Expense Predictions</h2>
      <p>Based on your spending patterns, AI forecasts these upcoming expenses:</p>
      <div className="predictions" style={{ marginTop: '20px' }}>
        {upcomingBills.map((bill, idx) => (
          <div key={idx} className="prediction-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid #eee' }}>
            <div className="prediction-category" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <i className="fas fa-calendar-alt" style={{ color: '#4a6fa5' }}></i>
              <div><h4>{bill.name}</h4><p>Due in {bill.days} days</p></div>
            </div>
            <div className="prediction-amount" style={{ fontWeight: 600 }}>{formatCurrency(bill.amount)}</div>
          </div>
        ))}
      </div>
      <div className="chart-container" style={{ height: '200px', marginTop: '30px' }}>
        <BarChart data={barChartData} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
    </div>
  );
};

export default Predictions;