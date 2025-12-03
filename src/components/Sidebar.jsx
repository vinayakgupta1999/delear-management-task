import React from 'react';
import '../styles/Sidebar.css';

export const Sidebar = ({ activeMenu, isMobileOpen, setIsMobileOpen, onMenuClick }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/dashboard' },
    { id: 'analytics', label: 'Analytics', icon: '📈', path: '/analytics' },
    { id: 'dealers', label: 'Dealers', icon: '🏢', path: '/dealers' },
    { id: 'form', label: 'Add Dealer', icon: '➕', path: '/add-dealer' },
    { id: 'settings', label: 'Settings', icon: '⚙️', path: '/settings' },
  ];

  return (
    <>
      <div 
        className={`sidebar-overlay ${isMobileOpen ? 'active' : ''}`}
        onClick={() => setIsMobileOpen(false)}
      />
      <aside className={`sidebar ${isMobileOpen ? 'mobile-show' : 'mobile-hidden'}`}>
        <div className="sidebar-header">
          <h1 className="sidebar-title">Dealer Hub</h1>
        </div>
        <nav className="sidebar-menu">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`menu-item ${activeMenu === item.id ? 'active' : ''}`}
              onClick={() => onMenuClick(item.id, item.path)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};
