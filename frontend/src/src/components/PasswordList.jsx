import React, { useState } from 'react';
import { Search, Lock, Copy, Trash2, Eye, EyeOff } from 'lucide-react';

function PasswordList({ passwords, searchTerm, setSearchTerm, onDeletePassword, showToast }) {
  const [visiblePasswords, setVisiblePasswords] = useState({});

  const togglePasswordVisibility = (id) => {
    setVisiblePasswords({
      ...visiblePasswords,
      [id]: !visiblePasswords[id]
    });
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    showToast(`${type} copied to clipboard!`);
  };

  const getPasswordStrength = (password) => {
    if (password.length < 8) return 'weak';
    if (password.length < 12) return 'medium';
    
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    const strength = [hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
    
    if (strength >= 3 && password.length >= 12) return 'strong';
    if (strength >= 2) return 'medium';
    return 'weak';
  };

  return (
    <div className="password-list">
      <h2>
        <Lock size={28} />
        Saved Passwords ({passwords.length})
      </h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by website or username..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {passwords.length === 0 ? (
        <div className="empty-state">
          <Lock size={80} strokeWidth={1} />
          <h3>No passwords saved yet</h3>
          <p>Start by adding your first password above</p>
        </div>
      ) : (
        passwords.map((item) => {
          const strength = getPasswordStrength(item.password);
          const isVisible = visiblePasswords[item.id];

          return (
            <div key={item.id} className="password-item">
              <div className="password-header">
                <div className="password-title">
                  <h3>{item.website}</h3>
                  <p>Added on {new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="password-actions">
                  <button
                    className="btn-icon"
                    onClick={() => copyToClipboard(item.password, 'Password')}
                    title="Copy password"
                  >
                    <Copy size={20} />
                  </button>
                  <button
                    className="btn-icon btn-delete"
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete this password?')) {
                        onDeletePassword(item.id);
                      }
                    }}
                    title="Delete password"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              <div className="password-details">
                <div className="detail-row">
                  <strong>Username:</strong>
                  <span>{item.username}</span>
                  <button
                    className="btn-icon"
                    onClick={() => copyToClipboard(item.username, 'Username')}
                  >
                    <Copy size={16} />
                  </button>
                </div>

                <div className="detail-row">
                  <strong>Password:</strong>
                  <span className="password-display">
                    {isVisible ? item.password : '••••••••••••'}
                  </span>
                  <button
                    className="btn-icon"
                    onClick={() => togglePasswordVisibility(item.id)}
                  >
                    {isVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {item.notes && (
                  <div className="detail-row">
                    <strong>Notes:</strong>
                    <span>{item.notes}</span>
                  </div>
                )}

                <div className={`strength-indicator strength-${strength}`}>
                  Password Strength: {strength.toUpperCase()}
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default PasswordList;
