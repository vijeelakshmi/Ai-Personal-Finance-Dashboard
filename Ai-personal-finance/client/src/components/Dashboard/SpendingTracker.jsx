import React, { useState } from 'react';
import { LineChart } from '../common/Chart';
import { formatCurrency } from '../../utils/formatters';

const SpendingTracker = ({ monthlyData = [], categoryData = {} }) => {
  const [activeTab, setActiveTab] = useState('chart');

  // Provide default data if monthlyData is empty
  const safeMonthlyData = monthlyData.length > 0 
    ? monthlyData 
    : [
        { month: 'Jan', total: 3800 },
        { month: 'Feb', total: 4200 },
        { month: 'Mar', total: 3650 },
        { month: 'Apr', total: 3950 },
        { month: 'May', total: 3245 },
        { month: 'Jun', total: 3100 },
      ];

  const lineChartData = {
    labels: safeMonthlyData.map(item => item.month),
    datasets: [{
      label: 'Monthly Spending',
      data: safeMonthlyData.map(item => item.total),
      borderColor: '#4a6fa5',
      backgroundColor: 'rgba(74, 111, 165, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.3,
    }],
  };

  return (
    <div className="feature-card">
      <h2><i className="fas fa-chart-pie"></i> Spending Habits Tracker</h2>
      <div className="tabs">
        <div className={`tab ${activeTab === 'chart' ? 'active' : ''}`} onClick={() => setActiveTab('chart')}>Chart</div>
        <div className={`tab ${activeTab === 'categories' ? 'active' : ''}`} onClick={() => setActiveTab('categories')}>Categories</div>
        <div className={`tab ${activeTab === 'trends' ? 'active' : ''}`} onClick={() => setActiveTab('trends')}>Trends</div>
      </div>

      {activeTab === 'chart' && (
        <div className="chart-container" style={{ height: '300px', position: 'relative' }}>
          <LineChart data={lineChartData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
      )}

      {activeTab === 'categories' && (
        <div className="categories">
          {Object.keys(categoryData).length === 0 && <p>No category data yet.</p>}
          {Object.entries(categoryData).map(([cat, amount]) => (
            <div key={cat} className="category-item">
              <div className="category-info">
                <div className="category-icon" style={{ backgroundColor: '#4a6fa5' }}>
                  <i className={`fas fa-${cat === 'Housing' ? 'home' : cat === 'Food & Dining' ? 'utensils' : cat === 'Transportation' ? 'car' : 'shopping-bag'}`}></i>
                </div>
                <div><h4>{cat}</h4></div>
              </div>
              <div className="category-amount">{formatCurrency(amount)}</div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'trends' && (
        <div>
          <p>Your spending is <strong>5.2% lower</strong> than last month. Great job!</p>
          <button className="btn btn-primary" style={{ marginTop: '20px' }}>
            <i className="fas fa-download"></i> Export Report
          </button>
        </div>
      )}
    </div>
  );
};

export default SpendingTracker;