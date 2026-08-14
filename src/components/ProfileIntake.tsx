"use client";
import React, { useState } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { analyzeResume, ParsedProfile } from '@/app/actions/analyzeResume';

import { UserInfo } from '@/app/page';

interface ProfileIntakeProps {
  onAnalysisComplete?: (profile: ParsedProfile, userInfo: UserInfo) => void;
  isAnalyzing?: boolean;
  setIsAnalyzing?: (val: boolean) => void;
}

export default function ProfileIntake({ onAnalysisComplete, isAnalyzing, setIsAnalyzing }: ProfileIntakeProps) {
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  const [base64File, setBase64File] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("");
  
  // User Info State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [expertise, setExpertise] = useState("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setUploadedFileName(file.name);
      setMimeType(file.type || "text/plain");

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setBase64File(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!base64File) {
      setSaveStatus("Please upload a resume first.");
      setTimeout(() => setSaveStatus(""), 3000);
      return;
    }

    if (setIsAnalyzing) setIsAnalyzing(true);
    setSaveStatus("AI is analyzing your profile...");

    try {
      const result = await analyzeResume(base64File, mimeType);
      
      if ('error' in result) {
        setSaveStatus(result.error);
        if (setIsAnalyzing) setIsAnalyzing(false);
        return;
      }

      setSaveStatus("Analysis complete! Redirecting...");
      if (onAnalysisComplete) {
        setTimeout(() => {
           const finalUserInfo = {
             fullName: result.extractedUserInfo?.fullName || fullName,
             email: result.extractedUserInfo?.email || email,
             jobTitle: result.extractedUserInfo?.jobTitle || jobTitle,
             expertise: result.extractedUserInfo?.expertise || expertise
           };
           
           // Update local state so if they return to this tab, the fields are filled
           setFullName(finalUserInfo.fullName || "");
           setEmail(finalUserInfo.email || "");
           setJobTitle(finalUserInfo.jobTitle || "");
           setExpertise(finalUserInfo.expertise || "");

           onAnalysisComplete(result, finalUserInfo);
           if (setIsAnalyzing) setIsAnalyzing(false);
        }, 1000);
      }
    } catch (error) {
      setSaveStatus("An error occurred during analysis.");
      if (setIsAnalyzing) setIsAnalyzing(false);
    }
  };

  return (
    <div style={{ maxWidth: 900 }}>
      <div style={{ marginBottom: 40 }}>
        
        {/* AI Badge */}
        <div style={{ 
          display: 'inline-block', 
          background: 'linear-gradient(90deg, rgba(0,240,255,0.1), rgba(138,43,226,0.1))',
          border: '1px solid rgba(0, 240, 255, 0.3)',
          padding: '6px 16px',
          borderRadius: '20px',
          color: 'var(--primary)',
          fontSize: '14px',
          fontWeight: 600,
          marginBottom: '20px',
          boxShadow: '0 0 15px rgba(0,240,255,0.15)'
        }}>
          ✨ Powered by Google Gemini AI
        </div>

        <h1 style={{ fontSize: 32, marginBottom: 12 }}>Profile Intake & Analysis</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 16 }}>
          Our AI engine securely analyzes your profile against USCIS criteria to generate objective scores and actionable roadmaps. Fill out the details below to begin.
        </p>
      </div>
      
      <div className="card">
        <h2 style={{ fontSize: 20, marginBottom: 20 }}>1. Basic Information</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" placeholder="e.g. Jane Doe" value={fullName} onChange={e => setFullName(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" placeholder="jane.doe@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Current Job Title</label>
            <input type="text" className="form-input" placeholder="e.g. Senior Software Engineer" value={jobTitle} onChange={e => setJobTitle(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Field of Expertise</label>
            <input type="text" className="form-input" placeholder="e.g. Artificial Intelligence" value={expertise} onChange={e => setExpertise(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Years of Experience</label>
            <input type="number" className="form-input" defaultValue={0} min={0} />
          </div>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: 20, marginBottom: 24 }}>2. Confirm Professional Details</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div className="form-group">
            <label className="form-label">Current Visa Status</label>
            <select className="form-select">
              <option>H-1B</option>
              <option>L-1</option>
              <option>F-1 (OPT)</option>
              <option>O-1</option>
              <option>Other</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Peer-Reviewed Publications</label>
            <input type="number" className="form-input" defaultValue={0} min={0} />
          </div>

          <div className="form-group">
            <label className="form-label">Highest Degree Earned</label>
            <select className="form-select">
              <option>Ph.D.</option>
              <option>Master's (US)</option>
              <option>Master's (Foreign)</option>
              <option>Bachelor's (US)</option>
              <option>Bachelor's (Foreign)</option>
              <option>Other</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Total Citations</label>
            <input type="number" className="form-input" defaultValue={0} min={0} />
          </div>
        </div>

        <div className="form-group" style={{ marginTop: 12 }}>
          <label className="form-label">Current Salary Tier (USD)</label>
          <select className="form-select" style={{ width: '100%' }}>
            <option>Under $100k</option>
            <option>$100k - $150k</option>
            <option>$150k - $200k</option>
            <option>$200k - $250k</option>
            <option>$250k+</option>
          </select>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: 20, marginBottom: 20 }}>3. Document Upload</h2>
        
        <div className="file-drop-area">
          <input 
            type="file" 
            accept=".pdf,.txt" 
            onChange={handleFileUpload}
            style={{ display: 'none' }}
            id="file-upload"
          />
          <label htmlFor="file-upload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Upload size={40} color="var(--primary)" style={{ marginBottom: 16 }} />
            <span style={{ fontWeight: 600, fontSize: 18, marginBottom: 8, color: 'var(--primary)' }}>Click to upload Resume/CV</span>
            <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Accepts PDF or TXT up to 5MB</span>
          </label>
        </div>
        
        {uploadedFileName && (
          <div style={{ marginTop: 20, padding: 16, backgroundColor: 'rgba(0, 240, 255, 0.1)', border: '1px solid rgba(0, 240, 255, 0.3)', borderRadius: 12, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--primary)', boxShadow: '0 0 10px var(--primary)' }} />
            <strong>{uploadedFileName}</strong> loaded. Ready for AI Analysis!
          </div>
        )}
        
        <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 200 }}>
            <button className="btn-primary" onClick={handleSave} disabled={isAnalyzing}>
              {isAnalyzing ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <Loader2 className="animate-spin" size={18} />
                  Analyzing...
                </span>
              ) : "Analyze Profile"}
            </button>
          </div>
          {saveStatus && (
             <div style={{ color: 'var(--primary)', fontWeight: 500, fontSize: 14, textShadow: '0 0 10px rgba(0,240,255,0.3)' }}>{saveStatus}</div>
          )}
        </div>
      </div>
    </div>
  );
}
