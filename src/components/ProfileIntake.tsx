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
        <h2 style={{ fontSize: 20, marginBottom: 20 }}>Document Upload</h2>
        
        <div className="file-drop-area">
          <input 
            type="file" 
            accept=".pdf,.txt,.docx,.doc"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
            id="file-upload"
          />
          <label htmlFor="file-upload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Upload size={40} color="var(--primary)" style={{ marginBottom: 16 }} />
            <span style={{ fontWeight: 600, fontSize: 18, marginBottom: 8, color: 'var(--primary)' }}>Click to upload Resume/CV</span>
            <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Accepts PDF, TXT, or DOCX up to 5MB</span>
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
