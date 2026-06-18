import React, { useState, useRef, useEffect } from 'react';
import { InvertedIndex } from '../types';
import { searchVerbose } from '../utils/indexer';
import { RotateCcw, Terminal, Play, CornerDownLeft } from 'lucide-react';

interface TerminalEmulatorProps {
  index: InvertedIndex;
}

interface TermLine {
  text: string;
  type: 'stdout' | 'stdin' | 'system' | 'header';
}

export default function TerminalEmulator({ index }: TerminalEmulatorProps) {
  const [inputVal, setInputVal] = useState('');
  const [isRunning, setIsRunning] = useState(true);
  const [history, setHistory] = useState<TermLine[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize terminal output text
  const initTerminal = () => {
    setHistory([
      { text: "=".repeat(75), type: 'header' },
      { text: "BAJILLION-ENGINE-LATAM-TRADE-LOGISTICS-TEXT-INDEXER", type: 'header' },
      { text: "Cross-Country Port Logistics, Shipping Lines & Cargo Data Analysis", type: 'header' },
      { text: "=".repeat(75), type: 'header' },
      { text: "Indexing maritime asset repository: './latam_port_data'...", type: 'system' },
      { text: "System status: Port database fully mapped and searchable.\n", type: 'system' }
    ]);
    setIsRunning(true);
    setInputVal('');
  };

  useEffect(() => {
    initTerminal();
  }, [index]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isRunning) return;

    const trimmed = inputVal.trim();
    
    // Log user's query first
    setHistory(prev => [
      ...prev,
      { text: `Enter Port, Cargo, or Vessel Keywords (Press Enter to Exit): ${trimmed}`, type: 'stdin' }
    ]);

    if (!trimmed) {
      setHistory(prev => [
        ...prev,
        { text: "Shutting down maritime indexing engine. Safe harbor achieved.", type: 'system' }
      ]);
      setIsRunning(false);
      setInputVal('');
      return;
    }

    // Call search engine
    const { results } = searchVerbose(trimmed, index);
    const matchesCount = Object.keys(results).length;

    // Simulate search results printout from main.py
    const outputLines: TermLine[] = [];
    outputLines.push({ text: `\nSearch results for parameters '${trimmed}':`, type: 'stdout' });

    if (matchesCount === 0) {
      outputLines.push({ text: "[-] No terminal manifests or infrastructure reports match those keywords.\n", type: 'stdout' });
    } else {
      let counter = 1;
      for (const [path, title] of Object.entries(results)) {
        outputLines.push({ text: `  ${counter}. Asset Data: ${title}`, type: 'stdout' });
        outputLines.push({ text: `     File Reference: ${path}`, type: 'stdout' });
        counter++;
      }
      outputLines.push({ text: `[+] Total matching strategic sources found: ${matchesCount}\n`, type: 'stdout' });
    }

    setHistory(prev => [...prev, ...outputLines]);
    setInputVal('');
  };

  return (
    <div className="bg-[#141414] border-2 border-polish-dark flex flex-col h-[525px] shadow-[4px_4px_0px_0px_#141414] rounded-none">
      {/* OS Titlebar */}
      <div className="bg-[#D8D7D3] px-4 py-2.5 flex items-center justify-between border-b-2 border-polish-dark shrink-0">
        <div className="flex items-center gap-2">
          {/* OS Window dots - retro flat style */}
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-polish-dark block border border-polish-dark"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-polish-dark block border border-polish-dark"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-polish-dark block border border-polish-dark"></span>
          </div>
          <span className="text-[10px] font-mono font-bold text-polish-dark pl-2 flex items-center gap-1.5 uppercase tracking-wider">
            <Terminal size={12} className="text-polish-dark" /> python3 main.py -i ./latam_port_data
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={initTerminal}
            className="p-1 hover:bg-polish-dark/10 text-polish-dark hover:text-polish-dark/80 rounded transition-all cursor-pointer"
            title="Reset Terminal Run"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* Terminal Screen Client */}
      <div
        ref={scrollRef}
        className="flex-1 p-5 overflow-y-auto space-y-1 bg-[#141414] font-mono text-[11.5px] leading-relaxed text-[#F0EFEC] select-text"
      >
        {history.map((line, idx) => (
          <div
            key={idx}
            className={`whitespace-pre-wrap select-text selection:bg-neutral-800 ${
              line.type === 'header'
                ? 'text-white font-bold tracking-tight opacity-95'
                : line.type === 'stdin'
                ? 'text-yellow-300 font-semibold'
                : line.type === 'system'
                ? 'text-green-400 font-semibold'
                : 'text-neutral-300'
            }`}
          >
            {line.text}
          </div>
        ))}

        {!isRunning && (
          <div className="mt-4 p-4 bg-neutral-900 border-2 border-polish-dark flex items-center justify-between gap-3 text-white">
            <div className="space-y-0.5">
              <span className="text-xs font-semibold font-sans block">
                Maritime Process Terminated
              </span>
              <span className="text-[10.5px] text-neutral-400 font-sans block">
                The indexing engine successfully detached ports and entered safe harbor mode.
              </span>
            </div>
            <button
              onClick={initTerminal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#141414] border-2 border-polish-dark font-sans text-xs font-bold transition-all cursor-pointer hover:bg-neutral-200"
            >
              <RotateCcw size={13} /> Reboot Engine
            </button>
          </div>
        )}
      </div>

      {/* Terminal input console footer */}
      <div className="p-3 bg-[#D8D7D3] border-t-2 border-polish-dark flex items-center gap-2.5 shrink-0">
        <span className="text-polish-dark font-mono font-bold text-xs shrink-0 select-none">
          CMD&gt;
        </span>
        {isRunning ? (
          <form onSubmit={handleSubmit} className="flex-1 flex gap-2">
            <input
              type="text"
              className="flex-1 bg-white text-polish-dark px-3 py-1.5 text-xs font-mono border-2 border-polish-dark outline-none focus:ring-0 placeholder:text-polish-dark/50"
              placeholder="Enter search parameters or press Enter to exit..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              disabled={!isRunning}
              autoFocus
            />
            <button
              type="submit"
              className="p-1.5 bg-white hover:bg-polish-dark text-polish-dark hover:text-[#D8D7D3] border-2 border-polish-dark shrink-0 transition-colors cursor-pointer"
              title="Execute Line Command"
            >
              <CornerDownLeft size={13} />
            </button>
          </form>
        ) : (
          <div className="flex-1 text-polish-dark/60 text-xs font-sans italic py-1">
            Reboot the simulation environment above to query again.
          </div>
        )}
      </div>
    </div>
  );
}
