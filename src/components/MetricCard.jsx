import React from 'react';

export default function MetricCard({ title, value, icon: Icon, glowColor }) {
  const iconStyle = glowColor 
    ? { backgroundColor: `rgba(${glowColor}, 0.15)`, color: `rgb(${glowColor})` }
    : { backgroundColor: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-white)' };

  const shadowStyle = glowColor
    ? { boxShadow: `0 4px 20px rgba(${glowColor}, 0.1)` }
    : {};

  return (
    <div className="glass-panel metric-card" style={shadowStyle}>
      <div className="metric-icon-wrapper" style={iconStyle}>
        {Icon && <Icon size={24} />}
      </div>
      <div className="metric-details">
        <h4>{title}</h4>
        <p>{value}</p>
      </div>
    </div>
  );
}
