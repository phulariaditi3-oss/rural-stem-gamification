import React, { createContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';
import { mockLessons } from '../data/mockLessons';

export const AppContext = createContext();

const initialLeaderboard = [
  { rank: 1, name: "Sneha Patel", points: 840, level: "Scientist", current: false },
  { rank: 2, name: "Aditya Shinde", points: 650, level: "Innovator", current: false },
  { rank: 3, name: "Rahul (You)", points: 240, level: "Explorer", current: true }, // Syncs with user points
  { rank: 4, name: "Pranali Deshmukh", points: 210, level: "Explorer", current: false },
  { rank: 5, name: "Vikram Pawar", points: 180, level: "Explorer", current: false },
  { rank: 6, name: "Jyoti Jadhav", points: 90, level: "Beginner", current: false }
];

export const AppProvider = ({ children }) => {
  // Load state from localStorage or set defaults
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('sq_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [persona, setPersona] = useState(() => {
    return localStorage.getItem('sq_persona') || 'student';
  });

  const [xp, setXp] = useState(() => {
    const saved = localStorage.getItem('sq_xp');
    return saved ? parseInt(saved, 10) : 240; // Seeding default so leaderboard rank 3 matches
  });

  const [coins, setCoins] = useState(() => {
    const saved = localStorage.getItem('sq_coins');
    return saved ? parseInt(saved, 10) : 40;
  });

  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('sq_streak');
    return saved ? parseInt(saved, 10) : 4; // Start with 4-day streak for instant wow factor
  });

  const [completedLessons, setCompletedLessons] = useState(() => {
    const saved = localStorage.getItem('sq_completed_lessons');
    return saved ? JSON.parse(saved) : [];
  });

  const [badges, setBadges] = useState(() => {
    const saved = localStorage.getItem('sq_badges');
    return saved ? JSON.parse(saved) : ['first_steps']; // Starting badge
  });

  const [missions, setMissions] = useState(() => {
    const saved = localStorage.getItem('sq_missions');
    return saved ? JSON.parse(saved) : [
      {
        id: "m-measure",
        title: { en: "Home Measurement Challenge", hi: "घरेलू मापन चुनौती", mr: "घरगुती मोजमाप आव्हान" },
        desc: { 
          en: "Measure 5 different household items (e.g. table, book) using a handspan or scale. Note their dimensions.",
          hi: "हाथ या स्केल का उपयोग करके 5 अलग-अलग घरेलू सामानों को मापें। उनके आकार नोट करें।",
          mr: "हात किंवा पट्टी वापरून ५ वेगवेगळ्या घरगुती वस्तू मोजा. त्यांचे आकार नोंदवा."
        },
        status: "not_started", // not_started, pending, approved
        evidence: null
      },
      {
        id: "m-filter",
        title: { en: "Build a Simple Water Filter", hi: "एक सरल जल फ़िल्टर बनाएं", mr: "एक साधा पाणी फिल्टर तयार करा" },
        desc: {
          en: "Use clean sand, gravel, and a plastic bottle to filter muddy water. Watch the filtration layers process!",
          hi: "मटमैले पानी को साफ करने के लिए रेत, कंकड़ और प्लास्टिक की बोतल का उपयोग करें।",
          mr: "गढूळ पाणी फिल्टर करण्यासाठी वाळू, खडी आणि प्लास्टिकच्या बाटलीचा वापर करा."
        },
        status: "not_started",
        evidence: null
      }
    ];
  });

  const [assignedTasks, setAssignedTasks] = useState(() => {
    const saved = localStorage.getItem('sq_assigned_tasks');
    return saved ? JSON.parse(saved) : [
      { id: "task-1", topic: "science-light", title: "Light & Angles of Reflection", dueDate: "2026-06-28", completed: false }
    ];
  });

  const [parentGoal, setParentGoal] = useState(() => {
    return localStorage.getItem('sq_parent_goal') || '50';
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('sq_notifications');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Rahul completed the 'Visualizing Fractions' module!", time: "2 hours ago" },
      { id: 2, text: "Rahul unlocked the 'First Steps' badge!", time: "1 day ago" }
    ];
  });

  const [leaderboard, setLeaderboard] = useState(() => {
    const saved = localStorage.getItem('sq_leaderboard');
    return saved ? JSON.parse(saved) : initialLeaderboard;
  });

  const [lang, setLang] = useState(() => {
    return localStorage.getItem('sq_lang') || 'en';
  });

  // Sync state to local storage
  useEffect(() => {
    if (user) {
      localStorage.setItem('sq_user', JSON.stringify(user));
      // update language based on user preferences
      setLang(user.lang);
    } else {
      localStorage.removeItem('sq_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('sq_persona', persona);
  }, [persona]);

  useEffect(() => {
    localStorage.setItem('sq_xp', xp.toString());
    // Update Rahul's points in mock leaderboard
    setLeaderboard(prev => {
      const updated = prev.map(student => {
        if (student.current) {
          const currentLevel = xp >= 500 ? "Scientist" : xp >= 350 ? "Innovator" : xp >= 150 ? "Explorer" : "Beginner";
          return { ...student, points: xp, level: currentLevel, name: user ? `${user.name} (You)` : "Rahul (You)" };
        }
        return student;
      });
      // Resort leaderboard based on points
      const sorted = [...updated].sort((a, b) => b.points - a.points);
      // Re-assign ranks
      return sorted.map((s, idx) => ({ ...s, rank: idx + 1 }));
    });
  }, [xp, user]);

  useEffect(() => {
    localStorage.setItem('sq_coins', coins.toString());
  }, [coins]);

  useEffect(() => {
    localStorage.setItem('sq_streak', streak.toString());
  }, [streak]);

  useEffect(() => {
    localStorage.setItem('sq_completed_lessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem('sq_badges', JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem('sq_missions', JSON.stringify(missions));
  }, [missions]);

  useEffect(() => {
    localStorage.setItem('sq_assigned_tasks', JSON.stringify(assignedTasks));
  }, [assignedTasks]);

  useEffect(() => {
    localStorage.setItem('sq_parent_goal', parentGoal);
  }, [parentGoal]);

  useEffect(() => {
    localStorage.setItem('sq_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('sq_leaderboard', JSON.stringify(leaderboard));
  }, [leaderboard]);

  useEffect(() => {
    localStorage.setItem('sq_lang', lang);
    if (user && user.lang !== lang) {
      setUser(prev => ({ ...prev, lang }));
    }
  }, [lang]);

  // Actions
  const loginUser = (name, mobile, selectedClass, selectedLang) => {
    setUser({ name, mobile, class: selectedClass, lang: selectedLang });
    setPersona('student');
    setLang(selectedLang);
  };

  const logoutUser = () => {
    setUser(null);
    setPersona('student');
    setXp(240);
    setCoins(40);
    setStreak(4);
    setCompletedLessons([]);
    setBadges(['first_steps']);
    localStorage.clear();
  };

  const addNotification = (text) => {
    setNotifications(prev => [
      { id: Date.now(), text, time: "Just now" },
      ...prev
    ]);
  };

  const completeLesson = (lessonId, pointsEarned, coinsEarned) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => [...prev, lessonId]);
      
      const newXp = xp + pointsEarned;
      const newCoins = coins + coinsEarned;
      
      setXp(newXp);
      setCoins(newCoins);
      
      // Update assigned task if it matches this lesson
      setAssignedTasks(prev => 
        prev.map(task => task.topic === lessonId ? { ...task, completed: true } : task)
      );

      // Check level upgrades & award badges
      const newBadges = [...badges];
      let newMilestoneText = "";
      
      if (newXp >= 350 && !badges.includes('innovator_badge')) {
        newBadges.push('innovator_badge');
        newMilestoneText = `Rahul unlocked the 'Innovator' Badge!`;
      } else if (newXp >= 150 && !badges.includes('explorer_badge')) {
        newBadges.push('explorer_badge');
        newMilestoneText = `Rahul unlocked the 'Explorer' Badge!`;
      }

      if (completedLessons.length + 1 >= 3 && !badges.includes('stem_champion')) {
        newBadges.push('stem_champion');
        newMilestoneText = newMilestoneText 
          ? `${newMilestoneText} and became a 'STEM Champion'!`
          : `Rahul unlocked the 'STEM Champion' Badge!`;
      }

      if (newBadges.length > badges.length) {
        setBadges(newBadges);
      }

      // Add parent notifications
      const lessonObj = mockLessons.find(l => l.id === lessonId);
      const lessonTitle = lessonObj ? lessonObj.title.en : lessonId;
      addNotification(`Rahul completed the lesson '${lessonTitle}' and earned ${pointsEarned} XP!`);
      if (newMilestoneText) {
        addNotification(newMilestoneText);
      }
    }
  };

  const submitMissionEvidence = (missionId, evidence) => {
    setMissions(prev => 
      prev.map(mission => {
        if (mission.id === missionId) {
          return { ...mission, status: 'pending', evidence };
        }
        return mission;
      })
    );

    // Auto-approve after 5 seconds to simulate a teacher checking and approving!
    setTimeout(() => {
      setMissions(prev => 
        prev.map(mission => {
          if (mission.id === missionId && mission.status === 'pending') {
            setCoins(c => c + 50);
            addNotification(`Rahul's experiment submission for '${mission.title.en}' was APPROVED!`);
            return { ...mission, status: 'approved' };
          }
          return mission;
        })
      );
    }, 5000);
  };

  const assignTaskToClass = (topic, dueDate) => {
    const lessonObj = mockLessons.find(l => l.id === topic);
    const title = lessonObj ? lessonObj.title.en : topic;
    const newTask = {
      id: `task-${Date.now()}`,
      topic,
      title,
      dueDate,
      completed: false
    };
    setAssignedTasks(prev => [newTask, ...prev]);
    addNotification(`Teacher Mrs. Patil assigned a new task: '${title}' due by ${dueDate}.`);
  };

  // Helper to translate labels
  const t = (key) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  // Compute Current Student Level Label
  const getStudentLevel = () => {
    if (xp >= 500) return { label: t('levelScientist') || 'Scientist', minXp: 500, maxXp: 1000, percentage: Math.min(((xp - 500) / 500) * 100, 100) };
    if (xp >= 350) return { label: t('levelInnovator') || 'Innovator', minXp: 350, maxXp: 500, percentage: ((xp - 350) / 150) * 100 };
    if (xp >= 150) return { label: t('levelExplorer') || 'Explorer', minXp: 150, maxXp: 350, percentage: ((xp - 150) / 200) * 100 };
    return { label: t('levelBeginner') || 'Beginner', minXp: 0, maxXp: 150, percentage: (xp / 150) * 100 };
  };

  return (
    <AppContext.Provider value={{
      user,
      persona,
      setPersona,
      xp,
      setXp,
      coins,
      setCoins,
      streak,
      setStreak,
      completedLessons,
      badges,
      missions,
      assignedTasks,
      parentGoal,
      setParentGoal,
      notifications,
      leaderboard,
      lang,
      setLang,
      loginUser,
      logoutUser,
      completeLesson,
      submitMissionEvidence,
      assignTaskToClass,
      t,
      getStudentLevel
    }}>
      {children}
    </AppContext.Provider>
  );
};
