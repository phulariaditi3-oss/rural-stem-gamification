import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Rocket } from 'lucide-react';

export default function AuthScreen() {
  const { loginUser } = useContext(AppContext);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [selectedClass, setSelectedClass] = useState('8th Standard');
  const [selectedLang, setSelectedLang] = useState('en');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    // Simulate login
    loginUser(name, mobile, selectedClass, selectedLang);
  };

  return (
    <div className="auth-container">
      <div className="glass-panel auth-card glass-panel-glow animate-float">
        <div className="auth-header">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <div className="metric-icon-wrapper" style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', color: '#6366f1' }}>
              <Rocket size={36} fill="#6366f1" className="xp-glow" />
            </div>
          </div>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '6px' }}>STEM Quest</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Transforming math & science into a rewarding adventure!
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="input-field">
            <label htmlFor="name-input">Explorer Name</label>
            <input 
              id="name-input"
              type="text" 
              placeholder="e.g. Rahul Patil" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>

          <div className="input-field">
            <label htmlFor="mobile-input">Mobile Number (or Email)</label>
            <input 
              id="mobile-input"
              type="tel" 
              placeholder="e.g. 9876543210" 
              value={mobile} 
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="input-field">
              <label htmlFor="class-select">Class</label>
              <select 
                id="class-select"
                value={selectedClass} 
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                <option value="6th Standard">Class 6</option>
                <option value="7th Standard">Class 7</option>
                <option value="8th Standard">Class 8</option>
                <option value="9th Standard">Class 9</option>
                <option value="10th Standard">Class 10</option>
                <option value="11th Standard">Class 11</option>
                <option value="12th Standard">Class 12</option>
              </select>
            </div>

            <div className="input-field">
              <label htmlFor="lang-select">Language</label>
              <select 
                id="lang-select"
                value={selectedLang} 
                onChange={(e) => setSelectedLang(e.target.value)}
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी (Hindi)</option>
                <option value="mr">मराठी (Marathi)</option>
              </select>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-primary animate-pulse-glow" 
            style={{ width: '100%', justifyContent: 'center', marginTop: '12px', padding: '14px' }}
          >
            Enter STEM Quest
          </button>
        </form>
      </div>
    </div>
  );
}
