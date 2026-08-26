import React, { useState, useRef, useEffect } from 'react';
import {
  Terminal as TerminalIcon,
  Sparkles,
  CornerDownLeft,
  Trash2,
  Play,
} from 'lucide-react';
import { soundFx } from '../utils/audioSynth';

export default function Terminal({ onOpenResume, onOpenCertificate }) {
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: 'Session initialized. Yashraj Portfolio Terminal',
    },
    {
      type: 'system',
      text: 'Type "help" or use the quick commands below.',
    },
    {
      type: 'input',
      text: 'whoami',
    },
    {
      type: 'output',
      text: `> Yashraj Kumar Sahu
> B.Tech Computer Science & Engineering @ Lovely Professional University
> Focus: Data Structures, Web Development & Databases
> Seeking: Software Development Internships`,
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState(['whoami']);
  const [historyIdx, setHistoryIdx] = useState(-1);
const terminalEndRef = useRef(null);
const inputRef = useRef(null);

useEffect(() => {
  terminalEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}, [history]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();

    if (!cmd) return;

    soundFx.playKeypress();

    setCmdHistory((prev) => [...prev, rawCmd]);
    setHistoryIdx(-1);

    const newEntries = [
      {
        type: 'input',
        text: rawCmd,
      },
    ];

    switch (cmd) {
      case 'help':
        newEntries.push({
          type: 'output',
          text: `AVAILABLE COMMANDS:

  whoami      - Display profile summary
  skills      - View technical skills
  projects    - View software projects
  education   - View academic background
  contact     - View contact channels
  clear       - Clear terminal`,
        });
        break;

      case 'whoami':
        newEntries.push({
          type: 'output',
          text: `Yashraj Kumar Sahu
B.Tech Computer Science & Engineering @ Lovely Professional University
Focus: Data Structures, Web Development & Databases
Interests: Frontend Development, Backend Development & Problem Solving`,
        });
        break;

      case 'skills':
        newEntries.push({
          type: 'output',
          text: `TECHNICAL SKILLS:

  [Languages]   C, C++, Python
  [Web]         HTML5, CSS3, JavaScript, React
  [Core CS]     Data Structures, Algorithms, OOP
  [Database]    SQL
  [Tools]       Git, GitHub, VS Code`,
        });
        break;

      case 'projects':
        newEntries.push({
          type: 'output',
          text: `SOFTWARE PROJECTS:

  Explore the Projects section to view
  implementations, technologies, features,
  and source code.`,
        });
        break;

      case 'education':
        newEntries.push({
          type: 'output',
          text: `EDUCATION:

  B.Tech Computer Science & Engineering
  Lovely Professional University, Punjab

  Focus Areas:
  Data Structures • Algorithms • Web Development • Databases`,
        });
        break;

      case 'contact':
        newEntries.push({
          type: 'output',
          text: `CONNECT:

  Email    : yashrajsahu@gmail.com
  Phone    : +91-8349229906
  GitHub   : github.com/Yashraj-sahu
  LinkedIn : linkedin.com/in/yashrajsahu`,
        });
        break;

      case 'clear':
      case 'cls':
        setHistory([]);
        setInputVal('');
        return;

      default:
        newEntries.push({
          type: 'error',
          text: `zsh: command not found: "${cmd}". Type "help" to view valid commands.`,
        });
        break;
    }

    setHistory((prev) => [...prev, ...newEntries]);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();

      if (cmdHistory.length > 0) {
        const nextIdx =
          historyIdx + 1 < cmdHistory.length
            ? historyIdx + 1
            : historyIdx;

        setHistoryIdx(nextIdx);

        setInputVal(
          cmdHistory[cmdHistory.length - 1 - nextIdx] || ''
        );
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();

      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;

        setHistoryIdx(nextIdx);

        setInputVal(
          cmdHistory[cmdHistory.length - 1 - nextIdx] || ''
        );
      } else {
        setHistoryIdx(-1);
        setInputVal('');
      }
    } else {
      soundFx.playKeypress();
    }
  };

  const quickChips = [
    'help',
    'whoami',
    'skills',
    'projects',
  ];

  return (
    <div className="w-full bg-[#0A0F17]/90 backdrop-blur-xl border border-[#1E2E42] rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col font-mono text-xs text-[#EDF4F8]">

      {/* Terminal Title Bar */}
      <div className="bg-[#0E1520] border-b border-[#1A283A] px-4 py-3 flex items-center justify-between select-none">

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]" />

          <span className="ml-2 text-xs text-[#6B7D90] font-mono flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-[#57E8C9]" />
            whoami.sh — zsh
          </span>
        </div>

        <button
          onClick={() => {
            soundFx.playClick();
            setHistory([]);
          }}
          className="text-[#6B7D90] hover:text-[#EDF4F8] transition-colors flex items-center gap-1 text-[11px]"
          title="Clear screen"
          data-cursor="CLEAR"
        >
          <Trash2 className="w-3 h-3" />
          <span>Clear</span>
        </button>
      </div>

      {/* Terminal Body */}
      <div
        className="p-4 overflow-y-auto max-h-[320px] sm:max-h-[360px] space-y-2.5 scrollbar-thin scrollbar-thumb-[#1C2A3A]"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((item, idx) => (
          <div key={idx} className="leading-relaxed">

            {item.type === 'system' && (
              <div className="text-[#57E8C9]/80 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#57E8C9]" />
                <span>{item.text}</span>
              </div>
            )}

            {item.type === 'input' && (
              <div className="flex items-center gap-2 text-[#E58E4E]">
                <span className="text-[#57E8C9] font-bold">$</span>
                <span className="text-[#EDF4F8] font-semibold">
                  {item.text}
                </span>
              </div>
            )}

            {item.type === 'output' && (
              <pre className="text-[#8E9EA9] whitespace-pre-wrap font-mono pl-4 border-l border-[#1E2E42]">
                {item.text}
              </pre>
            )}

            {item.type === 'error' && (
              <div className="text-[#FF6B6B] pl-4 border-l border-[#FF6B6B]/40">
                {item.text}
              </div>
            )}

          </div>
        ))}

        {/* Active Command Prompt */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-[#57E8C9] font-bold">$</span>

          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none border-none text-[#EDF4F8] font-mono text-xs caret-[#57E8C9]"
            placeholder="type 'help' or any command..."
            autoComplete="off"
            spellCheck="false"
          />

          <button
            onClick={() => executeCommand(inputVal)}
            className="text-[#57E8C9] hover:text-[#EDF4F8] transition-colors p-1"
            title="Execute"
            data-cursor="RUN"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        <div ref={terminalEndRef} />
      </div>

      {/* Quick Action Chips */}
      <div className="bg-[#0C121A] border-t border-[#1A283A] px-4 py-2.5 flex items-center gap-1.5 flex-wrap">

        <span className="text-[10px] text-[#505F6C] font-mono uppercase tracking-wider mr-1">
          Quick Run:
        </span>

        {quickChips.map((chip) => (
          <button
            key={chip}
            onClick={() => executeCommand(chip)}
            onMouseEnter={() => soundFx.playHover()}
            className="px-2 py-0.5 rounded bg-[#131D2A] hover:bg-[#57E8C9]/15 border border-[#1E2D3E] hover:border-[#57E8C9]/40 text-[#57E8C9] text-[11px] font-mono transition-all flex items-center gap-1"
            data-cursor="EXEC"
          >
            <Play className="w-2.5 h-2.5 opacity-60" />
            <span>{chip}</span>
          </button>
        ))}

      </div>
    </div>
  );
}