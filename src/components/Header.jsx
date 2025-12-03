import React, { useState } from 'react';
import '../styles/Header.css';

export const Header = ({ onMenuToggle, userEmail, onLogout }) => {
  const [showLogout, setShowLogout] = useState(false);
  
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const getUserInitial = () => {
    return userEmail ? userEmail.charAt(0).toUpperCase() : 'A';
  };

  return (
    <header className="header">
      <div className="header-content">
        <button className="menu-toggle" onClick={onMenuToggle} title="Toggle Menu">
          ☰
        </button>
        <div className="header-title">
          <h2>Dealer Management Dashboard</h2>
          <p className="header-date">{currentDate}</p>
        </div>
        <div className="header-actions">
          <div className="user-info">
            <span className="user-name">{userEmail}</span>
            <div 
              className="user-avatar"
              onClick={() => setShowLogout(!showLogout)}
              title="Click to logout"
            >
              {getUserInitial()}
            </div>
            {showLogout && (
              <button 
                className="logout-btn"
                onClick={() => {
                  onLogout();
                  setShowLogout(false);
                }}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
