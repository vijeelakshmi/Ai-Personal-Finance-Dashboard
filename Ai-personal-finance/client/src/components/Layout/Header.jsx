import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 0',
      marginBottom: '30px',
      borderBottom: '1px solid #eaeaea',
      flexWrap: 'wrap',
      gap: '15px',
    }}>
      {/* Logo */}
      <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <i className="fas fa-robot" style={{ fontSize: '2.5rem', color: '#4a6fa5' }}></i>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#166088' }}>AI Personal Finance Advisor</h1>
      </div>

      {/* User info + Logout Button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div className="avatar" style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            backgroundColor: '#4a6fa5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 600,
            fontSize: '1.2rem',
          }}>
            {initials}
          </div>
          <div>
            <h3>{user?.name || 'John Doe'}</h3>
            <p>Premium Member</p>
          </div>
        </div>

        {/* Logout Button - clearly visible */}
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: '#e74c3c',
            color: 'white',
            border: 'none',
            padding: '10px 18px',
            borderRadius: '8px',
            fontSize: '0.9rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c0392b'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#e74c3c'}
        >
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </div>
    </header>
  );
};

export default Header;