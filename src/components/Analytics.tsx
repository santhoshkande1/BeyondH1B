"use client";
import React, { useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { ParsedProfile } from '@/app/actions/analyzeResume';

interface AnalyticsProps {
  parsedProfile: ParsedProfile | null;
}

export default function Analytics({ parsedProfile }: AnalyticsProps) {
  const [activeActionTab, setActiveActionTab] = useState<'gap' | 'partial' | 'strong'>('gap');

  const data = parsedProfile 
    ? parsedProfile.criteria.map(c => ({
        subject: c.name,
        A: c.score,
        fullMark: 100
      }))
    : [];

  const criteriaList = parsedProfile ? parsedProfile.criteria : [];
  
  const gaps = criteriaList.filter(c => c.status === 'gap');
  const partials = criteriaList.filter(c => c.status === 'partial');
  const strengths = criteriaList.filter(c => c.status === 'strong');

  const displayedCriteria = criteriaList.filter(c => c.status === activeActionTab);

  if (!parsedProfile) {
    return (
      <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center', paddingTop: 100 }}>
        <h1 style={{ fontSize: 32, marginBottom: 12 }}>Analytics Engine</h1>
        <p style={{ color: 'var(--text-muted)' }}>Please upload your resume in the Profile Intake tab to generate your analytics.</p>
      </div>
    );
  }

  const primaryPathway = parsedProfile.eb1aReadiness > 60 ? "EB-1A Recommended" : "O-1A Recommended";
  const pathwayColor = parsedProfile.eb1aReadiness > 60 ? "var(--secondary)" : "var(--primary)";

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      
      {/* HEADER */}
      <div style={{ marginBottom: 40, textAlign: 'center' }}>
        <h1 style={{ fontSize: 36, marginBottom: 12, fontFamily: 'Outfit, sans-serif' }}>Evaluation Report</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 16 }}>
          A holistic AI evaluation of your profile's strength for US extraordinary ability visas.
        </p>
      </div>

      {/* SUMMARY CARDS (Top Row) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 20 }}>
        
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Criteria Met</span>
          <div style={{ fontSize: 42, fontWeight: 800, fontFamily: 'Outfit, sans-serif', color: '#fff', textShadow: '0 0 20px rgba(255,255,255,0.2)' }}>
            {parsedProfile.criteriaMet} <span style={{ fontSize: 24, color: 'rgba(255,255,255,0.3)' }}>/ 8</span>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Estimated Peer Percentile</span>
          <div style={{ fontSize: 42, fontWeight: 800, fontFamily: 'Outfit, sans-serif', color: 'var(--primary)', textShadow: '0 0 20px rgba(0,240,255,0.3)' }}>
            Top {100 - parsedProfile.percentile}%
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Estimated Timeline</span>
          <div style={{ fontSize: 28, fontWeight: 700, fontFamily: 'Outfit, sans-serif', color: '#fff', textAlign: 'center' }}>
            {parsedProfile.estimatedTimeline}
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Primary Pathway</span>
          <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'Outfit, sans-serif', color: pathwayColor, textAlign: 'center' }}>
            {primaryPathway}
          </div>
        </div>

      </div>

      {/* MIDDLE ROW: READINESS BARS + RADAR CHART */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 40 }}>
        
        {/* Readiness Bars */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 40, justifyContent: 'center', padding: 40 }}>
          
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: 18, fontWeight: 600 }}>O-1A Suitability</span>
              <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>{parsedProfile.o1aReadiness}%</span>
            </div>
            <div style={{ width: '100%', height: 12, background: 'rgba(255,255,255,0.05)', borderRadius: 10, overflow: 'hidden' }}>
              <div style={{ width: `${parsedProfile.o1aReadiness}%`, height: '100%', background: 'linear-gradient(90deg, transparent, var(--primary))', borderRadius: 10, transition: 'width 1s ease' }} />
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 12 }}>Indicates your likelihood of approval for an O-1A non-immigrant visa if you applied today.</p>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: 18, fontWeight: 600 }}>EB-1A Suitability</span>
              <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--secondary)' }}>{parsedProfile.eb1aReadiness}%</span>
            </div>
            <div style={{ width: '100%', height: 12, background: 'rgba(255,255,255,0.05)', borderRadius: 10, overflow: 'hidden' }}>
              <div style={{ width: `${parsedProfile.eb1aReadiness}%`, height: '100%', background: 'linear-gradient(90deg, transparent, var(--secondary))', borderRadius: 10, transition: 'width 1s ease' }} />
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 12 }}>Indicates your likelihood of approval for the EB-1A green card, which has a significantly higher burden of proof.</p>
          </div>

        </div>

        {/* Radar Chart */}
        <div className="card" style={{ height: 400 }}>
          <h2 style={{ fontSize: 18, marginBottom: 10, textAlign: 'center', fontWeight: 600 }}>Criteria Distribution</h2>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="65%" data={data}>
              <PolarGrid stroke="rgba(255,255,255,0.05)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'transparent' }} axisLine={false} />
              <Radar name="Profile Match" dataKey="A" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.4} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(5, 8, 20, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: 'var(--text-main)', backdropFilter: 'blur(10px)' }}
                itemStyle={{ color: 'var(--primary)', fontWeight: 'bold' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* BOTTOM ROW: TABBED ACTION PLAN */}
      <div style={{ marginBottom: 40 }}>
        
        {/* Action Plan Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 24 }}>
          <button 
            onClick={() => setActiveActionTab('gap')}
            style={{ 
              backgroundColor: activeActionTab === 'gap' ? 'rgba(239, 68, 68, 0.1)' : 'transparent',
              border: `1px solid ${activeActionTab === 'gap' ? 'var(--danger)' : 'rgba(255,255,255,0.1)'}`,
              color: activeActionTab === 'gap' ? 'var(--danger)' : 'var(--text-muted)',
              padding: '10px 20px', borderRadius: 30, fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s'
            }}
          >
            Critical Gaps ({gaps.length})
          </button>
          
          <button 
            onClick={() => setActiveActionTab('partial')}
            style={{ 
              backgroundColor: activeActionTab === 'partial' ? 'rgba(245, 158, 11, 0.1)' : 'transparent',
              border: `1px solid ${activeActionTab === 'partial' ? '#f59e0b' : 'rgba(255,255,255,0.1)'}`,
              color: activeActionTab === 'partial' ? '#f59e0b' : 'var(--text-muted)',
              padding: '10px 20px', borderRadius: 30, fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s'
            }}
          >
            Needs Polish ({partials.length})
          </button>
          
          <button 
            onClick={() => setActiveActionTab('strong')}
            style={{ 
              backgroundColor: activeActionTab === 'strong' ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
              border: `1px solid ${activeActionTab === 'strong' ? 'var(--success)' : 'rgba(255,255,255,0.1)'}`,
              color: activeActionTab === 'strong' ? 'var(--success)' : 'var(--text-muted)',
              padding: '10px 20px', borderRadius: 30, fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s'
            }}
          >
            Profile Strengths ({strengths.length})
          </button>
        </div>

        {/* Action Plan Content Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {displayedCriteria.map((evalData, idx) => {
            const criterionName = evalData.name;
            let icon = <CheckCircle color="var(--success)" size={20} />;
            let borderColor = 'rgba(16, 185, 129, 0.2)';
            
            if (evalData.status === 'gap') {
              icon = <AlertCircle color="var(--danger)" size={20} />;
              borderColor = 'rgba(239, 68, 68, 0.2)';
            } else if (evalData.status === 'partial') {
              icon = <AlertCircle color="#f59e0b" size={20} />;
              borderColor = 'rgba(245, 158, 11, 0.2)';
            }

            return (
              <div 
                key={idx} 
                className="card" 
                style={{ 
                  padding: 24, 
                  border: `1px solid ${borderColor}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {icon}
                    <h3 style={{ fontSize: 16, margin: 0, color: '#fff', fontWeight: 600 }}>{criterionName}</h3>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#fff', backgroundColor: 'rgba(255,255,255,0.1)', padding: '4px 10px', borderRadius: 20 }}>
                    {evalData.score}%
                  </span>
                </div>
                
                <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', padding: 16, borderRadius: 8, border: '1px solid rgba(255, 255, 255, 0.05)', flex: 1 }}>
                  <h4 style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, marginTop: 0, textTransform: 'uppercase', letterSpacing: 1 }}>
                    {evalData.status === 'strong' ? 'AI Assessment' : 'Mitigation Strategy'}
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                    {evalData.note}
                  </p>
                </div>
              </div>
            );
          })}
          
          {displayedCriteria.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 40, border: '1px dashed rgba(255,255,255,0.1)', borderRadius: 12 }}>
              <p style={{ color: 'var(--text-muted)' }}>No items in this category.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
