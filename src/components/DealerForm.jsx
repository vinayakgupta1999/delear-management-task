import React, { useState } from 'react';
import { useDealerContext } from '../contexts/DealerContext';
import { validateDealerForm } from '../utils/validation';
import '../styles/DealerForm.css';

export const DealerForm = () => {
  const { addDealer } = useDealerContext();
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    email: '',
    phone: '',
    operatingHours: '',
    contact: '',
    location: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateDealerForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Add dealer with default status
    const newDealer = {
      ...formData,
      status: 'Pending',
    };

    addDealer(newDealer);
    setSubmitted(true);
    setShowPreview(true);

    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        address: '',
        email: '',
        phone: '',
        operatingHours: '',
        contact: '',
        location: '',
      });
      setErrors({});
      setSubmitted(false);
      setShowPreview(false);
    }, 3000);
  };

  return (
    <div className="dealer-form-container">
      <div className="form-header">
        <h2>Add New Dealer</h2>
        <p>Fill in the details to register a new dealer</p>
      </div>

      <form className="dealer-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>Basic Information</h3>

          <div className="form-group">
            <label htmlFor="name">Dealer Name *</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Enter dealer name"
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="contact">Contact Person</label>
            <input
              id="contact"
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter contact person name"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className="form-input"
                placeholder="City, State"
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Address *</label>
              <input
                id="address"
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className={`form-input ${errors.address ? 'error' : ''}`}
                placeholder="Street address"
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Contact Information</h3>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="dealer@example.com"
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone *</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={`form-input ${errors.phone ? 'error' : ''}`}
                placeholder="(555) 123-4567"
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Operating Details</h3>

          <div className="form-group">
            <label htmlFor="operatingHours">Operating Hours *</label>
            <input
              id="operatingHours"
              type="text"
              name="operatingHours"
              value={formData.operatingHours}
              onChange={handleInputChange}
              className={`form-input ${errors.operatingHours ? 'error' : ''}`}
              placeholder="e.g., 9 AM - 6 PM"
            />
            {errors.operatingHours && (
              <span className="error-text">{errors.operatingHours}</span>
            )}
          </div>
        </div>

        {submitted && (
          <div className="success-message">
            ✓ Dealer added successfully!
          </div>
        )}

        <button type="submit" className="btn-submit">
          Add Dealer
        </button>
      </form>

      {/* Preview Card */}
      {showPreview && (
        <div className="preview-section">
          <h3>Dealer Preview</h3>
          <div className="preview-card">
            <div className="preview-header">
              <h4>{formData.name}</h4>
              <span className="preview-status">Pending</span>
            </div>
            <div className="preview-content">
              <div className="preview-row">
                <span className="preview-label">Contact:</span>
                <span className="preview-value">{formData.contact || 'N/A'}</span>
              </div>
              <div className="preview-row">
                <span className="preview-label">Location:</span>
                <span className="preview-value">{formData.location || 'N/A'}</span>
              </div>
              <div className="preview-row">
                <span className="preview-label">Address:</span>
                <span className="preview-value">{formData.address}</span>
              </div>
              <div className="preview-row">
                <span className="preview-label">Email:</span>
                <span className="preview-value">{formData.email}</span>
              </div>
              <div className="preview-row">
                <span className="preview-label">Phone:</span>
                <span className="preview-value">{formData.phone}</span>
              </div>
              <div className="preview-row">
                <span className="preview-label">Operating Hours:</span>
                <span className="preview-value">{formData.operatingHours}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
