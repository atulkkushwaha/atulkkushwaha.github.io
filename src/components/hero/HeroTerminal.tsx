import React, { useEffect, useRef, useState } from 'react';
import { Terminal, X } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCE, PROFILE, SKILL_GROUPS } from '../../data/content';

interface HeroTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LogEntry {
  id: number;
  command?: string;
  lines: string[];
}

export function HeroTerminal({ isOpen, onClose }: HeroTerminalProps) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 0,
      lines: [
        'AK-OS // COMMAND TERMINAL v2.6',
        'Type "help" to list available intelligence commands. Press ESC to close.',
      ],
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLogs([]);
      return;
    }
    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    let lines: string[] = [];
    switch (cmd) {
      case 'help':
        lines = [
          'Available commands:',
          '  help        — Show this command directory',
          '  skills      — List grouped technical capabilities',
          '  experience  — Summarize the 9 career missions',
          '  certs       — List certifications & recognitions',
          '  contact     — Display secure comms channels',
          '  clear       — Clear terminal output',
          '  exit        — Close terminal',
        ];
        break;
      case 'skills':
        lines = SKILL_GROUPS.map(
          (g) => `[${g.powerLevel}%] ${g.category}: ${g.items.join(', ')}`,
        );
        break;
      case 'experience':
        lines = EXPERIENCE.map(
          (e) => `${e.chapterNumber} (${e.period}) — ${e.role} @ ${e.employer} [${e.clientLabel}]`,
        );
        break;
      case 'certs':
        lines = CERTIFICATIONS.map((c) => `• ${c.title} — ${c.issuer} (${c.date})`);
        break;
      case 'contact':
        lines = [
          `Name:     ${PROFILE.name}`,
          `Location: ${PROFILE.location}`,
          `Email:    ${PROFILE.email}`,
          `LinkedIn: ${PROFILE.linkedin}`,
          `GitHub:   ${PROFILE.github}`,
        ];
        break;
      default:
        lines = [`Unknown command: "${cmd}". Type "help" for valid commands.`];
    }

    setLogs((prev) => [...prev, { id: Date.now(), command: cmd, lines }]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Hidden Command Terminal"
    >
      <div className="w-full max-w-2xl rounded-xl border-2 border-sky-400/70 bg-[#050A15] shadow-hero-glow overflow-hidden font-hero-mono text-sm">
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#0D1528] border-b border-sky-400/30">
          <div className="flex items-center gap-2 text-sky-300 font-semibold">
            <Terminal className="w-4 h-4" />
            <span>AK-OS // SECRET COMMAND TERMINAL</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="p-1 rounded text-slate-300 hover:text-amber-300 hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="h-80 overflow-y-auto p-4 space-y-3 text-slate-200">
          {logs.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command && (
                <div className="text-amber-300">
                  <span className="text-sky-400">atul@architect:~$</span> {entry.command}
                </div>
              )}
              {entry.lines.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap text-slate-300 leading-relaxed">
                  {line}
                </div>
              ))}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(input);
            setInput('');
          }}
          className="flex items-center gap-2 px-4 py-3 bg-[#0A1122] border-t border-sky-400/30"
        >
          <label htmlFor="hero-terminal-input" className="text-sky-400 shrink-0">
            atul@architect:~$
          </label>
          <input
            id="hero-terminal-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help, skills, experience, certs, contact..."
            className="w-full bg-transparent text-amber-200 placeholder-slate-500 focus:outline-none"
            autoComplete="off"
          />
        </form>
      </div>
    </div>
  );
}
