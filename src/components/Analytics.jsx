import React from 'react';
import { useDealerContext } from '../contexts/DealerContext';
import '../styles/Analytics.css';

export const Analytics = () => {
  const { dealers } = useDealerContext();

  // Calculate analytics data
  const totalDealers = dealers.length;
  const activeCount = dealers.filter(d => d.status === 'Active').length;
  const inactiveCount = dealers.filter(d => d.status === 'Inactive').length;
  const pendingCount = dealers.filter(d => d.status === 'Pending').length;

  // Location analytics
  const locationData = {};
  dealers.forEach(dealer => {
    locationData[dealer.location] = (locationData[dealer.location] || 0) + 1;
  });

  // Status percentage
  const activePercentage = totalDealers > 0 ? ((activeCount / totalDealers) * 100).toFixed(1) : 0;
  const inactivePercentage = totalDealers > 0 ? ((inactiveCount / totalDealers) * 100).toFixed(1) : 0;
  const pendingPercentage = totalDealers > 0 ? ((pendingCount / totalDealers) * 100).toFixed(1) : 0;

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h2>📊 Analytics Dashboard</h2>
        <p className="analytics-subtitle">Comprehensive dealer insights and statistics</p>
      </div>

      {/* Main Stats */}
      <div className="analytics-stats">
        <div className="stat-box total-box">
          <h3>Total Dealers</h3>
          <div className="stat-value">{totalDealers}</div>
          <p className="stat-label">All registered dealers</p>
        </div>

        <div className="stat-box active-box">
          <h3>Active</h3>
          <div className="stat-value">{activeCount}</div>
          <p className="stat-label">{activePercentage}% of total</p>
        </div>

        <div className="stat-box inactive-box">
          <h3>Inactive</h3>
          <div className="stat-value">{inactiveCount}</div>
          <p className="stat-label">{inactivePercentage}% of total</p>
        </div>

        <div className="stat-box pending-box">
          <h3>Pending</h3>
          <div className="stat-value">{pendingCount}</div>
          <p className="stat-label">{pendingPercentage}% of total</p>
        </div>
      </div>

      {/* Status Distribution Chart */}
      <div className="analytics-section">
        <h3>📈 Status Distribution</h3>
        <div className="chart-container">
          <div className="chart-bar">
            <div className="bar-label">Active</div>
            <div className="bar-wrapper">
              <div 
                className="bar-fill active-fill" 
                style={{ width: `${activePercentage}%` }}
              >
                <span className="bar-text">{activePercentage}%</span>
              </div>
            </div>
            <div className="bar-count">{activeCount}</div>
          </div>

          <div className="chart-bar">
            <div className="bar-label">Inactive</div>
            <div className="bar-wrapper">
              <div 
                className="bar-fill inactive-fill" 
                style={{ width: `${inactivePercentage}%` }}
              >
                <span className="bar-text">{inactivePercentage}%</span>
              </div>
            </div>
            <div className="bar-count">{inactiveCount}</div>
          </div>

          <div className="chart-bar">
            <div className="bar-label">Pending</div>
            <div className="bar-wrapper">
              <div 
                className="bar-fill pending-fill" 
                style={{ width: `${pendingPercentage}%` }}
              >
                <span className="bar-text">{pendingPercentage}%</span>
              </div>
            </div>
            <div className="bar-count">{pendingCount}</div>
          </div>
        </div>
      </div>

      {/* Location Distribution */}
      <div className="analytics-section">
        <h3>🗺️ Dealers by Location</h3>
        <div className="location-grid">
          {Object.entries(locationData)
            .sort((a, b) => b[1] - a[1])
            .map(([location, count]) => (
              <div key={location} className="location-card">
                <div className="location-name">{location}</div>
                <div className="location-count">{count}</div>
                <div className="location-percentage">
                  {((count / totalDealers) * 100).toFixed(1)}%
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="analytics-section">
        <h3>📊 Quick Stats</h3>
        <div className="quick-stats">
          <div className="quick-stat-item">
            <span className="quick-stat-label">Average Dealers per Location:</span>
            <span className="quick-stat-value">
              {(totalDealers / Object.keys(locationData).length).toFixed(1)}
            </span>
          </div>
          <div className="quick-stat-item">
            <span className="quick-stat-label">Total Locations:</span>
            <span className="quick-stat-value">{Object.keys(locationData).length}</span>
          </div>
          <div className="quick-stat-item">
            <span className="quick-stat-label">Active Percentage:</span>
            <span className="quick-stat-value">{activePercentage}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
