import React, { useState } from 'react';
import { useDealerContext } from '../contexts/DealerContext';
import { validateDealerForm } from '../utils/validation';
import '../styles/Modal.css';

export const Modal = ({ dealer, mode, onClose }) => {
  const { updateDealer } = useDealerContext();
  const [isEditing, setIsEditing] = useState(mode === 'edit');
  const [formData, setFormData] = useState(dealer);
  const [errors, setErrors] = useState({});
  const [saveMessage, setSaveMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSave = () => {
    const validationErrors = validateDealerForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    updateDealer(dealer.id, formData);
    setSaveMessage('Changes saved successfully!');

    setTimeout(() => {
      setSaveMessage('');
      setIsEditing(false);
    }, 1500);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData(dealer);
    setErrors({});
    setIsEditing(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? 'Edit Dealer' : 'Dealer Details'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h3>Basic Information</h3>

            <div className="modal-group">
              <label>Dealer Name *</label>
              {isEditing ? (
                <>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`modal-input ${errors.name ? 'error' : ''}`}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </>
              ) : (
                <p className="modal-value">{formData.name}</p>
              )}
            </div>

            <div className="modal-group">
              <label>Contact Person</label>
              {isEditing ? (
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleInputChange}
                  className="modal-input"
                />
              ) : (
                <p className="modal-value">{formData.contact}</p>
              )}
            </div>

            <div className="modal-row">
              <div className="modal-group">
                <label>Location</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="modal-input"
                  />
                ) : (
                  <p className="modal-value">{formData.location}</p>
                )}
              </div>

              <div className="modal-group">
                <label>Address *</label>
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className={`modal-input ${errors.address ? 'error' : ''}`}
                    />
                    {errors.address && <span className="error-text">{errors.address}</span>}
                  </>
                ) : (
                  <p className="modal-value">{formData.address}</p>
                )}
              </div>
            </div>
          </div>

          <div className="modal-section">
            <h3>Contact Information</h3>

            <div className="modal-row">
              <div className="modal-group">
                <label>Email *</label>
                {isEditing ? (
                  <>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`modal-input ${errors.email ? 'error' : ''}`}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </>
                ) : (
                  <p className="modal-value">{formData.email}</p>
                )}
              </div>

              <div className="modal-group">
                <label>Phone *</label>
                {isEditing ? (
                  <>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`modal-input ${errors.phone ? 'error' : ''}`}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </>
                ) : (
                  <p className="modal-value">{formData.phone}</p>
                )}
              </div>
            </div>
          </div>

          <div className="modal-section">
            <h3>Operating Details</h3>

            <div className="modal-row">
              <div className="modal-group">
                <label>Operating Hours *</label>
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      name="operatingHours"
                      value={formData.operatingHours}
                      onChange={handleInputChange}
                      className={`modal-input ${errors.operatingHours ? 'error' : ''}`}
                    />
                    {errors.operatingHours && (
                      <span className="error-text">{errors.operatingHours}</span>
                    )}
                  </>
                ) : (
                  <p className="modal-value">{formData.operatingHours}</p>
                )}
              </div>

              <div className="modal-group">
                <label>Status</label>
                {isEditing ? (
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="modal-input"
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Pending</option>
                  </select>
                ) : (
                  <p className="modal-value">
                    <span className={`status-badge status-${formData.status.toLowerCase()}`}>
                      {formData.status}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {saveMessage && (
            <div className="success-message">{saveMessage}</div>
          )}
        </div>

        <div className="modal-footer">
          {isEditing ? (
            <>
              <button className="btn-cancel" onClick={handleCancel}>
                Cancel
              </button>
              <button className="btn-save" onClick={handleSave}>
                Save Changes
              </button>
            </>
          ) : (
            <>
              <button className="btn-cancel" onClick={onClose}>
                Close
              </button>
              <button className="btn-edit" onClick={handleEdit}>
                Edit Dealer
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
