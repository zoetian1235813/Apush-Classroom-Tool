
import React, { useState } from 'react';
import { unit1Data, unit2Data, unit3Data, unit4Data, unit5Data, unit6Data, unit7Data, unit8Data } from './data';
import SectionCard from './components/SectionCard';

const App: React.FC = () => {
  const [currentUnit, setCurrentUnit] = useState<'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8'>('8');
  // New state for study mode: 'reveal' (Phase 1) or 'dragdrop' (Phase 2)
  const [studyMode, setStudyMode] = useState<'reveal' | 'dragdrop'>('reveal');

  const unitDataMap = {
    '1': unit1Data,
    '2': unit2Data,
    '3': unit3Data,
    '4': unit4Data,
    '5': unit5Data,
    '6': unit6Data,
    '7': unit7Data,
    '8': unit8Data
  };

  const currentData = unitDataMap[currentUnit];

  const handlePrintClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setTimeout(() => {
      window.print();
    }, 50);
  };

  const getUnitPeriod = (unit: string) => {
    switch(unit) {
      case '1': return '1491 – 1607';
      case '2': return '1607 – 1754';
      case '3': return '1754 – 1800';
      case '4': return '1800 – 1848';
      case '5': return '1844 – 1877';
      case '6': return '1865 – 1898';
      case '7': return '1890 – 1945';
      case '8': return '1945 – 1980';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar - No Print */}
      <aside className="no-print w-24 bg-slate-900 min-h-screen flex flex-col items-center py-8 sticky top-0 border-r border-slate-800 z-[60] shrink-0 overflow-y-auto no-scrollbar">
        <div className="mb-8 shrink-0">
           <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/30">AP</div>
        </div>
        <nav className="flex flex-col gap-4 pb-8">
          {['1', '2', '3', '4', '5', '6', '7', '8'].map((unit) => (
            <button 
              key={unit}
              onClick={() => setCurrentUnit(unit as any)}
              className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center transition-all shrink-0 ${currentUnit === unit ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
            >
              <span className="text-[10pt] font-black">U{unit}</span>
              <span className="text-[6pt] font-bold uppercase tracking-tighter mt-0.5">{getUnitPeriod(unit).split(' ')[0]}</span>
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex-grow">
        {/* Header */}
        <div className="no-print bg-white/90 backdrop-blur shadow-md border-b p-4 sticky top-0 z-50 flex justify-between items-center px-8">
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">APUSH Unit {currentUnit} Master Guide</h1>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{getUnitPeriod(currentUnit)} • {studyMode === 'reveal' ? 'Phase 1: Concept Review' : 'Phase 2: Active Application'}</p>
          </div>

          <div className="flex items-center gap-6">
            {/* Mode Switcher */}
            <div className="bg-slate-100 p-1 rounded-lg flex border border-slate-200 shadow-inner">
              <button
                onClick={() => setStudyMode('reveal')}
                className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${studyMode === 'reveal' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Phase 1: Scratch-off
              </button>
              <button
                onClick={() => setStudyMode('dragdrop')}
                className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${studyMode === 'dragdrop' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Phase 2: Drag & Drop
              </button>
            </div>

            <button 
              type="button"
              onClick={handlePrintClick}
              className="bg-slate-900 hover:bg-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm shadow-xl flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
              Print
            </button>
          </div>
        </div>

        {/* A4 Pages Wrapper */}
        <div className="flex flex-col items-center gap-12 mt-10">
          
          {/* Main Content Pages - Dynamic Page Flow */}
          <div className="a4-page relative overflow-visible">
            <header className="border-b-8 border-slate-900 pb-4 mb-10 flex justify-between items-end">
              <div>
                <div className="text-3xl font-black uppercase tracking-tighter text-slate-900 leading-none">AP US History Guide</div>
                <div className="text-lg font-bold text-blue-600 uppercase mt-1">Period {currentUnit}: {getUnitPeriod(currentUnit)}</div>
              </div>
              <div className="text-right">
                <div className="text-[10pt] font-black text-slate-400 uppercase tracking-widest">Unit {currentUnit} Comprehensive</div>
                <div className="text-[9pt] font-bold bg-slate-100 px-2 py-0.5 rounded mt-1">
                  {studyMode === 'reveal' ? 'Review Mode' : 'Practice Mode'}
                </div>
              </div>
            </header>
            
            <div className="space-y-4">
              {currentData.map(section => (
                <SectionCard key={section.id} section={section} studyMode={studyMode} />
              ))}
            </div>
            
            <footer className="mt-12 flex justify-between items-center text-[9pt] font-black text-slate-300 border-t pt-4 uppercase tracking-widest">
               <span>Official Study Resource</span>
               <span>Page 1</span>
            </footer>
          </div>

          {/* Answer Key Page (Unlocked Only) */}
          <div className="a4-page relative overflow-hidden bg-white">
            <header className="border-b-8 border-red-600 pb-4 mb-10 flex justify-between items-end">
              <div>
                <div className="text-3xl font-black uppercase tracking-tighter text-slate-900 leading-none">Official Answer Key</div>
                <div className="text-lg font-bold text-red-600 uppercase mt-1">Unit {currentUnit} Analysis</div>
              </div>
              <div className="text-right">
                <div className="text-[10pt] font-black text-slate-400 uppercase">Analysis Pack</div>
                <div className="text-[9pt] font-bold bg-red-50 text-red-600 px-2 py-0.5 rounded mt-1">Strictly Confidential</div>
              </div>
            </header>

            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 overflow-y-auto max-h-[230mm]">
                {currentData.map(section => (
                  <div key={section.id} className="break-inside-avoid">
                    {section.practiceQuestions.length > 0 && (
                      <>
                        <div className="bg-slate-900 text-white px-4 py-1 text-xs font-black uppercase inline-block mb-3">Topic {section.id} Analysis</div>
                        <div className="space-y-4">
                          {section.practiceQuestions.map(q => (
                            <div key={q.id} className="border border-slate-100 p-4 rounded-xl bg-slate-50/50">
                              <div className="flex items-start gap-3">
                                <span className="bg-slate-900 text-white w-6 h-6 rounded-full flex items-center justify-center font-black text-[10px] shrink-0 mt-0.5">{q.id}</span>
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-black text-slate-900 text-sm italic">Correct Answer:</span>
                                    <span className="bg-red-600 text-white px-2 py-0.5 rounded text-sm font-black">({q.answer || 'TBD'})</span>
                                  </div>
                                  <p className="text-[9pt] text-slate-600 leading-relaxed italic border-l-2 border-red-200 pl-3">
                                    <span className="font-bold text-slate-800 uppercase text-[8pt] block mb-1">History Analysis:</span>
                                    {q.explanation || 'Refer to text for detailed conceptual synthesis.'}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <footer className="absolute bottom-8 left-15 right-15 text-center text-[9pt] text-slate-300 font-bold border-t pt-4 uppercase tracking-widest">Master Analysis Pack</footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
