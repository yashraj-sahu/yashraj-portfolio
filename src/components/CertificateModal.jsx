import React from 'react';
import { X, ExternalLink, ShieldCheck, Download, Award, Calendar, Hash } from 'lucide-react';
import { soundFx } from '../utils/audioSynth';

export default function CertificateModal({ cert, isOpen, onClose }) {
  if (!isOpen || !cert) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0B1017] border border-[#1E2E42] rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col shadow-[0_25px_70px_rgba(0,0,0,0.85)] font-mono">
        {/* Modal Header */}
        <div className="bg-[#0E1520] border-b border-[#1A283A] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-[#57E8C9]" />
            <span className="font-heading text-base font-bold text-[#EDF4F8] truncate max-w-md">
              {cert.title}
            </span>
          </div>

          <button
            onClick={onClose}
            onMouseEnter={() => soundFx.playHover()}
            className="p-1.5 rounded-md hover:bg-[#1A2636] text-[#8E9EA9] hover:text-[#EDF4F8] transition-colors"
            title="Close viewer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto max-h-[calc(92vh-140px)] space-y-6">
          {/* Certificate Image Frame */}
          {cert.image && (
            <div className="relative rounded-xl overflow-hidden border border-[#203146] bg-[#070A0E] shadow-2xl group flex items-center justify-center p-2">
              <img
                src={cert.image}
                alt={cert.title}
                className="max-h-[460px] w-auto object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </div>
          )}

          {/* Certificate Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 bg-[#0E1520] border border-[#1A283A] rounded-xl flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-[#57E8C9] shrink-0" />
              <div>
                <div className="text-[#6B7D90] text-[10px] uppercase">Issuer</div>
                <div className="text-[#EDF4F8] font-bold">{cert.issuer}</div>
              </div>
            </div>

            <div className="p-3.5 bg-[#0E1520] border border-[#1A283A] rounded-xl flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#E58E4E] shrink-0" />
              <div>
                <div className="text-[#6B7D90] text-[10px] uppercase">Issue Date</div>
                <div className="text-[#EDF4F8] font-bold">{cert.date}</div>
              </div>
            </div>

            <div className="p-3.5 bg-[#0E1520] border border-[#1A283A] rounded-xl flex items-center gap-3">
              <Hash className="w-4 h-4 text-[#9D7BFF] shrink-0" />
              <div>
                <div className="text-[#6B7D90] text-[10px] uppercase">Credential ID</div>
                <div className="text-[#EDF4F8] font-bold truncate max-w-[140px]">
                  {cert.credentialId || 'Verified Record'}
                </div>
              </div>
            </div>
          </div>

          {/* Verification Narrative */}
          <div className="p-4 bg-[#070A0E] border border-[#182434] rounded-xl text-xs text-[#8E9EA9] space-y-2">
            <div className="flex items-center gap-2 text-[#57E8C9] font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Authenticity &amp; Verification Status:</span>
            </div>
            <p className="leading-relaxed">
              Awarded to <strong className="text-[#EDF4F8]">Yashraj Kumar Sahu</strong> for successful completion of comprehensive coursework and rigorous evaluations.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#0E1520] border-t border-[#1A283A] px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-[#6B7D90]">Yashraj Kumar Sahu — Credentials</span>

          <div className="flex items-center gap-2">
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playClick()}
                className="px-4 py-2 rounded-lg bg-[#57E8C9] text-[#070A0E] font-bold hover:brightness-110 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(87,232,201,0.3)]"
              >
                <span>Verify Credential Online</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#141E2B] border border-[#1E2D3E] text-[#EDF4F8] hover:bg-[#1E2D3E] transition-all"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
