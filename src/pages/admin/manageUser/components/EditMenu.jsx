import React, { useState, useEffect } from 'react';
import { FiImage, FiX } from 'react-icons/fi';

const CATEGORIES = ['Appetizer', 'Main Course', 'Dessert', 'Beverage', 'Snack', 'Fast Food', 'Biryani', 'Pizza', 'Chinese', 'South Indian'];

const EditMenu = ({ item, onUpdate, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    imageUrl: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || '',
        description: item.description || '',
        category: item.category || '',
        price: item.price?.toString() || '',
        imageUrl: item.imageUrl || '',
      });
    }
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = 'Valid price is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onUpdate(item.id, {
      name: formData.name.trim(),
      description: formData.description.trim(),
      category: formData.category,
      price: parseFloat(formData.price),
      imageUrl: formData.imageUrl.trim(),
    });
  };

  return (
    <div className="mm-modal-overlay" onClick={onClose}>
      <div className="mm-modal" onClick={e => e.stopPropagation()}>
        <div className="mm-modal-header">
          <h2 className="mm-modal-title">Edit Menu Item</h2>
          <button className="mm-modal-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <form className="mm-form" onSubmit={handleSubmit}>
          {/* Image Preview */}
          <div className="mm-form-group">
            <label className="mm-form-label">Image Preview</label>
            <div className="mm-img-preview">
              {formData.imageUrl ? (
                <img src={formData.imageUrl} alt="Preview"
                     onError={e => { e.target.style.display = 'none'; }} />
              ) : (
                <div className="mm-img-preview-placeholder">
                  <FiImage />
                  <span>Paste image URL below to preview</span>
                </div>
              )}
            </div>
          </div>

          {/* Image URL */}
          <div className="mm-form-group">
            <label className="mm-form-label">Image URL</label>
            <input
              type="url"
              name="imageUrl"
              className="mm-form-input"
              placeholder="https://example.com/image.jpg"
              value={formData.imageUrl}
              onChange={handleChange}
            />
          </div>

          {/* Name */}
          <div className="mm-form-group">
            <label className="mm-form-label">Item Name *</label>
            <input
              type="text"
              name="name"
              className="mm-form-input"
              placeholder="e.g., Chicken Biryani"
              value={formData.name}
              onChange={handleChange}
              style={errors.name ? { borderColor: '#ef4444' } : {}}
            />
            {errors.name && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.name}</span>}
          </div>

          {/* Category & Price */}
          <div className="mm-form-row">
            <div className="mm-form-group">
              <label className="mm-form-label">Category *</label>
              <select
                name="category"
                className="mm-form-select"
                value={formData.category}
                onChange={handleChange}
                style={errors.category ? { borderColor: '#ef4444' } : {}}
              >
                <option value="">Select category</option>
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.category}</span>}
            </div>
            <div className="mm-form-group">
              <label className="mm-form-label">Price ($) *</label>
              <input
                type="number"
                name="price"
                className="mm-form-input"
                placeholder="0.00"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={handleChange}
                style={errors.price ? { borderColor: '#ef4444' } : {}}
              />
              {errors.price && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.price}</span>}
            </div>
          </div>

          {/* Description */}
          <div className="mm-form-group">
            <label className="mm-form-label">Description</label>
            <textarea
              name="description"
              className="mm-form-textarea"
              placeholder="Describe the dish, ingredients, special notes..."
              value={formData.description}
              onChange={handleChange}
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="mm-form-actions">
            <button type="button" className="mm-btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="mm-btn-primary">Update Item</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditMenu;
