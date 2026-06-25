import React, { useState, useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import AuthScreen from './pages/AuthScreen';
import StudentDashboard from './pages/StudentDashboard';
import LearningModule from './pages/LearningModule';
import Leaderboard from './pages/Leaderboard';
import Missions from './pages/Missions';
import TeacherDashboard from './pages/TeacherDashboard';
import ParentDashboard from './pages/ParentDashboard';

function MainAppContent() {
  const { user, persona } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedLesson, setSelectedLesson] = useState(null);

  // If user is not authenticated, show the login screen
  if (!user) {
    return <AuthScreen />;
  }

  // If a student selects a specific lesson, launch the player full-screen layout
  if (persona === 'student' && selectedLesson) {
    return (
      <div className="app-container">
        <LearningModule 
          lesson={selectedLesson} 
          onClose={() => setSelectedLesson(null)} 
        />
      </div>
    );
  }

  return (
    <>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="app-container">
        {/* Student View Router */}
        {persona === 'student' && (
          <>
            {activeTab === 'dashboard' && (
              <StudentDashboard onSelectLesson={(lesson) => setSelectedLesson(lesson)} />
            )}
            {activeTab === 'leaderboard' && <Leaderboard />}
            {activeTab === 'missions' && <Missions />}
          </>
        )}

        {/* Teacher View */}
        {persona === 'teacher' && <TeacherDashboard />}

        {/* Parent View */}
        {persona === 'parent' && <ParentDashboard />}
      </main>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
