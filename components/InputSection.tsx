import React from 'react';
import { Send, Sparkles } from 'lucide-react';
import { AuditStatus } from '../types';

interface InputSectionProps {
  content: string;
  setContent: (content: string) => void;
  onAudit: () => void;
  status: AuditStatus;
}

const InputSection: React.FC<InputSectionProps> = ({ content, setContent, onAudit, status }) => {
  const isAnalyzing = status === AuditStatus.ANALYZING;

  const handlePreFill = () => {
    setContent("Attention all coffee lovers! ☕️ Our new 'Vibe Coffee' blend is the perfect pick-me-up. Made for busy professionals who need to power through their day. Get yours now and join the elite club of high-achievers! #CoffeeLife #ProductivityHacks #EliteStatus");
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Content to Analyze</h2>
        <button
          onClick={handlePreFill}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 transition-colors"
          disabled={isAnalyzing}
        >
          <Sparkles className="w-4 h-4" />
          Try Example
        </button>
      </div>
      
      <div className="relative">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Paste your marketing copy here..."
          className="w-full h-48 p-4 text-slate-700 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all placeholder:text-slate-400 text-base"
          disabled={isAnalyzing}
        />
        <div className="absolute bottom-4 right-4 text-xs text-slate-400 pointer-events-none">
          {content.length} characters
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={onAudit}
          disabled={!content.trim() || isAnalyzing}
          className={`
            flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-all shadow-md
            ${!content.trim() || isAnalyzing 
              ? 'bg-slate-300 cursor-not-allowed shadow-none' 
              : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg active:scale-95'}
          `}
        >
          {isAnalyzing ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Auditing...
            </>
          ) : (
            <>
              Run Audit
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InputSection;