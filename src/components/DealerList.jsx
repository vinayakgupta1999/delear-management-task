import React, { useState, useMemo } from 'react';
import { useDealerContext } from '../contexts/DealerContext';
import { Modal } from './Modal';
import '../styles/DealerList.css';

export const DealerList = () => {
  const { dealers } = useDealerContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDealer, setSelectedDealer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('view');

  const itemsPerPage = 10;

  // Filter and sort dealers
  const filteredDealers = useMemo(() => {
    let result = [...dealers];

    // Filter by search term
    if (searchTerm) {
      result = result.filter(dealer =>
        dealer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dealer.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== 'All') {
      result = result.filter(dealer => dealer.status === statusFilter);
    }

    // Sort - create a copy to avoid mutating
    const sorted = [...result];
    if (sortBy === 'name') {
      sorted.sort((a, b) => {
        const comparison = a.name.localeCompare(b.name);
        return sortOrder === 'asc' ? comparison : -comparison;
      });
    } else if (sortBy === 'location') {
      sorted.sort((a, b) => {
        const comparison = a.location.localeCompare(b.location);
        return sortOrder === 'asc' ? comparison : -comparison;
      });
    } else if (sortBy === 'contact') {
      sorted.sort((a, b) => {
        const comparison = a.contact.localeCompare(b.contact);
        return sortOrder === 'asc' ? comparison : -comparison;
      });
    }

    return sorted;
  }, [dealers, searchTerm, statusFilter, sortBy, sortOrder]);

  // Paginate
  const totalPages = Math.ceil(filteredDealers.length / itemsPerPage);
  const paginatedDealers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredDealers.slice(start, start + itemsPerPage);
  }, [filteredDealers, currentPage]);

  const handleViewDealer = (dealer) => {
    setSelectedDealer(dealer);
    setModalMode('view');
    setIsModalOpen(true);
  };

  const handleEditDealer = (dealer) => {
    setSelectedDealer(dealer);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const getSortIndicator = (column) => {
    if (sortBy !== column) return '';
    return sortOrder === 'asc' ? ' ↑' : ' ↓';
  };

  const handlePageChange = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  return (
    <div className="dealer-list-container">
      <div className="dealer-list-header">
        <h2>Dealer List</h2>
      </div>

      {/* Search and Filter Section */}
      <div className="search-filter-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by dealer name or location..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <label>Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="filter-select"
            >
              <option>All</option>
              <option>Active</option>
              <option>Inactive</option>
              <option>Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Info */}
      <div className="results-info">
        <p>Showing {paginatedDealers.length} of {filteredDealers.length} dealers</p>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="dealers-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
                Dealer Name{getSortIndicator('name')}
              </th>
              <th onClick={() => handleSort('location')} style={{ cursor: 'pointer' }}>
                Location{getSortIndicator('location')}
              </th>
              <th onClick={() => handleSort('contact')} style={{ cursor: 'pointer' }}>
                Contact{getSortIndicator('contact')}
              </th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedDealers.length > 0 ? (
              paginatedDealers.map(dealer => (
                <tr key={dealer.id}>
                  <td className="name-cell">{dealer.name}</td>
                  <td className="location-cell">{dealer.location}</td>
                  <td className="contact-cell">{dealer.contact}</td>
                  <td>
                    <span className={`status-badge status-${dealer.status.toLowerCase()}`}>
                      {dealer.status}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button
                      className="btn-action view"
                      onClick={() => handleViewDealer(dealer)}
                      title="View Details"
                    >
                      👁️
                    </button>
                    <button
                      className="btn-action edit"
                      onClick={() => handleEditDealer(dealer)}
                      title="Edit"
                    >
                      ✎
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-results">
                  No dealers found matching your criteria
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {filteredDealers.length > 0 && (
        <div className="pagination">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="pagination-btn"
          >
            ← Previous
          </button>

          <div className="pagination-info">
            Page {currentPage} of {totalPages}
          </div>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="pagination-btn"
          >
            Next →
          </button>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && selectedDealer && (
        <Modal
          dealer={selectedDealer}
          mode={modalMode}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};
