import React, { useState, useEffect } from 'react';
import '../styles/Settings.css';

export const Settings = () => {
  const [userInfo, setUserInfo] = useState({
    name: localStorage.getItem('userName') || 'Vinayak Gupta',
    email: localStorage.getItem('userEmail') || 'demo@example.com',
    company: localStorage.getItem('userCompany') || 'Tech Solutions India',
    phone: localStorage.getItem('userPhone') || '+91-9876543210',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: JSON.parse(localStorage.getItem('emailNotifications') || 'true'),
    smsNotifications: JSON.parse(localStorage.getItem('smsNotifications') || 'false'),
    dealerUpdates: JSON.parse(localStorage.getItem('dealerUpdates') || 'true'),
    weeklyReport: JSON.parse(localStorage.getItem('weeklyReport') || 'true'),
  });

  const [themeSettings, setThemeSettings] = useState({
    theme: localStorage.getItem('theme') || 'light',
    fontSize: localStorage.getItem('fontSize') || 'medium',
  });

  const [saveMessage, setSaveMessage] = useState('');

  // Initialize demo data on first load
  useEffect(() => {
    if (!localStorage.getItem('userName')) {
      localStorage.setItem('userName', 'Vinayak Gupta');
      localStorage.setItem('userPhone', '+91-9876543210');
    }
    if (!localStorage.getItem('userCompany')) {
      localStorage.setItem('userCompany', 'Tech Solutions India');
    }
    
    // Apply theme on load
    applyTheme(themeSettings.theme, themeSettings.fontSize);
  }, []);

  const applyTheme = (theme, fontSize) => {
    // Apply font size
    const root = document.documentElement;
    let fontScale = 1;
    
    switch (fontSize) {
      case 'small':
        fontScale = 0.9;
        break;
      case 'medium':
        fontScale = 1;
        break;
      case 'large':
        fontScale = 1.1;
        break;
      default:
        fontScale = 1;
    }
    
    root.style.setProperty('--font-scale', fontScale);
    
    // Apply theme
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else if (theme === 'light') {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
      } else {
        document.body.classList.add('light-theme');
        document.body.classList.remove('dark-theme');
      }
    }
  };

  const handleUserInfoChange = (e) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotificationSettings(prev => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleThemeChange = (e) => {
    const { name, value } = e.target;
    setThemeSettings(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveUserInfo = () => {
    localStorage.setItem('userName', userInfo.name);
    localStorage.setItem('userPhone', userInfo.phone);
    setSaveMessage('✅ User information saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSaveNotifications = () => {
    localStorage.setItem('emailNotifications', JSON.stringify(notificationSettings.emailNotifications));
    localStorage.setItem('smsNotifications', JSON.stringify(notificationSettings.smsNotifications));
    localStorage.setItem('dealerUpdates', JSON.stringify(notificationSettings.dealerUpdates));
    localStorage.setItem('weeklyReport', JSON.stringify(notificationSettings.weeklyReport));
    setSaveMessage('✅ Notification settings saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSaveTheme = () => {
    localStorage.setItem('theme', themeSettings.theme);
    localStorage.setItem('fontSize', themeSettings.fontSize);
    applyTheme(themeSettings.theme, themeSettings.fontSize);
    setSaveMessage('✅ Theme settings saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h2>⚙️ Settings</h2>
        <p>Manage your account and preferences</p>
      </div>

      {saveMessage && <div className="save-message">{saveMessage}</div>}

      {/* User Information Section */}
      <div className="settings-section">
        <div className="section-header">
          <h3>👤 Personal Information</h3>
        </div>
        <div className="settings-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={userInfo.name}
              onChange={handleUserInfoChange}
              className="form-input"
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={userInfo.email}
              disabled
              className="form-input disabled"
              placeholder="Your email (cannot be changed)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input
              type="text"
              id="company"
              name="company"
              value={userInfo.company}
              disabled
              className="form-input disabled"
              placeholder="Your company name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={userInfo.phone}
              onChange={handleUserInfoChange}
              className="form-input"
              placeholder="Enter your phone number"
            />
          </div>

          <button className="save-btn" onClick={handleSaveUserInfo}>Save Personal Info</button>
        </div>
      </div>

      {/* Notification Settings Section */}
      <div className="settings-section">
        <div className="section-header">
          <h3>🔔 Notifications</h3>
        </div>
        <div className="settings-form">
          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="emailNotifications"
                checked={notificationSettings.emailNotifications}
                onChange={handleNotificationChange}
              />
              <span className="checkbox-text">Email Notifications</span>
            </label>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="smsNotifications"
                checked={notificationSettings.smsNotifications}
                onChange={handleNotificationChange}
              />
              <span className="checkbox-text">SMS Notifications</span>
            </label>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="dealerUpdates"
                checked={notificationSettings.dealerUpdates}
                onChange={handleNotificationChange}
              />
              <span className="checkbox-text">Dealer Updates</span>
            </label>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="weeklyReport"
                checked={notificationSettings.weeklyReport}
                onChange={handleNotificationChange}
              />
              <span className="checkbox-text">Weekly Report</span>
            </label>
          </div>

          <button className="save-btn" onClick={handleSaveNotifications}>Save Notifications</button>
        </div>
      </div>

      {/* Theme Settings Section */}
      <div className="settings-section">
        <div className="section-header">
          <h3>🎨 Appearance</h3>
        </div>
        <div className="settings-form">
          <div className="form-group">
            <label htmlFor="theme">Theme</label>
            <select
              id="theme"
              name="theme"
              value={themeSettings.theme}
              onChange={handleThemeChange}
              className="form-select"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto (System)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="fontSize">Font Size</label>
            <select
              id="fontSize"
              name="fontSize"
              value={themeSettings.fontSize}
              onChange={handleThemeChange}
              className="form-select"
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>

          <button className="save-btn" onClick={handleSaveTheme}>Save Appearance Settings</button>
        </div>
      </div>

      {/* About Section */}
      <div className="settings-section about-section">
        <div className="section-header">
          <h3>ℹ️ About</h3>
        </div>
        <div className="about-content">
          <p><strong>Dealer Management Dashboard</strong></p>
          <p>Version: 1.0.0</p>
          <p>Built with React & Vite</p>
          <p className="about-description">A comprehensive platform for managing dealer information, analytics, and reporting.</p>
        </div>
      </div>
    </div>
  );
};
