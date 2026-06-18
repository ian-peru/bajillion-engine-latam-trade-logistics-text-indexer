import React from 'react';
import { InvertedIndex } from '../types';
import { searchVerbose } from '../utils/indexer';
import { Sliders, HelpCircle, Check, X, Layers } from 'lucide-react';

interface SearchVisualizerProps {
  query: string;
  index: InvertedIndex;
}

export default function SearchVisualizer({ query, index }: SearchVisualizerProps) {
  const { results, steps, cleanTerms } = searchVerbose(query, index);

  if (!query.trim()) {
    return (
      <div className="bg-white border-2 border-polish-dark p-6 text-center flex flex-col items-center justify-center min-h-[170px] shadow-[4px_4px_0px_0px_#141414]">
        <Sliders className="text-polish-dark/40 w-8 h-8 mb-3" />
        <p className="text-xs text-polish-dark font-mono uppercase tracking-wide">
          [-] Operational logical intersection mapper inactive. Provide queries to trace.
        </p>
      </div>
    );
  }

  if (cleanTerms.length === 0) {
    return (
      <div className="bg-white border-2 border-[#141414] p-4 text-center shadow-[4px_4px_0px_0px_#141414]">
        <p className="text-xs text-red-650 font-mono font-bold uppercase">
          [!] Query consisted entirely of discarded symbols. Intersection aborted.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-polish-panel border-2 border-polish-dark p-5 space-y-4 shadow-[4px_4px_0px_0px_#141414]">
      
      {/* Title block */}
      <div className="flex items-center justify-between border-b border-polish-dark pb-2">
        <div className="flex items-center gap-1.5 text-polish-dark font-bold">
          <Layers size={15} />
          <span className="text-xs uppercase font-mono tracking-widest">
            Boolean Set Intersection Trace (O(1))
          </span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-polish-dark/70 font-mono">
          <HelpCircle size={11} />
          <span>Strict intersection mechanics</span>
        </div>
      </div>

      {/* Query Tokenization Stage */}
      <div className="p-4 bg-white border border-polish-dark space-y-2">
        <div className="text-[9px] text-polish-dark/50 uppercase tracking-widest font-mono font-bold">
          [Stage 1: Normalize & Split]
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-polish-dark/70 font-mono italic">Raw input:</span>
          <code className="text-xs text-polish-dark font-mono px-2 py-0.5 bg-[#D8D7D3] border border-polish-dark">
            "{query}"
          </code>
          <span className="text-xs text-polish-dark font-mono">➔</span>
          <span className="text-xs text-polish-dark font-mono italic">Search terms:</span>
          <div className="flex flex-wrap gap-1">
            {cleanTerms.map((term, i) => (
              <span
                key={i}
                className="text-xs font-mono px-2 py-0.5 bg-polish-sidebar border border-polish-dark text-polish-dark font-bold"
              >
                {term}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Set Theory Execution Steps */}
      <div className="space-y-3">
        <div className="text-[9px] text-polish-dark/50 uppercase tracking-widest font-mono font-bold">
          [Stage 2: Iterative Intersection Steps]
        </div>

        <div className="space-y-3">
          {steps.map((step, index) => {
            const survivedKeysCount = Object.keys(step.cumulativeResultsAfter).length;
            return (
              <div
                key={index}
                className="p-4 bg-white border border-polished-dark border-2 border-polish-dark space-y-3 shadow-[2px_2px_0px_0px_#141414]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 flex items-center justify-center bg-polish-dark text-[10px] text-white font-mono font-bold">
                      {index + 1}
                    </span>
                    <span className="text-xs font-bold text-polish-dark font-mono uppercase tracking-tight">
                      Analyzing keyword: <span className="underline italic">"{step.term}"</span>
                    </span>
                  </div>
                  <div>
                    {step.isIntersectionSuccessful ? (
                      <span className="text-[9px] font-mono bg-green-200 border border-polish-dark text-polish-dark px-2 py-0.5 font-bold flex items-center gap-1">
                        <Check size={10} /> HIT
                      </span>
                    ) : (
                      <span className="text-[9px] font-mono bg-rose-200 border border-polish-dark text-polish-dark px-2 py-0.5 font-bold flex items-center gap-1">
                        <X size={10} /> FILTERED EMPTY
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-[11px] text-polish-dark/80 font-mono leading-normal bg-polish-bg p-2.5 border border-polish-dark">
                  {step.explanation}
                </p>

                {/* Show affected files of this particular term */}
                {Object.keys(step.matchedDocs).length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[9px] text-polish-dark/60 font-mono self-center uppercase font-bold mr-1">Matching Docs:</span>
                    {Object.entries(step.matchedDocs).map(([file, title]) => {
                      const survived = file in step.cumulativeResultsAfter;
                      return (
                        <div
                          key={file}
                          className={`text-[10px] font-mono px-2 py-0.5 border flex items-center gap-1.5 ${
                            survived
                              ? 'bg-green-100 border-[#141414] text-polish-dark'
                              : 'bg-polish-bg border-polish-dark/20 text-polish-dark/35 line-through'
                          }`}
                          title={title}
                        >
                          {file}
                          {survived ? (
                            <span className="text-[8px] bg-polish-dark text-white px-1 py-0.2 tracking-tighter">SURVIVED</span>
                          ) : (
                            <span className="text-[8px] opacity-50 tracking-tighter">FILTERED</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Terminal Match Verdict */}
      <div className="flex items-center justify-between border-t border-polish-dark pt-3">
        <span className="text-[10.5px] text-polish-dark/70 font-mono">
          [+] Intersection sequence output:
        </span>
        <span className="text-xs font-mono font-bold text-polish-dark bg-[#D8D7D3] px-3 py-1 border border-polish-dark">
          {Object.keys(results).length} survived document(s)
        </span>
      </div>
    </div>
  );
}
