import React from 'react';
import { formatCurrency } from '../../utils/formatters';

const OverviewCards = ({ balance, monthlySpending, investmentGrowth, savingsProgress }) => (
  <div className="dashboard-overview" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '25px', marginBottom: '40px' }}>
    <div className="overview-card" style={{ background: 'white', borderRadius: '15px', padding: '25px', boxShadow: 'var(--shadow)' }}>
      <h3>Current Balance</h3>
      <div className="value" style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--secondary)' }}>{formatCurrency(balance)}</div>
      <div className="trend up" style={{ color: 'var(--success)' }}><i className="fas fa-arrow-up"></i><span>2.5% from last month</span></div>
    </div>
    <div className="overview-card">
      <h3>Monthly Spending</h3>
      <div className="value">{formatCurrency(monthlySpending)}</div>
      <div className="trend down" style={{ color: 'var(--danger)' }}><i className="fas fa-arrow-down"></i><span>5.2% from last month</span></div>
    </div>
    <div className="overview-card">
      <h3>Investment Growth</h3>
      <div className="value">{investmentGrowth}%</div>
      <div className="trend up"><i className="fas fa-arrow-up"></i><span>+$1,245 this month</span></div>
    </div>
    <div className="overview-card">
      <h3>Savings Goal Progress</h3>
      <div className="value">{savingsProgress}%</div>
      <div className="trend up"><i className="fas fa-chart-line"></i><span>On track for target</span></div>
    </div>
  </div>
);

export default OverviewCards;