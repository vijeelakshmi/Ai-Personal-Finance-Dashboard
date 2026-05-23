import React from 'react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import OverviewCards from '../components/Dashboard/OverviewsCards';
import SpendingTracker from '../components/Dashboard/SpendingTracker';
import Predictions from '../components/Dashboard/Predictions';
import Recommendations from '../components/Dashboard/Recommendations';
import InvestmentChart from '../components/Dashboard/InvestmentChart';
import PlaidLink from '../components/BankIntegration/PlaidLink';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useTransactions } from '../hooks/useTransactions';

const Dashboard = () => {
  const { summary, loading } = useTransactions();

  if (loading) return <LoadingSpinner />;

  // Mock some data for display; replace with real API data
  const monthlyData = summary.monthlyTotals?.map(item => ({ month: item.month, total: item.total })) || [];
  const categoryData = summary.categoryBreakdown || {};
  const upcomingBills = [
    { name: 'Car Insurance', days: 12, amount: 245.5 },
    { name: 'Electric Bill', days: 18, amount: 89.75 },
  ];
  const forecastData = [
    { month: 'Aug', total: 3150 },
    { month: 'Sep', total: 3300 },
    { month: 'Oct', total: 3450 },
  ];

  return (
    <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '20px' }}>
      <Header />
      <OverviewCards balance={12520.4} monthlySpending={3245.6} investmentGrowth={8.7} savingsProgress={68} />
      <div className="main-content" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <div className="left-column">
          <SpendingTracker monthlyData={monthlyData} categoryData={categoryData} />
          <Predictions upcomingBills={upcomingBills} forecastData={forecastData} />
        </div>
        <div className="right-column">
          <Recommendations />
          <InvestmentChart allocation={{ domestic: 45, international: 30, bonds: 15, realEstate: 10 }} />
          <PlaidLink />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;