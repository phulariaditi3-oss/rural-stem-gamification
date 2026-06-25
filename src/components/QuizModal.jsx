import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Check, X, Award, ArrowRight } from 'lucide-react';

export default function QuizModal({ lesson, onClose }) {
  const { lang, completeLesson, t } = useContext(AppContext);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [shakeCard, setShakeCard] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  
  if (!lesson || !lesson.quiz) return null;

  const currentQuestion = lesson.quiz[currentQuestionIndex];
  const totalQuestions = lesson.quiz.length;

  const handleOptionClick = (optionIdx) => {
    if (isAnswered) return;
    
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    if (optionIdx !== currentQuestion.correctAnswer) {
      // Trigger card shake on incorrect answer
      setShakeCard(true);
      setTimeout(() => setShakeCard(false), 300);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex + 1 < totalQuestions) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Finished all questions!
      setQuizFinished(true);
      // Reward the user
      completeLesson(lesson.id, lesson.xp, lesson.coins);
    }
  };

  return (
    <div className="quiz-overlay">
      <div className={`glass-panel quiz-card ${shakeCard ? 'animate-shake' : ''}`}>
        
        {!quizFinished ? (
          <>
            <div className="slide-header">
              <h3>{lesson.title[lang] || lesson.title.en} - Quiz</h3>
              <button className="btn-close-lesson" onClick={onClose} aria-label="Close Quiz">
                <X size={20} />
              </button>
            </div>

            {/* Progress bar */}
            <div className="quiz-progress-bar">
              <div 
                className="quiz-progress-fill" 
                style={{ width: `${((currentQuestionIndex) / totalQuestions) * 100}%` }}
              ></div>
            </div>

            <div className="quiz-question">
              <strong>Question {currentQuestionIndex + 1} of {totalQuestions}:</strong>
              <p style={{ marginTop: '8px' }}>{currentQuestion.question[lang] || currentQuestion.question.en}</p>
            </div>

            <div className="quiz-options">
              {(currentQuestion.options[lang] || currentQuestion.options.en).map((option, idx) => {
                let btnClass = "";
                if (isAnswered) {
                  if (idx === currentQuestion.correctAnswer) {
                    btnClass = "correct";
                  } else if (idx === selectedOption) {
                    btnClass = "wrong";
                  }
                }

                return (
                  <button
                    key={idx}
                    className={`quiz-option-btn ${btnClass}`}
                    disabled={isAnswered}
                    onClick={() => handleOptionClick(idx)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="feedback-explanation animate-pop">
                <strong>
                  {selectedOption === currentQuestion.correctAnswer 
                    ? "✨ Correct!" 
                    : "❌ Try Again!"
                  }
                </strong>
                <p>{currentQuestion.explanation[lang] || currentQuestion.explanation.en}</p>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                className="btn-primary" 
                disabled={!isAnswered}
                onClick={handleNext}
              >
                <span>{currentQuestionIndex + 1 === totalQuestions ? t('completeBtn') : t('continueBtn')}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </>
        ) : (
          <div className="quiz-success-view animate-pop">
            <div className="success-trophy">🏆</div>
            <h2>{t('quizCompleted')}</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
              You successfully mastered: {lesson.title[lang] || lesson.title.en}
            </p>

            <div className="earned-rewards-row">
              <div className="earned-reward-card">
                <Award size={28} className="text-muted" style={{ color: 'var(--color-primary)' }} />
                <span>{t('xp')}</span>
                <p style={{ color: '#a5b4fc' }}>+{lesson.xp}</p>
              </div>
              <div className="earned-reward-card">
                <Award size={28} className="text-muted" style={{ color: 'var(--color-warning)' }} />
                <span>{t('coins')}</span>
                <p style={{ color: '#fde047' }}>+{lesson.coins}</p>
              </div>
            </div>

            <button className="btn-primary" onClick={onClose} style={{ width: '100%', justifyContent: 'center' }}>
              Back to Dashboard
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
