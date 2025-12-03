import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDealerContext } from '../contexts/DealerContext';
import '../styles/Dashboard.css';

export const Dashboard = () => {
  const navigate = useNavigate();
  const { dealers } = useDealerContext();

  const stats = {
    total: dealers.length,
    active: dealers.filter(d => d.status === 'Active').length,
    inactive: dealers.filter(d => d.status === 'Inactive').length,
    pending: dealers.filter(d => d.status === 'Pending').length,
  };

  const handleExportReport = () => {
    // Create CSV data
    const headers = ['ID', 'Name', 'Location', 'Contact', 'Phone', 'Email', 'Status'];
    const csvContent = [
      headers.join(','),
      ...dealers.map(dealer => 
        `${dealer.id},"${dealer.name}","${dealer.location}","${dealer.contact}","${dealer.phone}","${dealer.email}","${dealer.status}"`
      )
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `dealers-report-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon total">📊</div>
          <div className="stat-content">
            <h3>Total Dealers</h3>
            <p className="stat-number">{stats.total}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon active">✓</div>
          <div className="stat-content">
            <h3>Active</h3>
            <p className="stat-number">{stats.active}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon inactive">✕</div>
          <div className="stat-content">
            <h3>Inactive</h3>
            <p className="stat-number">{stats.inactive}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pending">⏳</div>
          <div className="stat-content">
            <h3>Pending</h3>
            <p className="stat-number">{stats.pending}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-details">
        <div className="detail-section">
          <h3>Quick Actions</h3>
          <div className="action-buttons">
            <button className="quick-action-btn" onClick={() => navigate('/add-dealer')}>+ Add New Dealer</button>
            <button className="quick-action-btn" onClick={handleExportReport}>📥 Export Report</button>
            <button className="quick-action-btn" onClick={() => navigate('/analytics')}>📈 View Analytics</button>
          </div>
        </div>

        <div className="detail-section">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            <div className="activity-item">
              <span className="activity-icon">➕</span>
              <span className="activity-text">New dealer registration system updated</span>
              <span className="activity-time">2 hours ago</span>
            </div>
            <div className="activity-item">
              <span className="activity-icon">✏️</span>
              <span className="activity-text">Dealer information successfully updated</span>
              <span className="activity-time">5 hours ago</span>
            </div>
            <div className="activity-item">
              <span className="activity-icon">🔄</span>
              <span className="activity-text">Status update for multiple dealers</span>
              <span className="activity-time">1 day ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
