import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';

const Settings = () => {
  const [monthlyIncome, setMonthlyIncome] = useState(0);
  const [riskTolerance, setRiskTolerance] = useState('moderate');

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await api.get('/auth/me');
      setMonthlyIncome(data.monthlyIncome);
      setRiskTolerance(data.riskTolerance);
    };
    fetchUser();
  }, []);

  const handleSave = async () => {
    await api.put('/auth/me', { monthlyIncome, riskTolerance });
    alert('Settings saved!');
  };

  return (
    <div className="container">
      <Header />
      <div className="feature-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2>Settings</h2>
        <label>Monthly Income ($)</label>
        <input type="number" value={monthlyIncome} onChange={(e) => setMonthlyIncome(Number(e.target.value))} style={{ width: '100%', padding: '12px', margin: '10px 0' }} />
        <label>Risk Tolerance</label>
        <select value={riskTolerance} onChange={(e) => setRiskTolerance(e.target.value)} style={{ width: '100%', padding: '12px', margin: '10px 0' }}>
          <option value="conservative">Conservative</option>
          <option value="moderate">Moderate</option>
          <option value="aggressive">Aggressive</option>
        </select>
        <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
      </div>
      <Footer />
    </div>
  );
};

export default Settings;