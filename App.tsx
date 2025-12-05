import React, { useState } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import ResultsSection from './components/ResultsSection';
import { auditContent } from './services/gemini';
import { AuditResult, AuditStatus } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [status, setStatus] = useState<AuditStatus>(AuditStatus.IDLE);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAudit = async () => {
    if (!content.trim()) return;

    setStatus(AuditStatus.ANALYZING);
    setError(null);
    setResult(null);

    try {
      const data = await auditContent(content);
      setResult(data);
      setStatus(AuditStatus.COMPLETED);
    } catch (err) {
      console.error(err);
      setError("An error occurred while communicating with the AI auditor. Please try again.");
      setStatus(AuditStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Intro / Context */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Ensure Your Marketing is Responsible</h2>
          <p className="text-lg text-slate-600">
            Verify your content aligns with safety, fairness, and neutrality standards before you publish.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Input */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <InputSection 
              content={content} 
              setContent={setContent} 
              onAudit={handleAudit} 
              status={status}
            />
            
            {status === AuditStatus.ERROR && (
              <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-900 text-sm">Audit Failed</h3>
                  <p className="text-red-700 text-sm mt-1">{error}</p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7">
             {status === AuditStatus.IDLE && (
               <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center h-full flex flex-col justify-center items-center text-slate-400 bg-white/50">
                 <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                   <ShieldCheckIconPlaceholder />
                 </div>
                 <p className="font-medium text-lg text-slate-500">Ready to audit</p>
                 <p className="text-sm">Enter your content on the left to begin the analysis.</p>
               </div>
             )}

             {status === AuditStatus.ANALYZING && (
               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
                  <div className="inline-block relative w-20 h-20 mb-6">
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-100 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Analyzing Content</h3>
                  <p className="text-slate-500 animate-pulse">Checking against responsible AI principles...</p>
               </div>
             )}

             {status === AuditStatus.COMPLETED && result && (
               <ResultsSection result={result} />
             )}
          </div>
        </div>
      </main>
    </div>
  );
};

// Simple Icon component for the empty state to avoid extra deps in App.tsx
const ShieldCheckIconPlaceholder = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);

export default App;