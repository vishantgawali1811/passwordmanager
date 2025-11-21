import React, { useState, useEffect } from 'react';
import { Lock, Key, Copy, Trash2, Eye, EyeOff, Search, Shield, RefreshCw } from 'lucide-react';
import PasswordForm from './components/PasswordForm';
import PasswordList from './components/PasswordList';
import Toast from './components/Toast';

function App() {
  const [passwords, setPasswords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState(null);

  // Load passwords from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('passwords');
    if (saved) {
      setPasswords(JSON.parse(saved));
    }
  }, []);

  // Save passwords to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('passwords', JSON.stringify(passwords));
  }, [passwords]);

  const addPassword = (passwordData) => {
    const newPassword = {
      id: Date.now(),
      ...passwordData,
      createdAt: new Date().toISOString()
    };
    setPasswords([newPassword, ...passwords]);
    showToast('Password saved successfully!');
  };

  const deletePassword = (id) => {
    setPasswords(passwords.filter(p => p.id !== id));
    showToast('Password deleted!');
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const filteredPasswords = passwords.filter(p =>
    p.website.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <h1>
          <Shield size={40} />
          SecureVault
        </h1>
        <p>Your trusted password manager - Keep your credentials safe and organized</p>
      </header>

      <main className="main-content">
        <PasswordForm onAddPassword={addPassword} showToast={showToast} />
        <PasswordList
          passwords={filteredPasswords}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onDeletePassword={deletePassword}
          showToast={showToast}
        />
      </main>

      {toast && <Toast message={toast} />}
    </div>
  );
}

export default App;
