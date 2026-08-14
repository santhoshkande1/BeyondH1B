"use client";
import React from 'react';
import { User, PieChart, Target, Download, Check } from 'lucide-react';

interface TopNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function TopNav({ activeTab, setActiveTab }: TopNavProps) {
  const steps = [
    { id: "profile", label: "Intake", icon: <User size={16} /> },
    { id: "analytics", label: "Evaluation Report", icon: <PieChart size={16} /> },
    { id: "export", label: "Summary", icon: <Download size={16} /> },
  ];

  const activeIndex = steps.findIndex(s => s.id === activeTab);

  return (
    <nav className="top-nav-bar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14,
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 25px rgba(0,240,255,0.5)',
          border: '2px solid rgba(255, 255, 255, 0.4)',
          transform: 'rotate(-5deg)'
        }}>
          <span style={{ color: '#000', fontWeight: 900, fontSize: 26, transform: 'rotate(5deg)' }}>B</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 800, color: '#fff', letterSpacing: 1, fontSize: 24, fontFamily: 'Outfit, sans-serif' }}>Beyond H1B</span>
          <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>O-1A / EB-1A Engine</span>
        </div>
      </div>

      <div className="nav-steps">
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          const isPast = index < activeIndex;

          return (
            <React.Fragment key={step.id}>
              <button
                className={`nav-step ${isActive ? 'active' : ''} ${isPast ? 'past' : ''}`}
                onClick={() => setActiveTab(step.id)}
              >
                <div className="step-icon-circle">
                  {isPast ? <Check size={16} strokeWidth={3} /> : step.icon}
                </div>
                <span className="step-label">{step.label}</span>
              </button>
              {index < steps.length - 1 && (
                <div className={`step-connector ${isPast ? 'connected' : ''}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
}
