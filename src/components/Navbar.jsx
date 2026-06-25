import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Flame, Star, Coins, User, Languages, LogOut } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const { user, persona, setPersona, xp, coins, streak, lang, setLang, logoutUser, t } = useContext(AppContext);
  const [showPersonaDropdown, setShowPersonaDropdown] = useState(false);

  if (!user) return null;

  const handlePersonaChange = (role) => {
    setPersona(role);
    setShowPersonaDropdown(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => setActiveTab('dashboard')}>
        <span className="logo-sparkle">🚀</span>
        <span className="brand-name">{t('appTitle')}</span>
      </div>

      {/* Navigation tabs for Student */}
      {persona === 'student' && (
        <div className="nav-links">
          <button 
            className={`nav-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            {t('dashboard')}
          </button>
          <button 
            className={`nav-tab-btn ${activeTab === 'leaderboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('leaderboard')}
          >
            {t('leaderboard')}
          </button>
          <button 
            className={`nav-tab-btn ${activeTab === 'missions' ? 'active' : ''}`}
            onClick={() => setActiveTab('missions')}
          >
            {t('missions')}
          </button>
        </div>
      )}

      {/* Navigation tabs for Teacher */}
      {persona === 'teacher' && (
        <div className="nav-links">
          <span className="persona-badge teacher-badge">{t('teacherPanel')}</span>
        </div>
      )}

      {/* Navigation tabs for Parent */}
      {persona === 'parent' && (
        <div className="nav-links">
          <span className="persona-badge parent-badge">{t('parentPanel')}</span>
        </div>
      )}

      {/* Stats Counter & Controls */}
      <div className="nav-controls">
        {/* Student metrics shown on Navbar */}
        {persona === 'student' && (
          <div className="student-stats-bar">
            <div className="stat-pill streak-pill" title={t('streak')}>
              <Flame className="icon-orange streak-fire-glow animate-float" size={18} fill="orange" />
              <span>{streak} {t('days')}</span>
            </div>
            <div className="stat-pill xp-pill" title={t('xp')}>
              <Star className="icon-indigo xp-glow" size={18} fill="#6366f1" />
              <span>{xp} {t('xp')}</span>
            </div>
            <div className="stat-pill coins-pill" title={t('coins')}>
              <Coins className="icon-gold" size={18} fill="#f59e0b" />
              <span>{coins}</span>
            </div>
          </div>
        )}

        {/* Language Selector */}
        <div className="control-group">
          <Languages size={18} className="text-muted" />
          <select 
            className="lang-select" 
            value={lang} 
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="mr">मराठी</option>
          </select>
        </div>

        {/* Persona Switcher Dropdown */}
        <div className="dropdown-container">
          <button 
            className="btn-persona-toggle"
            onClick={() => setShowPersonaDropdown(!showPersonaDropdown)}
          >
            <User size={18} />
            <span className="persona-label">
              {persona === 'student' ? t('student') : persona === 'teacher' ? t('teacher') : t('parent')}
            </span>
          </button>
          
          {showPersonaDropdown && (
            <div className="persona-dropdown">
              <button 
                className={`dropdown-item ${persona === 'student' ? 'active' : ''}`}
                onClick={() => handlePersonaChange('student')}
              >
                🎒 {t('student')}
              </button>
              <button 
                className={`dropdown-item ${persona === 'teacher' ? 'active' : ''}`}
                onClick={() => handlePersonaChange('teacher')}
              >
                👨‍🏫 {t('teacher')}
              </button>
              <button 
                className={`dropdown-item ${persona === 'parent' ? 'active' : ''}`}
                onClick={() => handlePersonaChange('parent')}
              >
                🏡 {t('parent')}
              </button>
            </div>
          )}
        </div>

        {/* Logout */}
        <button className="btn-logout" onClick={logoutUser} title={t('logout')}>
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
}
