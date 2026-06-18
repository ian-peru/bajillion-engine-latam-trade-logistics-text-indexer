import React, { useState, useMemo, useEffect } from 'react';
import { INITIAL_DOCUMENTS } from './utils/initialData';
import { buildIndex, searchVerbose } from './utils/indexer';
import { PortDocument } from './types';

// Icons
import {
  Search,
  Database,
  FileCode,
  FileText,
  ShieldCheck,
  Ship,
  Sparkles,
  Info,
  HelpCircle,
  Globe,
  Plus,
  Compass
} from 'lucide-react';

// Subcomponents
import DocumentManager from './components/DocumentManager';
import InvertedIndexViewer from './components/InvertedIndexViewer';
import SearchVisualizer from './components/SearchVisualizer';
import TerminalEmulator from './components/TerminalEmulator';
import PythonCodeViewer from './components/PythonCodeViewer';

const LOCAL_STORAGE_KEY = 'bajillion_engine_docs';

export default function App() {
  // --- Persistent Document State ---
  const [documents, setDocuments] = useState<PortDocument[]>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Auto-upgrade to include the complete Latin American ports range and CEPAL operators
        if (Array.isArray(parsed) && (parsed.length < 56 || !parsed.some(d => d.id === 'brazil_santos'))) {
          return INITIAL_DOCUMENTS;
        }
        return parsed;
      }
    } catch (e) {
      console.error("Failed to parse local storage manifests:", e);
    }
    return INITIAL_DOCUMENTS;
  });

  // Save documents when changed
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(documents));
  }, [documents]);

  // --- Real-time Indexing ---
  const index = useMemo(() => {
    return buildIndex(documents);
  }, [documents]);

  // --- Workspace Navigation State ---
  const [activeTab, setActiveTab] = useState<'search' | 'documents' | 'index' | 'code'>('search');
  const [selectedDocId, setSelectedDocId] = useState<string | null>(documents[0]?.id || null);

  // --- Live Interface Search Query ---
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedTerm, setHighlightedTerm] = useState<string>('');

  // Handle adding new custom document manifest
  const handleAddDocument = (newDoc: Omit<PortDocument, 'id'>) => {
    const generatedId = newDoc.fileName.replace('.txt', '').replace(/\s+/g, '_');
    const fullDoc: PortDocument = {
      ...newDoc,
      id: generatedId
    };
    setDocuments(prev => [...prev, fullDoc]);
    setSelectedDocId(generatedId); // Automatically focus newly added manifest
  };

  // Handle editing of an existing document manifest
  const handleUpdateDocument = (updatedDoc: PortDocument) => {
    setDocuments(prev => prev.map(doc => doc.id === updatedDoc.id ? updatedDoc : doc));
  };

  // Handle deleting manifest
  const handleDeleteDocument = (id: string) => {
    setDocuments(prev => {
      const remaining = prev.filter(doc => doc.id !== id);
      if (selectedDocId === id) {
        setSelectedDocId(remaining[0]?.id || null);
      }
      return remaining;
    });
  };

  // Reset database back to default initial manifests
  const handleResetDatabase = () => {
    if (window.confirm("Restore default maritime logs and wipe custom files?")) {
      setDocuments(INITIAL_DOCUMENTS);
      setSelectedDocId(INITIAL_DOCUMENTS[0]?.id || null);
    }
  };

  // Perform search in the live search tab to find matching titles/content
  const { results: activeResults, cleanTerms } = useMemo(() => {
    return searchVerbose(searchQuery, index);
  }, [searchQuery, index]);

  return (
    <div id="app_root" className="min-h-screen bg-polish-bg text-polish-dark flex flex-col font-sans selection:bg-[#F5C344] selection:text-polish-dark border-8 border-polish-dark">
      
      {/* Top Professional Maritime Controller Banner */}
      <header className="bg-stanford-cardinal text-white p-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b-2 border-polish-dark shrink-0">
        
        {/* Logo & Course Details */}
        <div className="flex items-start gap-4">
          <div className="p-3 bg-stanford-gold text-polish-dark border-2 border-polish-dark shadow-md">
            <Ship size={24} className="animate-pulse text-[#A03928]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[9px] uppercase tracking-widest font-mono font-bold text-stanford-cardinal bg-white px-2 py-0.5 border border-polish-dark rounded">
                S.U. Code in Place Project
              </span>
              <span className="text-[10px] font-mono opacity-90 uppercase tracking-widest text-[#F5C344]">
                Presenter: Ian Borja
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tighter leading-none uppercase italic mt-1.5 text-stanford-gold font-sans">
              Bajillion Engine
            </h1>
            <p className="text-[11px] font-mono opacity-85 uppercase tracking-widest mt-1 text-white">
              Latam Trade Logistics & Port Text Indexer v1.0.4
            </p>
          </div>
        </div>

        {/* Real-time Telemetry Dashboard (Aesthetic & Structurally Honest) */}
        <div className="flex items-center gap-3 self-start lg:self-end flex-wrap">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-polish-dark/40 border border-polish-bg/25 rounded">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <div className="text-left font-mono">
              <div className="text-[9px] uppercase tracking-wider opacity-60">System Status</div>
              <div className="text-xs font-semibold uppercase">{documents.length > 0 ? "Mapped" : 'No Data'}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-polish-dark/40 border border-polish-bg/25 rounded">
            <div className="text-left font-mono">
              <div className="text-[9px] uppercase tracking-wider opacity-60">Assets Map</div>
              <div className="text-xs font-semibold">{documents.length} Files</div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-polish-dark/40 border border-polish-bg/25 rounded">
            <div className="text-left font-mono">
              <div className="text-[9px] uppercase tracking-wider opacity-60">Vocabulary</div>
              <div className="text-xs font-semibold">{Object.keys(index).length} terms</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Core View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 space-y-6 overflow-hidden flex flex-col">
        
        {/* Project Abstract Info Card */}
        <section className="bg-polish-panel border-2 border-polish-dark p-4 flex items-start gap-3.5 shadow-[4px_4px_0px_0px_#141414]">
          <Info size={18} className="text-polish-dark shrink-0 mt-0.5" />
          <div className="text-xs text-polish-dark/90 leading-relaxed font-sans flex-1">
            <span className="text-polish-dark font-bold font-serif italic">Abstract Idea:</span> Port, shipping schedules, and customs infrastructure files in Latin American trading portals are typically fragmented across silos. Rather than sluggish linear text searches, this engine builds a key-concept <strong className="text-polish-dark underline decoration-2 decoration-polish-dark">Inverted Index</strong>. The query process intercepts relevant records programmatically using <strong className="text-polish-dark underline decoration-2 decoration-polish-dark">Strict Set Intersections</strong>, scaling search lookups instantaneously.
          </div>
          <button
            onClick={handleResetDatabase}
            className="text-[11px] font-mono hover:underline text-polish-dark font-bold shrink-0 cursor-pointer self-center border border-polish-dark px-2.5 py-1 bg-polish-sidebar"
          >
            Reset Core files
          </button>
        </section>

        {/* Global Tabbed Controller Workspace */}
        <section className="space-y-4 flex flex-col flex-1 min-h-[550px]">
          
          {/* Main Tab bar */}
          <div className="flex border-b-2 border-polish-dark bg-polish-sidebar px-2 pt-2 shrink-0 flex-wrap gap-1 border-t-2 border-x-2">
            <button
              onClick={() => setActiveTab('search')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-t-lg border-b-2 transition-all cursor-pointer ${
                activeTab === 'search'
                  ? 'bg-polish-panel border-polish-dark text-polish-dark underline decoration-2'
                  : 'border-transparent text-polish-dark/70 hover:text-polish-dark hover:bg-white/20'
              }`}
            >
              <Search size={14} />
              <span className="font-mono">1. Query Search Engine</span>
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-t-lg border-b-2 transition-all cursor-pointer ${
                activeTab === 'documents'
                  ? 'bg-polish-panel border-polish-dark text-polish-dark underline decoration-2'
                  : 'border-transparent text-polish-dark/70 hover:text-polish-dark hover:bg-white/20'
              }`}
            >
              <FileText size={14} />
              <span className="font-mono">2. Maritime Database ({documents.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('index')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-t-lg border-b-2 transition-all cursor-pointer ${
                activeTab === 'index'
                  ? 'bg-polish-panel border-polish-dark text-polish-dark underline decoration-2'
                  : 'border-transparent text-polish-dark/70 hover:text-polish-dark hover:bg-white/20'
              }`}
            >
              <Database size={14} />
              <span className="font-mono">3. Inverted Dictionary Matrix</span>
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-t-lg border-b-2 transition-all cursor-pointer ${
                activeTab === 'code'
                  ? 'bg-polish-panel border-polish-dark text-polish-dark underline decoration-2'
                  : 'border-transparent text-polish-dark/70 hover:text-polish-dark hover:bg-white/20'
              }`}
            >
              <FileCode size={14} />
              <span className="font-mono">4. Stanford Source Code</span>
            </button>
          </div>

          {/* Active Workspace Container */}
          <div className="flex-1">
            {activeTab === 'search' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                
                {/* Left: Terminal Console Replicator */}
                <div className="flex flex-col">
                  <div className="mb-2">
                    <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-polish-dark/70">
                      // System Terminal Trace Emulator
                    </span>
                  </div>
                  <TerminalEmulator index={index} />
                </div>

                {/* Right: Rich Interactive Visual Query Client */}
                <div className="flex flex-col space-y-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-polish-dark/70">
                      // Real-time Computational Inspector
                    </span>
                    <span className="text-[10px] font-mono text-polish-dark/50 italic">
                      [Continuous Execution State]
                    </span>
                  </div>

                  {/* Visual search input box */}
                  <div className="bg-polish-panel border-2 border-polish-dark p-5 rounded-none space-y-3.5 shadow-[4px_4px_0px_0px_#141414] shrink-0 relative">
                    <label className="absolute -top-2.5 left-4 bg-polish-bg border border-polish-dark px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#141414] font-mono">
                      Query Operational Manifest
                    </label>
                    
                    <div className="relative mt-2">
                      <Search size={16} className="absolute left-3.5 top-3.5 text-polish-dark/60" />
                      <input
                        type="text"
                        className="w-full pl-11 pr-4 py-3 bg-white border-2 border-polish-dark font-mono text-sm focus:outline-none placeholder:text-polish-dark/40 text-polish-dark"
                        placeholder="Search parameters, e.g. 'Cargo Panama Balboa'..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    {/* Query Suggestion Pills */}
                    <div className="flex flex-wrap items-center gap-2 select-none pt-1">
                      <span className="text-[9px] font-mono text-polish-dark/70 uppercase font-bold">Standard Queries:</span>
                      {['cargo', 'chile terminal', 'container canal', 'seafood lemon', 'DP World'].map((s) => (
                        <button
                          key={s}
                          onClick={() => setSearchQuery(s)}
                          className="text-[10px] font-mono px-2 py-1 bg-[#D8D7D3] hover:bg-polish-dark hover:text-white border border-polish-dark text-polish-dark cursor-pointer transition-all"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Computational Intersection Flow Trace */}
                  <div className="flex-1 overflow-y-auto">
                    <SearchVisualizer query={searchQuery} index={index} />
                  </div>

                  {/* Result output list visually parsed */}
                  {searchQuery.trim() && (
                    <div className="bg-white border-2 border-polish-dark p-4 space-y-2.5 shadow-[4px_4px_0px_0px_#141414]">
                      <span className="text-[10px] font-mono uppercase font-bold text-polish-dark/70 block border-b border-polish-dark pb-1.5 italic">
                        Filtered Multi-Country Logistics Sources
                      </span>
                      {Object.keys(activeResults).length > 0 ? (
                        <div className="space-y-2 max-h-[180px] overflow-y-auto">
                          {Object.entries(activeResults).map(([file, title]) => {
                            const matchingDoc = documents.find(d => d.fileName === file);
                            return (
                              <div
                                key={file}
                                onClick={() => {
                                  if (matchingDoc) {
                                    setSelectedDocId(matchingDoc.id);
                                    setActiveTab('documents');
                                  }
                                }}
                                className="p-3 bg-polish-panel border border-[#141414] flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs hover:bg-[#3375B8] hover:text-white transition-all group cursor-pointer shadow-sm hover:translate-y-[-1px] duration-150"
                              >
                                <div className="min-w-0 pr-2">
                                  <span className="text-[9px] font-mono text-stanford-cardinal group-hover:text-stanford-gold font-bold block select-none uppercase tracking-wide">
                                    FILE: ./{file}
                                  </span>
                                  <h5 className="font-bold font-sans text-sm tracking-tight text-polish-dark group-hover:text-white mt-0.5">
                                    {title}
                                  </h5>
                                  <p className="text-[10px] font-mono text-polish-dark/60 group-hover:text-white/75 mt-1 select-all">
                                    Path index load: ./latam_port_data/{file}
                                  </p>
                                </div>
                                <div className="mt-2 sm:mt-0 flex items-center gap-1.5 shrink-0">
                                  <span className="text-[9.5px] font-mono font-bold text-polish-dark bg-[#F5C344] border border-[#141414] px-2.5 py-1 px-3 shadow-[1.5px_1.5px_0px_0px_#141414] group-hover:bg-white group-hover:text-stanford-cardinal group-hover:shadow-[1.5px_1.5px_0px_0px_rgba(255,255,255,0.4)] transition-all uppercase tracking-wide whitespace-nowrap">
                                    👉 GO TO 2. MARITIME DATABASE
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="text-center py-4 bg-polish-panel border border-dashed border-polish-dark/40 text-[11px] text-polish-dark/60 font-mono">
                          [-] No active terminal documents match the parameters query.
                        </div>
                      )}
                    </div>
                  )}

                </div>

              </div>
            )}

            {activeTab === 'documents' && (
              <DocumentManager
                documents={documents}
                activeDocId={selectedDocId}
                setActiveDocId={setSelectedDocId}
                onAddDocument={handleAddDocument}
                onUpdateDocument={handleUpdateDocument}
                onDeleteDocument={handleDeleteDocument}
              />
            )}

            {activeTab === 'index' && (
              <InvertedIndexViewer
                index={index}
                highlightedTerm={highlightedTerm}
                onTermClick={(term) => setHighlightedTerm(term)}
              />
            )}

            {activeTab === 'code' && (
              <PythonCodeViewer />
            )}
          </div>

        </section>

      </main>

      {/* Clean Global Footer */}
      <footer className="bg-polish-dark text-polish-bg py-6 border-t-2 border-polish-dark select-none mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[10.5px] text-polish-bg/70 font-mono">
          <div className="flex items-center gap-1.5">
            <Compass size={14} className="text-emerald-400" />
            <span>Stanford Code in Place 2024 final project submission.</span>
          </div>
          <div>
            <span>Bajillion Logistics Engine © 2026.</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
