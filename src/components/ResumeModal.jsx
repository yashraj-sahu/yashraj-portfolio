// import React, { useState } from 'react';
// import {
//   X,
//   Printer,
//   Download,
//   Copy,
//   Check,
//   Award,
//   GraduationCap,
//   Briefcase,
//   Code2,
//   Mail,
//   Phone,
//   MapPin,
//   ExternalLink,
// } from 'lucide-react';
// import { soundFx } from '../utils/audioSynth';

// export default function ResumeModal({ isOpen, onClose }) {
//   const [copied, setCopied] = useState(false);

//   if (!isOpen) return null;

//   const handlePrint = () => {
//     soundFx.playClick();
//     window.print();
//   };

//   const handleCopyText = () => {
//     soundFx.playClick();
//     const resumeText = `YASHRAJ KUMAR SAHU
// Computer Science & Engineering Student | Lovely Professional University
// Email: yashrajsahu@gmail.com | Phone: +91-8349229906
// GitHub: https://github.com/Yashraj-sahu | LinkedIn: https://linkedin.com/in/yashrajsahu

// ACADEMIC PROFILE
// • B.Tech in Computer Science & Engineering | Lovely Professional University, Punjab (2025–Present) — CGPA: 9.6 / 10.0
// • Class XII (Senior Secondary) | Milestone Academy (2025) — 89%
// • Class X (Secondary) | Milestone Academy (2023) — 84%

// TECHNICAL SKILLS
// • Programming: C++, C, Python, SQL
// • Web Technologies: HTML5, CSS3, JavaScript, React.js, Tailwind CSS
// • IoT & Microcontrollers: Arduino, ESP8266 Wi-Fi, DHT11, IR Sensors, Firebase RTDB
// • Core Foundations: Data Structures & Algorithms, OOP, Binary File Streams, Memory Management
// • Tools: Git, GitHub, VS Code, Linux Shell, AWS Cloud Concepts

// FEATURED PROJECTS
// 1. IoT-Based Smart Classroom Automation (Arduino + ESP8266 + DHT11 + Firebase)
//    - Autonomous lighting and smart-fan control using occupancy & climate sensors, reducing energy loss by up to 35%.
// 2. Student Record Management System (C++ OOP + Binary File Streams)
//    - High-throughput CLI data management tool for atomic student record CRUD operations with robust file streams.
// 3. Interactive 3D Developer Portfolio (React 19 + Three.js + Web Audio API)
//    - Futuristic portfolio featuring WebGL particle physics and live IoT hardware sandbox.

// VERIFIED CERTIFICATIONS
// • Data Structures and Algorithms (10-Week Intensive) — GeeksforGeeks (Grade B)
// • Web Design for Web Developers — Udemy (Jonas Schmedtmann, ID: UC-92MAONCX)
// • Basics of Python Programming — Infosys Springboard
// • AWS Concepts — Udemy (Linux Academy, ID: UC-9X9NCPB3)`;

//     navigator.clipboard.writeText(resumeText);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000);
//   };

//   return (
//     <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn print:p-0 print:bg-white">
//       <div className="bg-[#0B1017] border border-[#1E2E42] rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col shadow-[0_25px_80px_rgba(0,0,0,0.9)] print:border-none print:shadow-none print:max-h-none print:w-full print:bg-white print:text-black">
//         {/* Modal Action Bar (Hidden on print) */}
//         <div className="bg-[#0E1520] border-b border-[#1A283A] px-6 py-4 flex items-center justify-between print:hidden">
//           <div className="flex items-center gap-2.5">
//             <span className="font-mono text-xs font-bold text-[#57E8C9] uppercase tracking-wider">
//               Curriculum Vitae — Yashraj Kumar Sahu
//             </span>
//           </div>

//           <div className="flex items-center gap-2">
//             <button
//               onClick={handleCopyText}
//               onMouseEnter={() => soundFx.playHover()}
//               className="px-3 py-1.5 rounded-lg bg-[#141E2B] border border-[#1E2D3E] hover:border-[#57E8C9]/40 text-xs font-mono text-[#8E9EA9] hover:text-[#57E8C9] transition-all flex items-center gap-1.5"
//             >
//               {copied ? <Check className="w-3.5 h-3.5 text-[#57E8C9]" /> : <Copy className="w-3.5 h-3.5" />}
//               <span>{copied ? 'Copied Text' : 'Copy Text'}</span>
//             </button>

