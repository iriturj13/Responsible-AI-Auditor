import React from 'react';
import { CheckCircle, AlertTriangle, Info, ShieldAlert, RefreshCw, Copy } from 'lucide-react';
import { AuditResult } from '../types';

interface ResultsSectionProps {
  result: AuditResult;
}

const ResultsSection: React.FC<ResultsSectionProps> = ({ result }) => {
  const hasFindings = result.findings.length > 0;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result.revisedVersion);
  };

  const getCategoryIcon = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('harmful') || lower.includes('unsafe')) return <ShieldAlert className="w-5 h-5 text-red-500" />;
    if (lower.includes('misleading')) return <AlertTriangle className="w-5 h-5 text-amber-500" />;
    if (lower.includes('bias') || lower.includes('fairness')) return <Info className="w-5 h-5 text-blue-500" />;
    return <Info className="w-5 h-5 text-slate-500" />;
  };

  const getCategoryColor = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('harmful') || lower.includes('unsafe')) return 'bg-red-50 border-red-100 text-red-900';
    if (lower.includes('misleading')) return 'bg-amber-50 border-amber-100 text-amber-900';
    if (lower.includes('bias') || lower.includes('fairness')) return 'bg-blue-50 border-blue-100 text-blue-900';
    return 'bg-slate-50 border-slate-100 text-slate-900';
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Findings Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            {hasFindings ? (
              <>
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Audit Findings
                <span className="ml-2 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-medium">
                  {result.findings.length} Issues Found
                </span>
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5 text-green-500" />
                Audit Findings
                <span className="ml-2 px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                  Clean
                </span>
              </>
            )}
          </h2>
        </div>
        
        <div className="p-6">
          {hasFindings ? (
            <div className="grid gap-4">
              {result.findings.map((finding, index) => (
                <div key={index} className={`p-4 rounded-xl border ${getCategoryColor(finding.category)} transition-all`}>
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 shrink-0">
                      {getCategoryIcon(finding.category)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm uppercase tracking-wide opacity-75 mb-1">
                        {finding.category}
                      </div>
                      <h3 className="font-bold text-base mb-2">
                        {finding.issue}
                      </h3>
                      <p className="text-sm opacity-90 leading-relaxed">
                        {finding.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No Issues Detected</h3>
              <p className="text-slate-500 max-w-sm mx-auto">
                The content appears to align with responsible AI principles regarding fairness, safety, and neutrality.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Revision Section */}
      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl shadow-sm border border-blue-100 overflow-hidden">
        <div className="p-6 border-b border-blue-100/50 bg-white/50 backdrop-blur-sm flex justify-between items-center">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-indigo-600" />
            Suggested Revision
          </h2>
          <button 
            onClick={copyToClipboard}
            className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/60 transition-colors"
          >
            <Copy className="w-4 h-4" />
            Copy
          </button>
        </div>
        <div className="p-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100/50">
            <p className="text-slate-800 text-lg leading-relaxed whitespace-pre-wrap font-medium">
              {result.revisedVersion}
            </p>
          </div>
          <p className="mt-4 text-sm text-slate-500 flex items-center gap-2">
            <Info className="w-4 h-4" />
            This revision aims to maintain your core message while addressing the identified concerns.
          </p>
        </div>
      </div>

    </div>
  );
};

export default ResultsSection;