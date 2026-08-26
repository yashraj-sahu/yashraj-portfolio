import React, { useState } from 'react';
import {
  ExternalLink,
  ShieldCheck,
  Eye,
} from 'lucide-react';
import CertificateModal from './CertificateModal';
import { soundFx } from '../utils/audioSynth';

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  const certificates = [
    {
      id: 'gfg-dsa',
      title: 'Data Structures and Algorithms (10 Weeks)',
      issuer: 'GeeksforGeeks',
      instructor: 'Sandeep Jain',
      date: 'Completed',
      image: '/certificates/gfg-dsa.jpg',
      pdf: '/certificates/gfg-dsa.pdf',
      verifyUrl:
        'https://media.geeksforgeeks.org/certificates/1567591592/a3b675d9bbbd7a977a09abd841226575.pdf',
      credentialId:
        '1567591592/a3b675d9bbbd7a977a09abd841226575',
      highlightColor: '#57E8C9',
      badge: 'DSA',
      topics: [
        'Data Structures',
        'Algorithms',
        '10 Weeks',
      ],
    },

    {
      id: 'udemy-web',
      title: 'Web Design for Web Developers',
      issuer: 'Udemy',
      instructor: 'Jonas Schmedtmann',
      date: 'June 6, 2026',
      image: '/certificates/udemy-web-design.jpg',
      verifyUrl: 'https://ude.my/UC-92MAONCX',
      credentialId: 'UC-92MAONCX',
      highlightColor: '#E58E4E',
      badge: 'WEB DEVELOPMENT',
      topics: [
        'Web Design',
        'Responsive Design',
      ],
    },

    {
      id: 'udemy-aws',
      title: 'AWS Concepts',
      issuer: 'Udemy',
      instructor: 'Thomas Haslett — Linux Academy',
      date: 'June 16, 2026',
      image: '/certificates/udemy-aws.jpg',
      verifyUrl: 'https://ude.my/UC-9X9NCPB3',
      credentialId: 'UC-9X9NCPB3',
      highlightColor: '#F5C042',
      badge: 'AWS',
      topics: [
        'AWS Concepts',
        'Cloud Computing',
      ],
    },

    {
      id: 'infosys-python',
      title: 'Basics of Python',
      issuer: 'Infosys Springboard',
      instructor: 'Thirumala Arohi',
      date: 'December 9, 2025',
      image: '/certificates/infosys-python.png',
      verifyUrl: 'https://verify.onwingspan.com',
      credentialId: 'QR Verification',
      highlightColor: '#9D7BFF',
      badge: 'PYTHON',
      topics: [
        'Python',
        'Programming',
      ],
    },
  ];

  const handleOpenCert = (cert) => {
    soundFx.playModalOpen();
    setSelectedCert(cert);
  };

  return (
    <section
      id="certificates"
      className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto scroll-mt-20"
      data-section="Certificates"
    >
      {/* =========================
          SECTION HEADER
      ========================= */}
      <div className="space-y-3 mb-14">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#57E8C9] tracking-wider uppercase">
          <span className="w-6 h-[1px] bg-[#57E8C9]" />
          <span>// 06. Verified Credentials</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EDF4F8]">
          Industry Certificates &amp; Courses
        </h2>

        <p className="text-base sm:text-lg text-[#8E9EA9] max-w-3xl">
          A selection of certificates and courses that reflect my
          continued learning across programming, web development,
          and cloud fundamentals.
        </p>
      </div>

      {/* =========================
          CERTIFICATE GRID
      ========================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {certificates.map((cert) => (
          <article
            key={cert.id}
            onMouseEnter={() => soundFx.playHover()}
            className="
              bg-[#0B1017]/90
              backdrop-blur-xl
              border border-[#1A283A]
              hover:border-[#57E8C9]/40
              rounded-2xl
              overflow-hidden
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-[0_18px_40px_rgba(0,0,0,0.55)]
              group
            "
            data-cursor="CERT"
          >
            {/* =========================
                CERTIFICATE IMAGE
            ========================= */}
            <div
              className="
                relative
                h-48 sm:h-52
                overflow-hidden
                bg-[#070A0E]
                border-b border-[#1A283A]
                cursor-pointer
              "
              onClick={() => handleOpenCert(cert)}
            >
              <img
                src={cert.image}
                alt={`${cert.issuer} - ${cert.title}`}
                className="
                  w-full h-full
                  object-cover object-top
                  transition-transform duration-500
                  group-hover:scale-[1.035]
                "
              />

              {/* Image Overlay */}
              <div
                className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-[#0B1017]
                  via-transparent
                  to-black/20
                  opacity-70
                "
              />

              {/* Badge */}
              <div className="absolute top-4 left-4">
                <span
                  className="
                    text-[9px]
                    font-mono
                    font-bold
                    tracking-wide
                    px-2.5 py-1
                    rounded-md
                    bg-[#070A0E]/90
                    border
                    shadow-lg
                  "
                  style={{
                    color: cert.highlightColor,
                    borderColor: `${cert.highlightColor}66`,
                  }}
                >
                  {cert.badge}
                </span>
              </div>

              {/* Inspect Overlay */}
              <div
                className="
                  absolute inset-0
                  flex items-center justify-center
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  bg-black/45
                  backdrop-blur-[1px]
                "
              >
                <span
                  className="
                    px-3.5 py-2
                    rounded-lg
                    bg-[#57E8C9]
                    text-[#070A0E]
                    font-mono
                    text-xs
                    font-bold
                    flex items-center gap-2
                    shadow-[0_0_20px_rgba(87,232,201,0.3)]
                  "
                >
                  <Eye className="w-3.5 h-3.5" />
                  Inspect Certificate
                </span>
              </div>
            </div>

            {/* =========================
                CERTIFICATE CONTENT
            ========================= */}
            <div className="p-5 sm:p-6">
              {/* Issuer + Date */}
              <div className="flex items-center justify-between gap-4 mb-2.5">
                <span
                  className="text-[11px] font-mono font-semibold"
                  style={{ color: cert.highlightColor }}
                >
                  {cert.issuer}
                </span>

                <span className="text-[10px] font-mono text-[#6B7D90] text-right">
                  {cert.date}
                </span>
              </div>

              {/* Title */}
              <h3
                className="
                  font-heading
                  font-bold
                  text-base sm:text-lg
                  text-[#EDF4F8]
                  group-hover:text-[#57E8C9]
                  transition-colors
                  leading-snug
                "
              >
                {cert.title}
              </h3>

              {/* Instructor */}
              {cert.instructor && (
                <p className="text-[11px] font-mono text-[#6B7D90] mt-2.5">
                  Instructor:{' '}
                  <span className="text-[#8E9EA9]">
                    {cert.instructor}
                  </span>
                </p>
              )}

              {/* Topics */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {cert.topics.map((topic) => (
                  <span
                    key={topic}
                    className="
                      px-2.5 py-1
                      rounded-md
                      text-[9px]
                      font-mono
                      bg-[#121B27]
                      text-[#8E9EA9]
                      border border-[#1A283A]
                    "
                  >
                    {topic}
                  </span>
                ))}
              </div>

              {/* =========================
                  ACTIONS
              ========================= */}
              <div className="flex items-center gap-2.5 mt-5 pt-4 border-t border-[#172332]">
                <button
                  onClick={() => handleOpenCert(cert)}
                  onMouseEnter={() => soundFx.playHover()}
                  className="
                    flex-1
                    py-2.5 px-3
                    rounded-lg
                    bg-[#141E2B]
                    hover:bg-[#57E8C9]/15
                    border border-[#1E2D3E]
                    hover:border-[#57E8C9]/40
                    text-[#EDF4F8]
                    hover:text-[#57E8C9]
                    font-mono
                    text-[11px]
                    font-semibold
                    transition-all
                    flex items-center
                    justify-center
                    gap-1.5
                    cursor-pointer
                  "
                  data-cursor="VIEW"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View Certificate
                </button>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.playClick()}
                  onMouseEnter={() => soundFx.playHover()}
                  className="
                    py-2.5 px-3.5
                    rounded-lg
                    bg-[#0E1520]
                    hover:bg-[#1A2636]
                    border border-[#1E2D3E]
                    hover:border-[#57E8C9]/40
                    text-[#57E8C9]
                    font-mono
                    text-[11px]
                    font-semibold
                    transition-all
                    flex items-center
                    justify-center
                    gap-1.5
                  "
                  title="Verify Certificate"
                  data-cursor="VERIFY"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verify
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* =========================
          CERTIFICATE MODAL
      ========================= */}
      <CertificateModal
        cert={selectedCert}
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}