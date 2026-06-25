import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import MetricCard from '../components/MetricCard';
import { Clock, Target, Bell, TrendingUp } from 'lucide-react';

export default function ParentDashboard() {
  const { parentGoal, setParentGoal, notifications, xp, t } = useContext(AppContext);
  const [goalInput, setGoalInput] = useState(parentGoal);
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSaveGoal = (e) => {
    e.preventDefault();
    setParentGoal(goalInput);
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  // Screen time mockup data (minutes per day)
  const chartData = [
    { day: "Mon", value: 30 },
    { day: "Tue", value: 45 },
    { day: "Wed", value: 20 },
    { day: "Thu", value: 50 },
    { day: "Fri", value: 15 },
    { day: "Sat", value: 0 },
    { day: "Sun", value: 0 }
  ];

  return (
    <div className="parent-dashboard">
      
      <div className="dashboard-header">
        <div>
          <h1>{t('parentTitle')} 🏡</h1>
          <p style={{ color: 'var(--text-muted)' }}>{t('parentSubtitle')}</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="metrics-row" style={{ marginBottom: '24px' }}>
        <MetricCard title={t('screenTime')} value="160 mins (This Week)" icon={Clock} glowColor="6, 182, 212" />
        <MetricCard title="Child Current XP" value={`${xp} XP`} icon={TrendingUp} glowColor="99, 102, 241" />
        <MetricCard title="Target Goal Set" value={`${parentGoal} XP / day`} icon={Target} glowColor="245, 158, 11" />
      </div>

      <div className="parent-grid">
        
        {/* Left Side: Learning Activity & Custom Chart */}
        <div className="glass-panel chart-panel-container">
          <div>
            <h2>Weekly Engagement Graph</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
              Minutes spent solving science & math quizzes per day.
            </p>
          </div>

          <div className="custom-bar-chart">
            {chartData.map((data, index) => {
              // Calculate height percentages. Max height is roughly 140px.
              const height = (data.value / 60) * 120;
              return (
                <div key={index} className="chart-bar-group">
                  <span className="chart-time-value">{data.value > 0 ? `${data.value}m` : '-'}</span>
                  <div 
                    className="chart-bar-fill" 
                    style={{ height: `${Math.max(4, height)}px` }}
                  ></div>
                  <span className="chart-bar-label">{data.day}</span>
                </div>
              );
            })}
          </div>

          {/* Goal setter */}
          <form className="auth-form" onSubmit={handleSaveGoal} style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
            <div className="input-field" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <label htmlFor="goal-input" style={{ fontSize: '0.95rem' }}>{t('dailyGoalSetting')}</label>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input 
                  id="goal-input"
                  type="number" 
                  value={goalInput} 
                  onChange={(e) => setGoalInput(e.target.value)} 
                  style={{ width: '80px', padding: '8px 12px' }}
                  required
                />
                <span style={{ fontWeight: 700 }}>XP</span>
              </div>
            </div>
            <button type="submit" className="btn-secondary" style={{ width: '100%', justifyContent: 'center', padding: '10px' }}>
              {t('setGoalBtn')}
            </button>
            {successMsg && (
              <p style={{ color: 'var(--color-success)', fontSize: '0.85rem', fontWeight: 700, textAlign: 'center' }}>
                {t('goalSaved')}
              </p>
            )}
          </form>
        </div>

        {/* Right Side: Notification Feed */}
        <div className="glass-panel">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bell size={20} className="icon-indigo" />
            <span>{t('notificationTitle')}</span>
          </h2>
          
          <div className="notifications-feed" style={{ marginTop: '16px' }}>
            {notifications.map(notif => (
              <div key={notif.id} className="notif-card animate-pop">
                <p>{notif.text}</p>
                <span>{notif.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