//             <button
//               onClick={handlePrint}
//               onMouseEnter={() => soundFx.playHover()}
//               className="px-3.5 py-1.5 rounded-lg bg-[#57E8C9] text-[#070A0E] text-xs font-mono font-bold hover:brightness-110 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(87,232,201,0.25)]"
//             >
//               <Printer className="w-3.5 h-3.5" />
//               <span>Print / Save PDF</span>
//             </button>

//             <button
//               onClick={onClose}
//               onMouseEnter={() => soundFx.playHover()}
//               className="p-1.5 rounded-lg hover:bg-[#1A2636] text-[#8E9EA9] hover:text-[#EDF4F8] transition-colors ml-2"
//               title="Close"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           </div>
//         </div>

//         {/* Printable Resume Body */}
//         <div className="p-8 sm:p-12 overflow-y-auto max-h-[calc(92vh-130px)] space-y-8 print:overflow-visible print:max-h-none print:p-0 print:text-black">
//           {/* Resume Header */}
//           <div className="border-b border-[#1E2E42] pb-6 print:border-gray-300">
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//               <div>
//                 <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#EDF4F8] print:text-black">
//                   Yashraj Kumar Sahu
//                 </h2>
//                 <p className="font-mono text-sm text-[#57E8C9] print:text-gray-700 font-semibold mt-1">
//                   Computer Science &amp; Engineering | Lovely Professional University (CGPA 9.6)
//                 </p>
//               </div>

//               <div className="text-xs font-mono text-[#8E9EA9] print:text-gray-600 space-y-1">
//                 <div>yashrajsahu@gmail.com</div>
//                 <div>+91-8349229906</div>
//                 <div>github.com/Yashraj-sahu</div>
//                 <div>linkedin.com/in/yashrajsahu</div>
//               </div>
//             </div>
//           </div>

//           {/* Education Section */}
//           <div className="space-y-3">
//             <h3 className="font-mono text-xs uppercase tracking-widest text-[#E58E4E] font-bold border-b border-[#1E2E42] pb-1 print:text-gray-800 print:border-gray-300">
//               Education
//             </h3>
//             <div className="space-y-3 text-xs">
//               <div className="flex justify-between items-baseline">
//                 <div>
//                   <strong className="text-[#EDF4F8] print:text-black text-sm block">
//                     Bachelor of Technology — Computer Science &amp; Engineering
//                   </strong>
//                   <span className="text-[#8E9EA9] print:text-gray-600">
//                     Lovely Professional University, Punjab
//                   </span>
//                 </div>
//                 <div className="text-right">
//                   <span className="text-[#57E8C9] font-mono font-bold print:text-black">
//                     CGPA: 9.6 / 10.0
//                   </span>
//                   <div className="text-[#6B7D90] font-mono text-[11px] print:text-gray-500">
//                     2025 – Present
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-between items-baseline">
//                 <div>
//                   <strong className="text-[#EDF4F8] print:text-black block">
//                     Senior Secondary (Class XII) — Science &amp; CS
//                   </strong>
//                   <span className="text-[#8E9EA9] print:text-gray-600">Milestone Academy</span>
//                 </div>
//                 <div className="text-right">
//                   <span className="text-[#EDF4F8] font-mono font-semibold print:text-black">
//                     89.0%
//                   </span>
//                   <div className="text-[#6B7D90] font-mono text-[11px] print:text-gray-500">2025</div>
//                 </div>
//               </div>

