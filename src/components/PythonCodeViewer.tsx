import React, { useState } from 'react';
import { FileCode, Copy, Check } from 'lucide-react';
import {
  PYTHON_CODE_INDEXER,
  PYTHON_CODE_SEARCHENGINE,
  PYTHON_CODE_MAIN
} from '../utils/initialData';

export default function PythonCodeViewer() {
  const [activeTab, setActiveTab] = useState<'indexer' | 'search' | 'main'>('indexer');
  const [copied, setCopied] = useState(false);

  const getCode = () => {
    switch (activeTab) {
      case 'indexer': return PYTHON_CODE_INDEXER;
      case 'search': return PYTHON_CODE_SEARCHENGINE;
      case 'main': return PYTHON_CODE_MAIN;
    }
  };

  const getFileName = () => {
    switch (activeTab) {
      case 'indexer': return 'indexer.py';
      case 'search': return 'searchengine.py';
      case 'main': return 'main.py';
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-polish-panel border-2 border-polish-dark flex flex-col h-[525px] rounded-none shadow-[4px_4px_0px_0px_#141414] overflow-hidden">
      
      {/* Tab Header */}
      <div className="bg-[#141414] text-white px-5 py-3.5 flex items-center justify-between shrink-0 border-b-2 border-polish-dark">
        <div>
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider">
            Stanford Source Code Explorer
          </h3>
          <p className="text-[10px] text-polish-bg/75 font-mono mt-0.5">
            Original Stanford Code in Place educational Python modules
          </p>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-polish-dark border-2 border-polish-dark text-xs font-mono font-bold hover:bg-[#D8D7D3] transition-all cursor-pointer"
        >
          {copied ? <Check size={13} className="text-emerald-700 font-bold" /> : <Copy size={13} />}
          <span>{copied ? 'Copied' : 'Copy Code'}</span>
        </button>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b-2 border-polish-dark bg-polish-sidebar px-3 shrink-0">
        {(['indexer', 'search', 'main'] as const).map((tab) => {
          const label = tab === 'indexer' ? 'indexer.py (Module 1)' : tab === 'search' ? 'searchengine.py (Module 2)' : 'main.py (Runnable)';
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-xs font-mono border-b-4 font-bold transition-all cursor-pointer ${
                isActive
                  ? 'border-polish-dark text-polish-dark bg-white border-t-0 border-x-0'
                  : 'border-transparent text-polish-dark/65 hover:bg-white/40 hover:text-polish-dark'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <FileCode size={13} className="text-polish-dark" />
                {label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Source Code Container */}
      <div className="flex-1 overflow-auto bg-[#141414] p-4 font-mono text-[11.5px] leading-relaxed select-text">
        <pre className="text-slate-350 select-text font-mono">
          <code>
            {getCode().split('\n').map((line, count) => (
              <div key={count} className="flex hover:bg-white/5 pr-2">
                <span className="w-10 pr-4 text-white/30 text-right select-none font-mono">
                  {count + 1}
                </span>
                <span className="flex-1 whitespace-pre select-text font-mono text-[#E4E3E0]">
                  {/* Simplistic highlighted comments representation for visual flair */}
                  {line.trim().startsWith('#') || line.trim().startsWith('"""') || (line.includes('"""') && line.indexOf('"""') === line.lastIndexOf('"""')) ? (
                    <span className="text-white/45 italic font-mono select-text">{line}</span>
                  ) : line.includes('def ') || line.includes('class ') || line.includes('import ') || line.includes('from ') ? (
                    <span className="text-[#00E5FF] font-semibold font-mono select-text">
                      {line.split(' ').map((word, wIdx) => {
                        if (['def', 'class', 'import', 'from', 'return', 'if', 'not', 'in', 'for', 'while', 'try', 'except', 'with', 'as', 'open'].includes(word)) {
                          return <span key={wIdx} className="text-[#FF9100] font-semibold select-text">{word} </span>;
                        }
                        return <span key={wIdx} className="select-text">{word} </span>;
                      })}
                    </span>
                  ) : (
                    <span className="select-text">{line}</span>
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
      
      {/* Footer descriptor */}
      <div className="bg-[#141414] border-t-2 border-polish-dark px-4 py-2.5 text-[10px] text-polish-bg/60 font-mono flex justify-between select-none">
        <span>Static source code representations mapped fully into active application memory.</span>
        <span className="font-mono text-[#00FF00]">./{getFileName()}</span>
      </div>
    </div>
  );
}
