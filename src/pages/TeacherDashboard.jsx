import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { mockLessons } from '../data/mockLessons';
import MetricCard from '../components/MetricCard';
import { Users, Star, BookOpen, AlertCircle } from 'lucide-react';

export default function TeacherDashboard() {
  const { assignTaskToClass, leaderboard, t } = useContext(AppContext);
  const [selectedTopic, setSelectedTopic] = useState('math-fractions');
  const [dueDate, setDueDate] = useState('2026-06-30');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleAssign = (e) => {
    e.preventDefault();
    assignTaskToClass(selectedTopic, dueDate);
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 4000);
  };

  return (
    <div className="teacher-dashboard">
      
      <div className="dashboard-header">
        <div>
          <h1>{t('classOverview')} 👨‍🏫</h1>
          <p style={{ color: 'var(--text-muted)' }}>Mrs. Patil's Classroom Portal</p>
        </div>
      </div>

      {/* Class metrics */}
      <div className="metrics-row" style={{ marginBottom: '24px' }}>
        <MetricCard title={t('totalStudents')} value="6" icon={Users} glowColor="6, 182, 212" />
        <MetricCard title={t('avgXP')} value="370 XP" icon={Star} glowColor="99, 102, 241" />
        <MetricCard title={t('avgCompletion')} value="75%" icon={BookOpen} glowColor="245, 158, 11" />
      </div>

      <div className="teacher-grid">
        
        {/* Left Side: Assign Tasks & Homework */}
        <div className="glass-panel">
          <h2>{t('assignTaskTitle')}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px', marginBottom: '16px' }}>
            Assign interactive science experiments or math challenges to Class 8.
          </p>

          <form className="teacher-assign-card" onSubmit={handleAssign}>
            <div className="input-field">
              <label htmlFor="topic-select">{t('selectTopic')}</label>
              <select 
                id="topic-select"
                value={selectedTopic} 
                onChange={(e) => setSelectedTopic(e.target.value)}
              >
                {mockLessons.map(lesson => (
                  <option key={lesson.id} value={lesson.id}>
                    {lesson.title.en} ({lesson.subject.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            <div className="input-field">
              <label htmlFor="date-select">{t('dueDate')}</label>
              <input 
                id="date-select"
                type="date" 
                value={dueDate} 
                onChange={(e) => setDueDate(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '8px', justifyContent: 'center' }}>
              {t('assignBtn')}
            </button>
          </form>

          {successMsg && (
            <div className="status-badge status-approved" style={{ marginTop: '16px', display: 'flex', gap: '8px', alignItems: 'center' }}>
              <AlertCircle size={16} />
              <span>{t('taskAssignedSuccess')}</span>
            </div>
          )}
        </div>

        {/* Right Side: Student Progress List */}
        <div className="glass-panel">
          <h2>{t('studentProgressReport')}</h2>
          <div style={{ overflowX: 'auto', marginTop: '12px' }}>
            <table className="task-list-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Level</th>
                  <th>XP Points</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map(student => (
                  <tr key={student.rank}>
                    <td>
                      <div className="student-avatar-cell">
                        <div className="student-init-icon">
                          {student.name.charAt(0)}
                        </div>
                        <span style={{ fontWeight: student.current ? '800' : '400', color: student.current ? 'var(--color-secondary)' : 'inherit' }}>
                          {student.name}
                        </span>
                      </div>
                    </td>
                    <td>{student.level}</td>
                    <td style={{ fontWeight: 700, color: 'var(--color-warning)' }}>{student.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