//               <div className="flex justify-between items-baseline">
//                 <div>
//                   <strong className="text-[#EDF4F8] print:text-black block">
//                     Secondary Examination (Class X)
//                   </strong>
//                   <span className="text-[#8E9EA9] print:text-gray-600">Milestone Academy</span>
//                 </div>
//                 <div className="text-right">
//                   <span className="text-[#EDF4F8] font-mono font-semibold print:text-black">
//                     84.0%
//                   </span>
//                   <div className="text-[#6B7D90] font-mono text-[11px] print:text-gray-500">2023</div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Technical Skills */}
//           <div className="space-y-3">
//             <h3 className="font-mono text-xs uppercase tracking-widest text-[#57E8C9] font-bold border-b border-[#1E2E42] pb-1 print:text-gray-800 print:border-gray-300">
//               Technical Arsenal
//             </h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
//               <div>
//                 <span className="text-[#6B7D90] print:text-gray-500 font-mono block">
//                   Core Programming:
//                 </span>
//                 <span className="text-[#EDF4F8] print:text-black font-semibold">
//                   C, C++, Python, SQL
//                 </span>
//               </div>
//               <div>
//                 <span className="text-[#6B7D90] print:text-gray-500 font-mono block">
//                   Web &amp; Frontend:
//                 </span>
//                 <span className="text-[#EDF4F8] print:text-black font-semibold">
//                   HTML5, CSS3, JavaScript, React.js, Tailwind CSS
//                 </span>
//               </div>
//               <div>
//                 <span className="text-[#6B7D90] print:text-gray-500 font-mono block">
//                   IoT &amp; Embedded:
//                 </span>
//                 <span className="text-[#EDF4F8] print:text-black font-semibold">
//                   Arduino, ESP8266, DHT11, IR Sensors, Firebase RTDB
//                 </span>
//               </div>
//               <div>
//                 <span className="text-[#6B7D90] print:text-gray-500 font-mono block">
//                   Core Foundations:
//                 </span>
//                 <span className="text-[#EDF4F8] print:text-black font-semibold">
//                   Data Structures &amp; Algorithms, OOP, Binary File Streams
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Featured Projects */}
//           <div className="space-y-4">
//             <h3 className="font-mono text-xs uppercase tracking-widest text-[#E58E4E] font-bold border-b border-[#1E2E42] pb-1 print:text-gray-800 print:border-gray-300">
//               Engineering Projects
//             </h3>
//             <div className="space-y-4 text-xs">
//               <div>
//                 <div className="flex justify-between font-semibold text-[#EDF4F8] print:text-black text-sm">
//                   <span>IoT-Based Smart Classroom Automation</span>
//                   <span className="text-[#57E8C9] font-mono text-xs print:text-gray-700">
//                     Arduino · ESP8266 · DHT11 · Firebase
//                   </span>
//                 </div>
//                 <p className="text-[#8E9EA9] print:text-gray-700 mt-1 leading-relaxed">
//                   Automated classroom electrical loads based on live occupancy detection (IR) and ambient climate parameters (DHT11 temperature &amp; humidity), cutting energy waste by up to 35% with real-time cloud telemetry.
//                 </p>
//               </div>

//               <div>
//                 <div className="flex justify-between font-semibold text-[#EDF4F8] print:text-black text-sm">
//                   <span>Student Record Management System</span>
//                   <span className="text-[#E58E4E] font-mono text-xs print:text-gray-700">
//                     C++ · Binary File Streams · OOP
//                   </span>
//                 </div>
//                 <p className="text-[#8E9EA9] print:text-gray-700 mt-1 leading-relaxed">
//                   High-throughput CLI record management application architected with clean object encapsulation and direct disk read/write serialization for rapid search, addition, update, and display operations.
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Verified Certifications */}
//           <div className="space-y-3">
//             <h3 className="font-mono text-xs uppercase tracking-widest text-[#9D7BFF] font-bold border-b border-[#1E2E42] pb-1 print:text-gray-800 print:border-gray-300">
//               Verified Certifications
//             </h3>
//             <div className="space-y-2 text-xs">
//               <div className="flex justify-between">
//                 <span className="text-[#EDF4F8] print:text-black font-semibold">
//                   • Data Structures and Algorithms (10-Week Course, Grade B) — GeeksforGeeks
//                 </span>
//                 <span className="text-[#8E9EA9] print:text-gray-600 font-mono">Verified Link</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#EDF4F8] print:text-black font-semibold">
//                   • Web Design for Web Developers: Build Beautiful Websites! — Udemy
//                 </span>
//                 <span className="text-[#8E9EA9] print:text-gray-600 font-mono">ID: UC-92MAONCX</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#EDF4F8] print:text-black font-semibold">
//                   • Basics of Python Programming — Infosys Springboard
//                 </span>
//                 <span className="text-[#8E9EA9] print:text-gray-600 font-mono">Dec 2025</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#EDF4F8] print:text-black font-semibold">
//                   • AWS Concepts — Udemy (Linux Academy)
//                 </span>
//                 <span className="text-[#8E9EA9] print:text-gray-600 font-mono">ID: UC-9X9NCPB3</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import {
  X,
  Printer,
  Copy,
  Check,
} from 'lucide-react';
import { soundFx } from '../utils/audioSynth';

