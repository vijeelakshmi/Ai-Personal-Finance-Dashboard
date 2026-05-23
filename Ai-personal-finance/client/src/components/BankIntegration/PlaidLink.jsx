import React, { useState } from 'react';
import { usePlaidLink } from 'react-plaid-link';
import api from '../../services/api';

const PlaidLink = () => {
  const [linkToken, setLinkToken] = useState(null);

  const generateToken = async () => {
    const response = await api.post('/plaid/create_link_token');
    setLinkToken(response.data.link_token);
  };

  const onSuccess = async (public_token, metadata) => {
    await api.post('/plaid/exchange_token', { public_token });
    alert('Bank account linked successfully!');
    // Optionally sync transactions
    await api.get('/plaid/sync_transactions');
  };

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess,
  });

  return (
    <div className="feature-card" style={{ background: 'white', borderRadius: '15px', padding: '25px', boxShadow: 'var(--shadow)' }}>
      <h2><i className="fas fa-university"></i> Bank Integration</h2>
      <button
        onClick={() => {
          if (!linkToken) generateToken();
          else open();
        }}
        disabled={!ready}
        className="btn btn-primary"
        style={{ width: '100%', marginTop: '20px' }}
      >
        <i className="fas fa-plus"></i> Connect a Bank Account
      </button>
    </div>
  );
};

export default PlaidLink;