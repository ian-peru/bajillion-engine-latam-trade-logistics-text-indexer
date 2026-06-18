import React, { useState, useMemo } from 'react';
import { InvertedIndex } from '../types';
import { Search, Info, Database, Layers, ArrowUpRight } from 'lucide-react';

interface InvertedIndexViewerProps {
  index: InvertedIndex;
  onTermClick?: (term: string) => void;
  highlightedTerm?: string;
}

export default function InvertedIndexViewer({
  index,
  onTermClick,
  highlightedTerm
}: InvertedIndexViewerProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Alphabetically sorted vocabulary list
  const sortedTerms = useMemo(() => {
    return Object.keys(index).sort();
  }, [index]);

  // Filtered terms based on simple search
  const filteredTerms = useMemo(() => {
    if (!searchTerm.trim()) return sortedTerms;
    const lowerQuery = searchTerm.toLowerCase();
    return sortedTerms.filter(term => term.includes(lowerQuery));
  }, [sortedTerms, searchTerm]);

  // Some analytical stats for the Stanford presenter!
  const stats = useMemo(() => {
    const totalVocabulary = Object.keys(index).length;
    let totalMappingsCount = 0;
    const termFrequencies: { [term: string]: number } = {};

    for (const term in index) {
      const docCount = Object.keys(index[term]).length;
      totalMappingsCount += docCount;
      termFrequencies[term] = docCount;
    }

    const topTerms = Object.entries(termFrequencies)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 5);

    return {
      totalVocabulary,
      averageDensity: totalVocabulary > 0 ? (totalMappingsCount / totalVocabulary).toFixed(2) : '0',
      topTerms
    };
  }, [index]);

  return (
    <div className="bg-polish-panel border-2 border-polish-dark flex flex-col h-[525px] rounded-none shadow-[4px_4px_0px_0px_#141414] overflow-hidden">
      
      {/* Title Header */}
      <div className="bg-[#141414] text-white px-5 py-3.5 flex items-center justify-between shrink-0 border-b-2 border-polish-dark">
        <div>
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider">
            Inverted Dictionary visualizer
          </h3>
          <p className="text-[10px] text-polish-bg/75 font-mono mt-0.5">
            Nested map structure: <code className="text-[#00FF00]">{"{ term: { file: header } }"}</code>
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-white hover:bg-neutral-100 border border-polish-dark text-xs font-mono text-polish-dark">
          <Database size={13} className="text-polish-dark" />
          <span>Catalog: {stats.totalVocabulary} terms</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 flex-1 overflow-hidden">
        
        {/* Left column: searchable term index */}
        <div className="md:col-span-1 border-r-2 border-polish-dark bg-polish-sidebar p-3 flex flex-col overflow-hidden">
          <div className="relative mb-3.5 shrink-0">
            <Search size={14} className="absolute left-3 top-2.5 text-polish-dark/50" />
            <input
              type="text"
              className="w-full pl-9 pr-3 py-1.5 bg-white border-2 border-polish-dark text-polish-dark text-xs font-mono focus:outline-none placeholder:text-polish-dark/50"
              placeholder="Filter terms vocabulary..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
            {filteredTerms.map((term) => {
              const occurrences = Object.keys(index[term]).length;
              const isSelected = highlightedTerm === term;
              return (
                <button
                  key={term}
                  onClick={() => onTermClick?.(term)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 border font-mono text-xs transition-all text-left cursor-pointer ${
                    isSelected
                      ? 'bg-white border-2 border-polish-dark text-polish-dark font-bold shadow-[2px_2px_0px_0px_#141414]'
                      : 'bg-white/40 hover:bg-white text-polish-dark/80 border-polish-dark/15 hover:text-polish-dark'
                  }`}
                >
                  <span className="truncate">{term}</span>
                  <span className="text-[9px] font-mono font-bold text-polish-dark px-1.5 py-0.5 bg-[#D8D7D3] border border-polish-dark/30">
                    {occurrences}x
                  </span>
                </button>
              );
            })}
            {filteredTerms.length === 0 && (
              <div className="text-center py-10 text-xs text-polish-dark/50 font-mono">
                [-] Zero terms found.
              </div>
            )}
          </div>
        </div>

        {/* Right column: detailed breakdown and stats */}
        <div className="md:col-span-2 flex flex-col overflow-y-auto p-4 space-y-4 bg-[#F0EFEC]">
          {/* Active inspection panel */}
          {highlightedTerm && index[highlightedTerm] ? (
            <div className="bg-white border-2 border-polish-dark p-4 space-y-3 shadow-[3px_3px_0px_0px_#141414]">
              <div className="flex items-center gap-1.5 text-polish-dark">
                <Layers size={15} />
                <span className="text-xs font-mono uppercase font-bold tracking-wider">
                  Inspecting Mapping Matrix Nodes: "{highlightedTerm}"
                </span>
              </div>

              <div className="space-y-2 mt-2">
                <p className="text-[11px] text-polish-dark/80 font-mono">
                  This term exists in <span className="font-bold underline">{Object.keys(index[highlightedTerm]).length}</span> document asset(s). Complete internal Python node structure representation:
                </p>

                <div className="bg-[#141414] p-3 border-2 border-polish-dark shadow-[inset_2px_2px_5px_rgba(0,0,0,0.5)]">
                  <pre className="text-[11px] font-mono text-[#00FF00] leading-normal overflow-x-auto whitespace-pre-wrap select-text">
                    {JSON.stringify({ [highlightedTerm]: index[highlightedTerm] }, null, 2)}
                  </pre>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="block text-[10px] font-mono font-bold text-polish-dark/60 uppercase tracking-widest italic border-b border-polish-dark/35 pb-1">
                    Mapped logistics manifest cards
                  </span>
                  {Object.entries(index[highlightedTerm]).map(([path, title]) => (
                    <div
                      key={path}
                      className="p-3 bg-polish-panel border border-polish-dark flex items-center justify-between gap-3 text-xs hover:bg-[#D8D7D3]"
                    >
                      <div>
                        <div className="text-polish-dark font-serif italic text-sm font-bold">{title}</div>
                        <div className="text-[10px] font-mono text-polish-dark/60 mt-0.5">path_directory: {path}</div>
                      </div>
                      <ArrowUpRight size={13} className="text-polish-dark/60" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-dashed border-polish-dark p-4 flex items-center gap-3">
              <Info size={18} className="text-polish-dark shrink-0" />
              <div className="text-[11px] text-polish-dark font-mono">
                Click any word-concept mapping key on the left sidebar dictionary index to inspect its raw key-value pair tree schema instantly.
              </div>
            </div>
          )}

          {/* Analytical Statistics */}
          <div className="space-y-3 pt-1">
            <h4 className="text-[9px] uppercase font-bold font-mono tracking-widest text-[#141414]/65">
              [-] Inverted Matrix database diagnostics
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-white border-2 border-polish-dark shadow-[1px_1px_0px_0px_#141414]">
                <div className="text-[10px] text-polish-dark/60 font-mono font-bold">Unique Index Vocabulary</div>
                <div className="text-xl font-mono font-bold text-[#141414] mt-1">
                  {stats.totalVocabulary} <span className="text-xs text-polish-dark/60">words</span>
                </div>
              </div>
              <div className="p-3 bg-white border-2 border-polish-dark shadow-[1px_1px_0px_0px_#141414]">
                <div className="text-[10px] text-polish-dark/60 font-mono font-bold">Index Term Density</div>
                <div className="text-xl font-mono font-bold text-[#141414] mt-1">
                  {stats.averageDensity} <span className="text-xs text-polish-dark/60">docs/term</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white border-2 border-polish-dark shadow-[2px_2px_0px_0px_#141414]">
              <div className="text-xs text-polish-dark font-mono font-bold uppercase tracking-wider mb-2.5">
                Top Indexed Terms Frequency density
              </div>
              <div className="space-y-3.5">
                {stats.topTerms.map(([term, count]) => {
                  const percent = Math.min(100, (count / 3) * 100); // 3 docs max initially
                  return (
                    <div key={term} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono">
                        <span className="text-polish-dark font-extrabold font-mono">term key: "{term}"</span>
                        <span className="text-polish-dark/60 font-semibold">{count} files ({Math.round(percent)}%)</span>
                      </div>
                      <div className="h-2.5 w-full bg-polish-sidebar border border-polish-dark overflow-hidden">
                        <div
                          className="h-full bg-polish-dark"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
