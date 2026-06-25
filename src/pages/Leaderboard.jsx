import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Trophy, Award } from 'lucide-react';

export default function Leaderboard() {
  const { leaderboard, t } = useContext(AppContext);
  const [filterType, setFilterType] = useState('class'); // school, class, district

  // Mock variations based on filter selection
  const getFilteredLeaderboard = () => {
    if (filterType === 'school') {
      // Just swap a couple to show responsive updates
      return [...leaderboard].map((s, idx) => {
        if (idx === 0) return { ...s, points: s.points + 20 };
        return s;
      }).sort((a, b) => b.points - a.points).map((s, idx) => ({ ...s, rank: idx + 1 }));
    }
    if (filterType === 'district') {
      return [...leaderboard].map((s, idx) => {
        if (idx === 1) return { ...s, points: s.points + 50 };
        return s;
      }).sort((a, b) => b.points - a.points).map((s, idx) => ({ ...s, rank: idx + 1 }));
    }
    return leaderboard;
  };

  const currentLeaderboard = getFilteredLeaderboard();
  
  // Extract top 3 for podium
  const top1 = currentLeaderboard.find(s => s.rank === 1);
  const top2 = currentLeaderboard.find(s => s.rank === 2);
  const top3 = currentLeaderboard.find(s => s.rank === 3);
  const remaining = currentLeaderboard.filter(s => s.rank > 3);

  return (
    <div className="leaderboard-view">
      
      <div className="leaderboard-hero">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
          <Trophy size={48} className="streak-fire-glow" fill="#f59e0b" style={{ color: 'var(--color-warning)' }} />
        </div>
        <h1>{t('leaderboardTitle')}</h1>
        <p>{t('leaderboardSubtitle')}</p>
      </div>

      {/* Filter Tabs */}
      <div className="leaderboard-tabs">
        <button 
          className={`nav-tab-btn ${filterType === 'class' ? 'active' : ''}`}
          onClick={() => setFilterType('class')}
        >
          {t('classRank')}
        </button>
        <button 
          className={`nav-tab-btn ${filterType === 'school' ? 'active' : ''}`}
          onClick={() => setFilterType('school')}
        >
          {t('schoolRank')}
        </button>
        <button 
          className={`nav-tab-btn ${filterType === 'district' ? 'active' : ''}`}
          onClick={() => setFilterType('district')}
        >
          {t('districtRank')}
        </button>
      </div>

      {/* 3D-Like Podium Display */}
      {top1 && (
        <div className="podium-container">
          {/* Second Place (Left) */}
          {top2 && (
            <div className="podium-step second">
              <span className="podium-avatar">🥈</span>
              <div className="podium-name">{top2.name}</div>
              <div className="podium-points">{top2.points} {t('xp')}</div>
              <div className="podium-block">2</div>
            </div>
          )}

          {/* First Place (Middle) */}
          <div className="podium-step first animate-float">
            <span className="podium-avatar" style={{ fontSize: '3rem' }}>👑</span>
            <div className="podium-name" style={{ fontSize: '1rem', fontWeight: 800 }}>{top1.name}</div>
            <div className="podium-points" style={{ fontSize: '0.9rem' }}>{top1.points} {t('xp')}</div>
            <div className="podium-block">1</div>
          </div>

          {/* Third Place (Right) */}
          {top3 && (
            <div className="podium-step third">
              <span className="podium-avatar">🥉</span>
              <div className="podium-name">{top3.name}</div>
              <div className="podium-points">{top3.points} {t('xp')}</div>
              <div className="podium-block">3</div>
            </div>
          )}
        </div>
      )}

      {/* Ranks list */}
      <div className="ranks-list glass-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 20px 10px 20px', borderBottom: '1px solid var(--border-light)', marginBottom: '8px' }}>
          <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t('rank')} & {t('name')}</span>
          <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t('points')}</span>
        </div>

        {remaining.map((student) => (
          <div 
            key={student.rank} 
            className={`rank-row ${student.current ? 'highlighted' : ''}`}
          >
            <div className="rank-left">
              <span className="rank-number">#{student.rank}</span>
              <div className="rank-name-group">
                <span className="rank-name">{student.name}</span>
                <span className="rank-badge-pill">{t('levelLabel')}: {student.level}</span>
              </div>
            </div>
            
            <div className="rank-points">
              {student.points} {t('xp')}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
