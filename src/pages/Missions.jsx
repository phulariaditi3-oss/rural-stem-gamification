import React, { useContext, useState, useRef, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { Camera, Check, Clock, Edit2 } from 'lucide-react';

export default function Missions() {
  const { lang, missions, submitMissionEvidence, t } = useContext(AppContext);
  const [activeCanvasMission, setActiveCanvasMission] = useState(null);
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const startDrawing = (e, missionId) => {
    setActiveCanvasMission(missionId);
    
    // Tiny delay to ensure canvas element is mounted
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      
      const rect = canvas.getBoundingClientRect();
      ctx.beginPath();
      // Adjust offset
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ctx.moveTo(x, y);
      setIsDrawing(true);
    }, 50);
  };

  const draw = (e) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleSubmit = (missionId) => {
    // Generate a simple dummy dataURL to simulate submitting an image
    let dataUrl = "mock-image-data";
    if (canvasRef.current && activeCanvasMission === missionId) {
      dataUrl = canvasRef.current.toDataURL();
    }
    
    submitMissionEvidence(missionId, dataUrl);
    setActiveCanvasMission(null);
  };

  return (
    <div className="missions-view">
      
      <div className="leaderboard-hero" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '3rem' }}>🔬</span>
        </div>
        <h1>{t('missionTitle')}</h1>
        <p>{t('missionSubtitle')}</p>
      </div>

      <div className="mission-list">
        {missions.map(mission => {
          const missionTitle = mission.title[lang] || mission.title.en;
          const missionDesc = mission.desc[lang] || mission.desc.en;
          
          return (
            <div key={mission.id} className="glass-panel mission-card">
              
              <div className="mission-details">
                <div>
                  <span className="card-subject-tag badge-cyan">Practical Challenge</span>
                  <h3>{missionTitle}</h3>
                  <p>{missionDesc}</p>
                </div>
                
                <div className="mission-rewards">
                  <span style={{ color: '#fde047' }}>🪙 Reward: 50 Coins</span>
                </div>
              </div>

              <div className="mission-action-panel">
                
                {mission.status === 'not_started' && (
                  <div className="evidence-uploader">
                    
                    {activeCanvasMission === mission.id ? (
                      <div>
                        <span className="evidence-label">{t('evidenceLabel')}</span>
                        <canvas
                          ref={canvasRef}
                          width="240"
                          height="120"
                          className="draw-canvas-mock"
                          style={{ border: '2px solid var(--color-secondary)', background: '#080516', cursor: 'crosshair', display: 'block', marginTop: '6px' }}
                          onMouseDown={(e) => {
                            const rect = e.target.getBoundingClientRect();
                            const ctx = e.target.getContext('2d');
                            ctx.beginPath();
                            ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
                            setIsDrawing(true);
                          }}
                          onMouseMove={(e) => {
                            if (!isDrawing) return;
                            const rect = e.target.getBoundingClientRect();
                            const ctx = e.target.getContext('2d');
                            ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
                            ctx.stroke();
                          }}
                          onMouseUp={stopDrawing}
                          onMouseLeave={stopDrawing}
                        />
                        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                          <button className="btn-secondary" onClick={handleClearCanvas} style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                            Clear
                          </button>
                          <button className="btn-primary" onClick={() => handleSubmit(mission.id)} style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                            Submit
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div 
                        className="draw-canvas-mock"
                        onClick={(e) => startDrawing(e, mission.id)}
                      >
                        <Edit2 size={16} style={{ marginRight: '6px' }} />
                        Draw/Sign Evidence
                      </div>
                    )}
                  </div>
                )}

                {mission.status === 'pending' && (
                  <div className="status-badge status-pending">
                    <Clock size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                    <span>{t('statusPending')}</span>
                  </div>
                )}

                {mission.status === 'approved' && (
                  <div className="status-badge status-approved">
                    <Check size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                    <span>{t('statusApproved')}</span>
                  </div>
                )}

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
