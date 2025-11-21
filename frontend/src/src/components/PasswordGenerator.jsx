import React, { useState } from 'react';
import { RefreshCw, Copy } from 'lucide-react';

function PasswordGenerator({ onPasswordGenerate }) {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true
  });
  const [generatedPassword, setGeneratedPassword] = useState('');

  const generatePassword = () => {
    let charset = '';
    if (options.uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (options.lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (options.numbers) charset += '0123456789';
    if (options.symbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (charset === '') {
      alert('Please select at least one character type!');
      return;
    }

    let password = '';
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    setGeneratedPassword(password);
    onPasswordGenerate(password);
  };

  const handleOptionChange = (option) => {
    setOptions({
      ...options,
      [option]: !options[option]
    });
  };

  return (
    <div className="generator-section">
      <h3>Password Generator</h3>
      
      <div className="form-group">
        <label>Password Length: {length}</label>
        <input
          type="range"
          min="8"
          max="32"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      <div className="generator-options">
        <div className="checkbox-group">
          <input
            type="checkbox"
            id="uppercase"
            checked={options.uppercase}
            onChange={() => handleOptionChange('uppercase')}
          />
          <label htmlFor="uppercase">Uppercase (A-Z)</label>
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="lowercase"
            checked={options.lowercase}
            onChange={() => handleOptionChange('lowercase')}
          />
          <label htmlFor="lowercase">Lowercase (a-z)</label>
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="numbers"
            checked={options.numbers}
            onChange={() => handleOptionChange('numbers')}
          />
          <label htmlFor="numbers">Numbers (0-9)</label>
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="symbols"
            checked={options.symbols}
            onChange={() => handleOptionChange('symbols')}
          />
          <label htmlFor="symbols">Symbols (!@#$...)</label>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary"
        onClick={generatePassword}
        style={{ marginTop: '10px' }}
      >
        <RefreshCw size={18} />
        Generate Password
      </button>

      {generatedPassword && (
        <div className="form-group" style={{ marginTop: '15px' }}>
          <label>Generated Password:</label>
          <div style={{ 
            padding: '12px',
            background: 'white',
            borderRadius: '6px',
            fontFamily: 'monospace',
            fontSize: '1.1rem',
            wordBreak: 'break-all'
          }}>
            {generatedPassword}
          </div>
        </div>
      )}
    </div>
  );
}

export default PasswordGenerator;
