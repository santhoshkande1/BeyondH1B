"use client";
import React, { useState } from "react";
import TopNav from "@/components/TopNav";
import ProfileIntake from "@/components/ProfileIntake";
import Analytics from "@/components/Analytics";
import ExportDossier from "@/components/ExportDossier";
import { ParsedProfile } from "@/app/actions/analyzeResume";

export interface UserInfo {
  fullName: string;
  email: string;
  jobTitle: string;
  expertise: string;
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("profile");
  const [parsedProfile, setParsedProfile] = useState<ParsedProfile | null>(null);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  return (
    <div className="dashboard-layout">
      <TopNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="main-content">
        {activeTab === "profile" && (
          <ProfileIntake 
            onAnalysisComplete={(profile, info) => {
              setParsedProfile(profile);
              setUserInfo(info);
              setActiveTab("analytics");
            }}
            isAnalyzing={isAnalyzing}
            setIsAnalyzing={setIsAnalyzing}
          />
        )}
        
        {activeTab === "analytics" && <Analytics parsedProfile={parsedProfile} />}
        
        {activeTab === "export" && <ExportDossier parsedProfile={parsedProfile} userInfo={userInfo} />}
      </main>
    </div>
  );
}