export default function ResumeModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    soundFx.playClick();

    // Open the actual PDF in a new tab.
    // From there the browser's native PDF viewer
    // provides Print / Save / Download.
    const pdfWindow = window.open('/resume.pdf', '_blank');

    if (!pdfWindow) {
      // Fallback if browser blocks the new tab
      window.location.href = '/resume.pdf';
    }
  };

  const handleCopyText = () => {
    soundFx.playClick();

    const resumeText = `YASHRAJ KUMAR SAHU
Computer Science & Engineering Student | Lovely Professional University
Email: yashrajsahu@gmail.com | Phone: +91-8349229906
GitHub: [https://github.com/Yashraj-sahu](https://github.com/Yashraj-sahu) | LinkedIn: [https://linkedin.com/in/yashrajsahu](https://linkedin.com/in/yashrajsahu)

ACADEMIC PROFILE
• B.Tech in Computer Science & Engineering | Lovely Professional University, Punjab (2025–Present) — CGPA: 9.6 / 10.0
• Class XII (Senior Secondary) | Milestone Academy (2025) — 89%
• Class X (Secondary) | Milestone Academy (2023) — 84%

TECHNICAL SKILLS
• Programming: C++, C, Python, SQL
• Web Technologies: HTML5, CSS3, JavaScript, React.js, Tailwind CSS
• IoT & Microcontrollers: Arduino, ESP8266 Wi-Fi, DHT11, IR Sensors, Firebase RTDB
• Core Foundations: Data Structures & Algorithms, OOP, Binary File Streams, Memory Management
• Tools: Git, GitHub, VS Code, Linux Shell, AWS Cloud Concepts

FEATURED PROJECTS
1. IoT-Based Smart Classroom Automation (Arduino + ESP8266 + DHT11 + Firebase)
   - Autonomous lighting and smart-fan control using occupancy & climate sensors, reducing energy loss by up to 35%.
2. Student Record Management System (C++ OOP + Binary File Streams)
   - High-throughput CLI data management tool for atomic student record CRUD operations with robust file streams.
3. Interactive 3D Developer Portfolio (React 19 + Three.js + Web Audio API)
   - Futuristic portfolio featuring WebGL particle physics and live IoT hardware sandbox.

VERIFIED CERTIFICATIONS
• Data Structures and Algorithms (10-Week Intensive) — GeeksforGeeks (Grade B)
• Web Design for Web Developers — Udemy (Jonas Schmedtmann, ID: UC-92MAONCX)
• Basics of Python Programming — Infosys Springboard
• AWS Concepts — Udemy (Linux Academy, ID: UC-9X9NCPB3)`;

    navigator.clipboard.writeText(resumeText);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">

      <div className="bg-[#0B1017] border border-[#1E2E42] rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col shadow-[0_25px_80px_rgba(0,0,0,0.9)]">

        {/* Modal Action Bar */}
        <div className="bg-[#0E1520] border-b border-[#1A283A] px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-bold text-[#57E8C9] uppercase tracking-wider">
              Curriculum Vitae — Yashraj Kumar Sahu
            </span>
          </div>

          <div className="flex items-center gap-2">

            {/* Copy Text */}
            <button
              onClick={handleCopyText}
              onMouseEnter={() => soundFx.playHover()}
              className="px-3 py-1.5 rounded-lg bg-[#141E2B] border border-[#1E2D3E] hover:border-[#57E8C9]/40 text-xs font-mono text-[#8E9EA9] hover:text-[#57E8C9] transition-all flex items-center gap-1.5"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#57E8C9]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}

              <span>
                {copied ? 'Copied Text' : 'Copy Text'}
              </span>
            </button>

            {/* Print / Save PDF */}
            <button
              onClick={handlePrint}
              onMouseEnter={() => soundFx.playHover()}
              className="px-3.5 py-1.5 rounded-lg bg-[#57E8C9] text-[#070A0E] text-xs font-mono font-bold hover:brightness-110 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(87,232,201,0.25)]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              onMouseEnter={() => soundFx.playHover()}
              className="p-1.5 rounded-lg hover:bg-[#1A2636] text-[#8E9EA9] hover:text-[#EDF4F8] transition-colors ml-2"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>

          </div>
        </div>

        {/* =========================================================
            ACTUAL PDF RESUME
            ========================================================= */}

        <div className="w-full flex-1 min-h-0 bg-[#525659]">

          <iframe
            src="/resume.pdf"
            title="Yashraj Kumar Sahu Resume"
            className="w-full h-[calc(92vh-80px)] border-0"
          />

        </div>

      </div>
    </div>
  );
}
