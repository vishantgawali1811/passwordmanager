import React, { useState } from 'react';
import { Key, RefreshCw, Check } from 'lucide-react';
import PasswordGenerator from './PasswordGenerator';

function PasswordForm({ onAddPassword, showToast }) {
  const [formData, setFormData] = useState({
    website: '',
    username: '',
    password: '',
    notes: ''
  });

  const [showGenerator, setShowGenerator] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.website || !formData.username || !formData.password) {
      showToast('Please fill in all required fields!');
      return;
    }

    onAddPassword(formData);
    
    // Reset form
    setFormData({
      website: '',
      username: '',
      password: '',
      notes: ''
    });
    setShowGenerator(false);
  };

  const handleGeneratedPassword = (password) => {
    setFormData({
      ...formData,
      password: password
    });
  };

  return (
    <div className="password-form">
      <h2>Add New Password</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="website">Website / Service *</label>
          <input
            type="text"
            id="website"
            name="website"
            placeholder="e.g., Facebook, Gmail, GitHub"
            value={formData.website}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="username">Username / Email *</label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="your.email@example.com"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password *</label>
          <div className="password-input-group">
            <input
              type="text"
              id="password"
              name="password"
              placeholder="Enter or generate a strong password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="btn btn-generate"
              onClick={() => setShowGenerator(!showGenerator)}
            >
              <RefreshCw size={18} />
              Generate
            </button>
          </div>
        </div>

        {showGenerator && (
          <PasswordGenerator onPasswordGenerate={handleGeneratedPassword} />
        )}

        <div className="form-group">
          <label htmlFor="notes">Notes (Optional)</label>
          <textarea
            id="notes"
            name="notes"
            placeholder="Any additional information..."
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          <Check size={20} />
          Save Password
        </button>
      </form>
    </div>
  );
}

export default PasswordForm;
