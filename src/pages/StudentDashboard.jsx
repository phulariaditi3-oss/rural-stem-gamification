import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { mockLessons } from '../data/mockLessons';
import MetricCard from '../components/MetricCard';
import { Award, BookOpen, Clock, Calendar, CheckCircle, Lock } from 'lucide-react';

export default function StudentDashboard({ onSelectLesson }) {
  const { user, xp, coins, streak, completedLessons, badges, assignedTasks, t, getStudentLevel } = useContext(AppContext);

  const levelInfo = getStudentLevel();

  // All badge configurations
  const allBadges = [
    { id: 'first_steps', title: { en: "First Steps", hi: "पहला कदम", mr: "पहिले पाऊल" }, desc: { en: "Join the STEM Quest", hi: "स्टेम क्वेस्ट से जुड़ें", mr: "स्टेम क्वेस्टमध्ये सहभागी व्हा" }, art: "🌱" },
    { id: 'explorer_badge', title: { en: "STEM Explorer", hi: "स्टेम एक्सप्लोरर", mr: "स्टेम एक्सप्लोरर" }, desc: { en: "Reach 150 XP", hi: "150 एक्सपी तक पहुंचें", mr: "१५० एक्सपी गाठा" }, art: "🔍" },
    { id: 'innovator_badge', title: { en: "STEM Innovator", hi: "स्टेम इनोवेटर", mr: "स्टेम इनोव्हेटर" }, desc: { en: "Reach 350 XP", hi: "350 एक्सपी तक पहुंचें", mr: "३५० एक्सपी गाठा" }, art: "💡" },
    { id: 'stem_champion', title: { en: "STEM Champion", hi: "स्टेम चैंपियन", mr: "स्टेम चॅम्पियन" }, desc: { en: "Complete 3 lessons", hi: "3 पाठ पूरे करें", mr: "३ पाठ पूर्ण करा" }, art: "🏆" }
  ];

  return (
    <div className="student-dashboard">
      
      {/* Welcome Banner */}
      <div className="dashboard-header">
        <div>
          <h1>{t('welcomeBack')}, {user?.name}! 🎒</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
            Class: {user?.class} | Ready for your next challenge?
          </p>
        </div>
        <div className="level-badge animate-pulse-glow">
          {levelInfo.label}
        </div>
      </div>

      {/* Level & XP Progress Indicator */}
      <div className="glass-panel level-progress-card">
        <div className="level-progress-info">
          <div className="progress-label-group">
            <span className="level-badge">{t('level')} {completedLessons.length + 1}</span>
            <span style={{ fontWeight: 700 }}>{levelInfo.label}</span>
          </div>
          <span className="xp-ratio">{xp} / {levelInfo.maxXp} {t('xp')}</span>
        </div>
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${levelInfo.percentage}%` }}
          ></div>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px', textAlign: 'right' }}>
          {levelInfo.maxXp - xp > 0 ? `${levelInfo.maxXp - xp} ${t('xpToNext')}` : "Max level achieved!"}
        </p>
      </div>

      {/* Stats Summary Panel */}
      <div className="metrics-row">
        <MetricCard 
          title={t('completedLessons')} 
          value={`${completedLessons.length} / ${mockLessons.length}`} 
          icon={BookOpen} 
          glowColor="6, 182, 212"
        />
        <MetricCard 
          title={t('badgesEarned')} 
          value={`${badges.length} / ${allBadges.length}`} 
          icon={Award} 
          glowColor="99, 102, 241"
        />
        <MetricCard 
          title={t('streak')} 
          value={`${streak} ${t('days')}`} 
          icon={Clock} 
          glowColor="245, 158, 11"
        />
      </div>

      {/* Assigned Tasks by Teacher Section */}
      {assignedTasks.some(t => !t.completed) && (
        <div style={{ marginBottom: '32px' }}>
          <h2 className="section-title" style={{ color: 'var(--color-warning)', borderLeftColor: 'var(--color-warning)' }}>
            ⚠️ Assigned Quests from Teacher
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
            {assignedTasks.filter(t => !t.completed).map(task => {
              const matchingLesson = mockLessons.find(l => l.id === task.topic);
              return (
                <div key={task.id} className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderColor: 'rgba(245, 158, 11, 0.3)' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>📝 {task.title}</span>
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={14} /> Due Date: {task.dueDate}
                    </p>
                  </div>
                  {matchingLesson ? (
                    <button className="btn-primary" onClick={() => onSelectLesson(matchingLesson)}>
                      {t('startBtn')}
                    </button>
                  ) : (
                    <button className="btn-secondary" disabled>
                      Unavailable
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Subjects & Lessons Cards */}
      <h2 className="section-title">{t('lessons')}</h2>
      <div className="card-grid" style={{ marginTop: '16px' }}>
        {mockLessons.map(lesson => {
          const isCompleted = completedLessons.includes(lesson.id);
          const langTitle = lesson.title[user?.lang || 'en'] || lesson.title.en;
          const langDesc = lesson.desc[user?.lang || 'en'] || lesson.desc.en;

          return (
            <div key={lesson.id} className={`glass-panel subject-card ${lesson.subject}`}>
              <div>
                <span className={`card-subject-tag badge-${lesson.subject === 'math' ? 'indigo' : lesson.subject === 'science' ? 'cyan' : 'gold'}`}>
                  {t(lesson.subject)}
                </span>
                <h3>{langTitle}</h3>
                <p>{langDesc}</p>
              </div>

              <div className="card-footer">
                <div className="rewards-display">
                  <div className="reward-item" style={{ color: '#a5b4fc' }}>
                    <span>⭐</span> {lesson.xp} {t('xp')}
                  </div>
                  <div className="reward-item" style={{ color: '#fde047' }}>
                    <span>🪙</span> {lesson.coins}
                  </div>
                </div>

                <button 
                  className={isCompleted ? "btn-secondary" : "btn-primary"} 
                  onClick={() => onSelectLesson(lesson)}
                  style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle size={16} style={{ color: 'var(--color-success)' }} />
                      <span>{t('completeBtn')}</span>
                    </>
                  ) : (
                    <span>{t('startBtn')}</span>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Achievements & Badges section */}
      <div className="badges-showcase">
        <h2 className="section-title">{t('badgesEarned')}</h2>
        <div className="badges-grid" style={{ marginTop: '16px' }}>
          {allBadges.map(badge => {
            const isUnlocked = badges.includes(badge.id);
            const badgeTitle = badge.title[user?.lang || 'en'] || badge.title.en;
            const badgeDesc = badge.desc[user?.lang || 'en'] || badge.desc.en;

            return (
              <div key={badge.id} className={`badge-item ${isUnlocked ? 'unlocked animate-pulse-glow' : 'locked'}`}>
                {isUnlocked ? (
                  <div className="badge-art">{badge.art}</div>
                ) : (
                  <div className="badge-art"><Lock size={24} style={{ color: 'var(--text-muted)' }} /></div>
                )}
                <h5>{badgeTitle}</h5>
                <span>{badgeDesc}</span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
