import React, { useState } from 'react';
import { X, Copy, Check, Code2, Layers, Cpu, ExternalLink } from 'lucide-react';
import { soundFx } from '../utils/audioSynth';

export default function ProjectModal({ project, isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('code'); // 'code' or 'arch'

  if (!isOpen || !project) return null;

  const handleCopyCode = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(project.codeSnippet || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0B1017] border border-[#1E2E42] rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-[0_25px_70px_rgba(0,0,0,0.8)] font-mono">
        {/* Modal Header */}
        <div className="bg-[#0E1520] border-b border-[#1A283A] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
            <span className="text-xs text-[#8E9EA9] font-bold ml-2">{project.filename}</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-[#070A0E] p-0.5 rounded-lg border border-[#1E2D3E] text-xs">
              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1 rounded-md transition-all ${
                  activeTab === 'code' ? 'bg-[#57E8C9]/20 text-[#57E8C9] font-bold' : 'text-[#8E9EA9]'
                }`}
              >
                Code Snippet
              </button>
              <button
                onClick={() => setActiveTab('arch')}
                className={`px-3 py-1 rounded-md transition-all ${
                  activeTab === 'arch' ? 'bg-[#57E8C9]/20 text-[#57E8C9] font-bold' : 'text-[#8E9EA9]'
                }`}
              >
                System Architecture
              </button>
            </div>

            <button
              onClick={onClose}
              onMouseEnter={() => soundFx.playHover()}
              className="p-1.5 rounded-md hover:bg-[#1A2636] text-[#8E9EA9] hover:text-[#EDF4F8] transition-colors ml-2"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)] space-y-6 text-xs text-[#EDF4F8]">
          {/* Project Title & Overview */}
          <div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#EDF4F8] mb-2">
              {project.title}
            </h3>
            <p className="font-sans text-sm text-[#8E9EA9] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded bg-[#131D2A] border border-[#1E2D3E] text-[11px] text-[#57E8C9]"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Tab 1: Code Snippet View */}
          {activeTab === 'code' && (
            <div className="relative bg-[#070A0E] border border-[#182434] rounded-xl overflow-hidden">
              <div className="bg-[#0C121A] px-4 py-2 border-b border-[#182434] flex items-center justify-between text-[11px] text-[#6B7D90]">
                <span>{project.filename}</span>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 text-[#57E8C9] hover:text-[#EDF4F8] transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>
              <pre className="p-4 overflow-x-auto text-[11px] sm:text-xs text-[#57E8C9]/90 font-mono leading-relaxed max-h-[380px] scrollbar-thin">
                <code>{project.codeSnippet}</code>
              </pre>
            </div>
          )}

          {/* Tab 2: System Architecture Diagram */}
          {activeTab === 'arch' && (
            <div className="bg-[#070A0E] border border-[#182434] rounded-xl p-5 space-y-4">
              <h4 className="text-sm font-bold text-[#E58E4E] flex items-center gap-2">
                <Layers className="w-4 h-4" />
                <span>Architecture & Data Flow:</span>
              </h4>
              <div className="p-4 bg-[#0B1017] border border-[#1E2E42] rounded-lg space-y-2 text-[#8E9EA9] font-mono text-xs">
                {project.architecturePoints.map((pt, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-[#57E8C9] font-bold">[{i + 1}]</span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-[#0E1520] border-t border-[#1A283A] px-6 py-3 flex items-center justify-between text-xs">
          <span className="text-[#6B7D90]">Yashraj Kumar Sahu — Engineering Portfolio</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded bg-[#57E8C9]/15 border border-[#57E8C9]/30 text-[#57E8C9] font-bold hover:bg-[#57E8C9]/25 transition-all"
          >
            Close View
          </button>
        </div>
      </div>
    </div>
  );
}
