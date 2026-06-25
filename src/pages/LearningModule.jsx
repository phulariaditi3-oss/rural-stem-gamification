import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { X, ArrowLeft, ArrowRight, Lightbulb, HelpCircle } from 'lucide-react';
import QuizModal from '../components/QuizModal';

export default function LearningModule({ lesson, onClose }) {
  const { lang, t } = useContext(AppContext);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);

  // Interactive states
  // 1. Pizza fraction states
  const [pizzaNum, setPizzaNum] = useState(2);
  const [pizzaDen, setPizzaDen] = useState(4);

  // 2. Mirror states
  const [mirrorAngle, setMirrorAngle] = useState(45);

  // 3. Logic Gate states
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(false);
  const [gateType, setGateType] = useState('AND');

  // 4. Lever states
  const [effortDistance, setEffortDistance] = useState(4);

  if (!lesson) return null;

  const currentSlide = lesson.slides[currentSlideIndex];
  const totalSlides = lesson.slides.length;

  const handleNextSlide = () => {
    if (currentSlideIndex + 1 < totalSlides) {
      setCurrentSlideIndex(prev => prev + 1);
    } else {
      setShowQuiz(true);
    }
  };

  const handlePrevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  // Helper to render Pizza SVG slices
  const renderPizzaSlices = () => {
    const slices = [];
    const radius = 80;
    const center = 90;
    
    for (let i = 0; i < pizzaDen; i++) {
      const angleStart = (i * 360) / pizzaDen;
      const angleEnd = ((i + 1) * 360) / pizzaDen;
      
      // Calculate coordinates
      const x1 = center + radius * Math.cos((angleStart - 90) * Math.PI / 180);
      const y1 = center + radius * Math.sin((angleStart - 90) * Math.PI / 180);
      const x2 = center + radius * Math.cos((angleEnd - 90) * Math.PI / 180);
      const y2 = center + radius * Math.sin((angleEnd - 90) * Math.PI / 180);
      
      const largeArc = 360 / pizzaDen > 180 ? 1 : 0;
      
      // Draw slice path
      const pathData = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
      const isFilled = i < pizzaNum;

      slices.push(
        <path
          key={i}
          d={pathData}
          fill={isFilled ? "rgba(99, 102, 241, 0.75)" : "rgba(255, 255, 255, 0.05)"}
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="1.5"
          style={{ transition: 'fill 0.3s ease' }}
        />
      );
    }
    return slices;
  };

  // Logic Gate Solver
  const getLogicGateResult = () => {
    if (gateType === 'AND') return inputA && inputB;
    if (gateType === 'OR') return inputA || inputB;
    return false;
  };

  // Lever balance torque calculate
  const getLeverTiltAngle = () => {
    // Torque = Force * Distance.
    // Left Torque = 100 * 2 = 200
    // Right Torque = Effort * Distance. Let's assume Effort is fixed at 50 units.
    // Right Torque = 50 * effortDistance.
    // If effortDistance is 4, Right Torque = 50 * 4 = 200. (Balanced!)
    const leftTorque = 200;
    const rightTorque = 50 * effortDistance;
    
    if (leftTorque === rightTorque) return 0;
    return leftTorque > rightTorque ? -8 : 8; // degrees tilt
  };

  return (
    <div className="learning-module-page">
      
      {showQuiz ? (
        <QuizModal lesson={lesson} onClose={onClose} />
      ) : (
        <div className="learning-layout">
          
          {/* Left Hand Player */}
          <div className="glass-panel lesson-player">
            
            <div className="slide-header">
              <div>
                <span className="card-subject-tag badge-cyan">{t(lesson.subject)}</span>
                <h3 style={{ marginTop: '4px' }}>{lesson.title[lang] || lesson.title.en}</h3>
              </div>
              <button className="btn-close-lesson" onClick={onClose} aria-label="Close Lesson">
                <X size={22} />
              </button>
            </div>

            <div className="slide-body">
              <h2>{currentSlide.title[lang] || currentSlide.title.en}</h2>
              <p>{currentSlide.content[lang] || currentSlide.content.en}</p>
            </div>

            <div className="slide-footer">
              <button 
                className="btn-secondary" 
                onClick={handlePrevSlide} 
                disabled={currentSlideIndex === 0}
                style={{ padding: '10px 18px' }}
              >
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>

              <span className="step-indicator">
                {currentSlideIndex + 1} / {totalSlides}
              </span>

              <button 
                className="btn-primary animate-pulse-glow" 
                onClick={handleNextSlide}
                style={{ padding: '10px 18px' }}
              >
                <span>{currentSlideIndex + 1 === totalSlides ? "Start Quiz" : "Next"}</span>
                <ArrowRight size={16} />
              </button>
            </div>

          </div>

          {/* Right Hand Sidebar (Interactive Simulation) */}
          <div className="lesson-sidebar">
            <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <span className="interactive-panel-title">🔬 STEM Laboratory</span>
              
              <div className="interactive-simulation-box">
                
                {/* 1. FRACTION PIZZA SIMULATION */}
                {currentSlide.interactiveType === 'fraction-pizza' && (
                  <div className="pizza-container">
                    <div className="pizza-svg-wrapper">
                      <svg width="180" height="180" viewBox="0 0 180 180">
                        {/* Pizza background shadow */}
                        <circle cx="90" cy="90" r="82" fill="rgba(0,0,0,0.5)" />
                        {/* Pizza Slices */}
                        {renderPizzaSlices()}
                      </svg>
                    </div>

                    <div className="pizza-fraction-text">
                      {pizzaNum} / {pizzaDen}
                      <span style={{ fontSize: '1.1rem', display: 'block', color: 'var(--color-secondary)' }}>
                        = {Math.round((pizzaNum / pizzaDen) * 100)}%
                      </span>
                    </div>

                    <div className="fraction-controls">
                      <div className="fraction-control-group">
                        <label>Numerator (Parts)</label>
                        <div className="fraction-btn-row">
                          <button 
                            className="btn-circle-small"
                            onClick={() => setPizzaNum(prev => Math.max(1, prev - 1))}
                          >-</button>
                          <span className="fraction-value">{pizzaNum}</span>
                          <button 
                            className="btn-circle-small"
                            onClick={() => setPizzaNum(prev => Math.min(pizzaDen, prev + 1))}
                          >+</button>
                        </div>
                      </div>

                      <div className="fraction-control-group">
                        <label>Denominator (Total)</label>
                        <div className="fraction-btn-row">
                          <button 
                            className="btn-circle-small"
                            onClick={() => setPizzaDen(prev => {
                              const newDen = Math.max(2, prev - 1);
                              if (pizzaNum > newDen) setPizzaNum(newDen);
                              return newDen;
                            })}
                          >-</button>
                          <span className="fraction-value">{pizzaDen}</span>
                          <button 
                            className="btn-circle-small"
                            onClick={() => setPizzaDen(prev => Math.min(10, prev + 1))}
                          >+</button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. MIRROR ANGLE SIMULATION */}
                {currentSlide.interactiveType === 'mirror-angle' && (
                  <div className="mirror-container">
                    <div className="mirror-laser-box">
                      <svg width="100%" height="180">
                        {/* Laser source indicator */}
                        <circle cx="20" cy="30" r="6" fill="var(--color-danger)" />
                        <text x="32" y="34" fill="var(--text-muted)" fontSize="10">Laser</text>
                        
                        {/* Incident laser beam */}
                        <line 
                          x1="20" y1="30" 
                          x2="150" y2="172" 
                          stroke="red" 
                          strokeWidth="3"
                          style={{ filter: 'drop-shadow(0 0 4px red)' }}
                        />

                        {/* Mirror center normal dashed line */}
                        <line 
                          x1="150" y1="30" 
                          x2="150" y2="172" 
                          stroke="rgba(255,255,255,0.2)" 
                          strokeWidth="2" 
                          strokeDasharray="4"
                        />

                        {/* Reflected laser beam */}
                        {/* Dynamic endpoint based on angle. Mirror point is (150, 172) */}
                        {/* Incoming hits at roughly 45 degrees angle from left. (150-20=130 width, 172-30=142 height) */}
                        {/* Reflected angle equal. End coordinates mirrored symmetrically */}
                        <line 
                          x1="150" y1="172" 
                          x2={150 + 130 * (mirrorAngle / 45)} 
                          y2="30" 
                          stroke="#10b981" 
                          strokeWidth="3"
                          style={{ filter: 'drop-shadow(0 0 4px #10b981)' }}
                        />

                        <text x="135" y="120" fill="var(--text-muted)" fontSize="10">Angle: {mirrorAngle}°</text>
                      </svg>
                      <div className="mirror-surface"></div>
                    </div>

                    <div className="angle-slider-container">
                      <div className="slider-labels">
                        <span>Incident angle: {mirrorAngle}°</span>
                        <span>Reflection angle: {mirrorAngle}°</span>
                      </div>
                      <input 
                        type="range" 
                        min="15" 
                        max="75" 
                        value={mirrorAngle} 
                        onChange={(e) => setMirrorAngle(parseInt(e.target.value, 10))}
                        className="interactive-slider"
                      />
                    </div>
                  </div>
                )}

                {/* 3. LOGIC GATES PLAYGROUND */}
                {currentSlide.interactiveType === 'logic-gates' && (
                  <div className="logic-container">
                    <div style={{ display: 'flex', gap: '8px', alignSelf: 'flex-start', alignItems: 'center' }}>
                      <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>Choose Logic Gate:</label>
                      <select 
                        className="lang-select"
                        value={gateType} 
                        onChange={(e) => setGateType(e.target.value)}
                      >
                        <option value="AND">AND Gate</option>
                        <option value="OR">OR Gate</option>
                      </select>
                    </div>

                    <div className="gate-playground">
                      <div className="inputs-column">
                        <div className="input-node">
                          <button 
                            className={`node-btn ${inputA ? 'on' : ''}`}
                            onClick={() => setInputA(!inputA)}
                          ></button>
                          <span className="node-label">Input A: {inputA ? '1' : '0'}</span>
                        </div>
                        <div className="input-node">
                          <button 
                            className={`node-btn ${inputB ? 'on' : ''}`}
                            onClick={() => setInputB(!inputB)}
                          ></button>
                          <span className="node-label">Input B: {inputB ? '1' : '0'}</span>
                        </div>
                      </div>

                      <div className="gate-box-visual">
                        {gateType}
                      </div>

                      <div className="output-bulb-wrapper">
                        <Lightbulb 
                          size={40} 
                          className={`lightbulb-icon ${getLogicGateResult() ? 'active' : ''}`} 
                        />
                        <span className="node-label">Out: {getLogicGateResult() ? '1' : '0'}</span>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                      {gateType === 'AND' 
                        ? "Both inputs must be 1 to light the bulb." 
                        : "At least one input must be 1 to light the bulb."}
                    </p>
                  </div>
                )}

                {/* 4. LEVER BALANCING SEE-SAW */}
                {currentSlide.interactiveType === 'lever-balance' && (
                  <div className="lever-container">
                    <div className="lever-canvas">
                      <div className="fulcrum-triangle"></div>
                      
                      {/* Seesaw beam tilted dynamically */}
                      <div 
                        className="lever-beam"
                        style={{ transform: `rotate(${getLeverTiltAngle()}deg)` }}
                      >
                        {/* Fixed weight on Left side (load = 100 kg at distance 2) */}
                        {/* Seesaw center is at 50%. Distance 2 is roughly 20% left from center (so at 30% position) */}
                        <div className="beam-weight load" style={{ left: '15%' }}>
                          100g
                        </div>

                        {/* Adjustable weight on Right side. Distance ranges 1 to 5. Center is 50%. */}
                        {/* Right distance 4 is at 50% + 4*8% = 82% */}
                        <div className="beam-weight effort" style={{ left: `${50 + (effortDistance * 8.5)}%` }}>
                          50g
                        </div>
                      </div>
                    </div>

                    <div className="angle-slider-container">
                      <div className="slider-labels">
                        <span>Load distance: 2m</span>
                        <span>Effort distance: {effortDistance}m</span>
                      </div>
                      <input 
                        type="range" 
                        min="1" 
                        max="5" 
                        step="1"
                        value={effortDistance} 
                        onChange={(e) => setEffortDistance(parseInt(e.target.value, 10))}
                        className="interactive-slider"
                      />
                      <p style={{ fontSize: '0.85rem', color: 'var(--color-secondary)', fontWeight: 800, textAlign: 'center', marginTop: '4px' }}>
                        {effortDistance === 4 ? "⚖️ Perfect Balance! (100 * 2 = 50 * 4)" : "❌ Unbalanced Torques!"}
                      </p>
                    </div>
                  </div>
                )}

              </div>
              
              <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '12px', marginTop: '16px', display: 'flex', gap: '8px' }}>
                <HelpCircle size={18} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                  STEM Quest Lab lets you interact with physical models directly. Move the levers, adjust sliders, and toggle switches to visualize concepts.
                </span>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
