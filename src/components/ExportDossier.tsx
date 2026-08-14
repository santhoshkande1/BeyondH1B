"use client";
import React from 'react';
import { ParsedProfile } from '@/app/actions/analyzeResume';
import { UserInfo } from '@/app/page';
import { Printer, AlertCircle, ArrowRight } from 'lucide-react';

interface ExportDossierProps {
  parsedProfile: ParsedProfile | null;
  userInfo: UserInfo | null;
}

export default function ExportDossier({ parsedProfile, userInfo }: ExportDossierProps) {
  
  if (!parsedProfile || !userInfo) {
    return (
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', paddingTop: 100 }}>
        <h1 style={{ fontSize: 32, marginBottom: 12 }}>Executive Summary</h1>
        <p style={{ color: 'var(--text-muted)' }}>Please complete the Profile Intake tab to generate your dossier.</p>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const criteriaList = parsedProfile.criteria;
  // Sort by lowest score first to get the most critical gaps
  const topPriorityGaps = criteriaList
    .filter(data => data.status !== 'strong')
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);
    
  const primaryPathway = parsedProfile.eb1aReadiness > 60 ? "EB-1A Extraordinary Ability Green Card" : "O-1A Non-immigrant Visa";

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', paddingBottom: 60 }}>
      <div className="dossier-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
        <div>
          <h1 style={{ fontSize: 32, marginBottom: 8, fontFamily: 'Outfit, sans-serif' }}>Executive Summary</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 16 }}>Confidential Profile Evaluation & Strategy Report</p>
        </div>
        <button 
          onClick={handlePrint}
          className="print-button"
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 8, 
            padding: '12px 24px', 
            backgroundColor: '#fff', 
            color: '#000', 
            border: 'none', 
            borderRadius: 8, 
            fontWeight: 600, 
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(255,255,255,0.1)'
          }}
        >
          <Printer size={20} />
          Export to PDF
        </button>
      </div>

      <div className="dossier-content" style={{ backgroundColor: '#fff', borderRadius: 12, padding: '40px 60px', color: '#111', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
        
        {/* Letterhead Header */}
        <div style={{ borderBottom: '2px solid #000', paddingBottom: 24, marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h2 style={{ fontSize: 36, margin: '0 0 8px 0', color: '#000', fontFamily: 'Outfit, serif', letterSpacing: -0.5 }}>{userInfo.fullName || "Candidate"}</h2>
            <p style={{ fontSize: 18, color: '#444', margin: '0 0 4px 0' }}>{userInfo.jobTitle || "Professional"}</p>
            <p style={{ fontSize: 14, color: '#777', margin: 0 }}>{userInfo.email}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: 12, color: '#888', margin: '0 0 4px 0', textTransform: 'uppercase', letterSpacing: 1 }}>Evaluation Date</p>
            <p style={{ fontSize: 16, color: '#111', margin: 0, fontWeight: 600 }}>{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>

        {/* AI High-Level Metrics */}
        <div style={{ marginBottom: 40, backgroundColor: '#f8fafc', padding: 24, borderRadius: 8, border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: 14, color: '#64748b', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1, margin: '0 0 20px 0' }}>AI Evaluation Overview</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            <div>
              <p style={{ fontSize: 12, color: '#64748b', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Recommended Pathway</p>
              <p style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', margin: 0 }}>{primaryPathway}</p>
            </div>
            <div>
              <p style={{ fontSize: 12, color: '#64748b', margin: '0 0 4px 0', textTransform: 'uppercase' }}>O-1A Suitability</p>
              <p style={{ fontSize: 24, fontWeight: 800, color: '#3b82f6', margin: 0 }}>{parsedProfile.o1aReadiness}%</p>
            </div>
            <div>
              <p style={{ fontSize: 12, color: '#64748b', margin: '0 0 4px 0', textTransform: 'uppercase' }}>EB-1A Suitability</p>
              <p style={{ fontSize: 24, fontWeight: 800, color: '#8b5cf6', margin: 0 }}>{parsedProfile.eb1aReadiness}%</p>
            </div>
            <div>
              <p style={{ fontSize: 12, color: '#64748b', margin: '0 0 4px 0', textTransform: 'uppercase' }}>Est. Timeline</p>
              <p style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', margin: 0 }}>{parsedProfile.estimatedTimeline}</p>
            </div>
          </div>
        </div>

        {/* Executive Summary Paragraph */}
        <div style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, color: '#000', marginBottom: 12, fontWeight: 700 }}>Executive Summary</h3>
          <p style={{ lineHeight: 1.7, color: '#334155', fontSize: 16, margin: 0 }}>
            Based on a rigorous AI evaluation of the candidate's documentation against USCIS extraordinary ability standards, {userInfo.fullName || "the candidate"} currently satisfies <strong>{parsedProfile.criteriaMet} out of 8</strong> critical criteria. Placing in the estimated <strong>top {100 - parsedProfile.percentile}%</strong> of their peer group within the field of {userInfo.expertise || "their profession"}, the candidate demonstrates significant potential. The primary recommended immigration pathway is the <strong>{primaryPathway}</strong>.
          </p>
        </div>

        {/* Top 3 Priority Actions */}
        <div style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, color: '#000', marginBottom: 16, fontWeight: 700, borderBottom: '1px solid #e2e8f0', paddingBottom: 8 }}>Next Steps: Priority Action Plan</h3>
          
          {topPriorityGaps.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 20 }}>
              {topPriorityGaps.map((data, idx) => (
                <div key={data.name} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{ backgroundColor: '#fee2e2', color: '#ef4444', width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, flexShrink: 0 }}>
                    {idx + 1}
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: 16, color: '#0f172a', fontWeight: 600 }}>{data.name}</h4>
                    <p style={{ margin: 0, fontSize: 15, color: '#475569', lineHeight: 1.6 }}>
                      {data.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#10b981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
              <ArrowRight size={20} />
              Profile is exceptionally strong. Proceed with petition drafting.
            </p>
          )}
        </div>

        {/* Footer Disclaimer */}
        <div style={{ marginTop: 80, borderTop: '1px solid #e2e8f0', paddingTop: 24 }}>
          <p style={{ fontSize: 11, color: '#94a3b8', margin: 0, lineHeight: 1.5, textAlign: 'justify' }}>
            <strong>CONFIDENTIAL & PRIVILEGED:</strong> This dossier was generated by the Beyond H1B AI Strategy Engine. The information contained herein provides analytical skill mapping and educational guidance based on general interpretations of USCIS adjudicatory trends. It does <strong>NOT</strong> constitute official legal advice, nor does it guarantee visa approval. Candidates must consult with a licensed, qualified US immigration attorney to verify these findings and formally prepare a petition.
          </p>
        </div>

      </div>
    </div>
  );
}
