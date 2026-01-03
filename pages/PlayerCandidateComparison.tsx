
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PLAYERS, CANDIDATES } from '../constants';
import { Player, Candidate } from '../types';

type ViewMode = 'selection' | 'comparison';

const PlayerCandidateComparison: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('selection');
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);
  
  const navigate = useNavigate();

  const activePlayer = PLAYERS.find(p => p.id === selectedPlayerId);
  const candidate = CANDIDATES.find(c => c.id === selectedCandidateId);

  const categories = [
    { label: 'POINT GUARD', positions: ['Point Guard', 'Guard'] },
    { label: 'SHOOTING GUARD', positions: ['Shooting Guard', 'Guard'] },
    { label: 'SMALL FORWARD', positions: ['Small Forward', 'Forward'] },
    { label: 'POINT FORWARD', positions: ['Point Forward', 'Power Forward', 'Forward'] },
    { label: 'CENTER', positions: ['Center', 'Center - Forward'] },
  ];

  const profileRows = [
    { label: 'NAMA', playerKey: 'name', candidateKey: 'name' },
    { label: 'UMUR', playerKey: 'age', candidateKey: 'age' },
    { label: 'NEGARA', playerKey: 'country', candidateKey: 'country' },
    { label: 'UNIV', playerKey: 'university', candidateKey: 'university' },
    { label: 'TINGGI', playerKey: 'height', candidateKey: 'height' },
    { label: 'BERAT', playerKey: 'weight', candidateKey: 'weight' },
    { label: 'WINGSPAN', playerKey: 'wingspan', candidateKey: 'wingspan' },
  ];

  const statsRows = [
    { label: 'G', playerKey: 'summaryStats.gp', candidateKey: 'stats.gp' },
    { label: 'PTS/G', playerKey: 'summaryStats.ppg', candidateKey: 'stats.ppg' },
    { label: 'RB/G', playerKey: 'summaryStats.rpg', candidateKey: 'stats.rpg' },
    { label: 'AST/G', playerKey: 'summaryStats.apg', candidateKey: 'stats.apg' },
    { label: 'BLK/G', playerKey: 'summaryStats.bpg', candidateKey: 'stats.bpg' },
    { label: 'STL/G', playerKey: 'summaryStats.spg', candidateKey: 'stats.spg' },
    { label: 'FG', playerKey: 'summaryStats.fg', candidateKey: 'stats.fg' },
    { label: 'FGA', playerKey: 'summaryStats.fga', candidateKey: 'stats.fga' },
    { label: 'FG%', playerKey: 'summaryStats.fgPct', candidateKey: 'stats.fgPct' },
    { label: '3P', playerKey: 'summaryStats.p3', candidateKey: 'stats.p3' },
    { label: '3PA', playerKey: 'summaryStats.p3a', candidateKey: 'stats.p3a' },
    { label: '3P%', playerKey: 'summaryStats.p3Pct', candidateKey: 'stats.p3Pct' },
    { label: 'FT', playerKey: 'summaryStats.ft', candidateKey: 'stats.ft' },
    { label: 'FTA', playerKey: 'summaryStats.fta', candidateKey: 'stats.fta' },
    { label: 'FT%', playerKey: 'summaryStats.ftPct', candidateKey: 'stats.ftPct' },
    { label: 'TPG', playerKey: 'summaryStats.tpg', candidateKey: 'stats.tpg' },
  ];

  const getNestedValue = (obj: any, path: string) => {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  };

  if (viewMode === 'comparison' && activePlayer && candidate) {
    return (
      <div className="p-8 lg:p-12 max-w-7xl mx-auto min-h-screen bg-white">
        <div className="flex flex-col items-center relative mb-12">
          <button 
            onClick={() => setViewMode('selection')}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center"
          >
            <span className="material-icons text-slate-600">arrow_back</span>
          </button>
          <div className="bg-slate-200 px-16 py-4 rounded-2xl shadow-sm border border-slate-300/50">
            <h1 className="text-xl font-black text-slate-700 uppercase tracking-[0.2em]">Perbandingan Pemain & Calon Pemain</h1>
          </div>
        </div>

        <div className="max-w-5xl mx-auto border border-slate-100 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50">
          {/* Photos Header */}
          <div className="grid grid-cols-12 bg-slate-50 border-b border-slate-100">
            <div className="col-span-5 p-10 flex flex-col items-center justify-center border-r-4 border-blue-500 bg-blue-50/20">
              <div className="relative">
                <div className="w-48 h-48 rounded-full bg-slate-200 border-8 border-white shadow-xl overflow-hidden flex items-center justify-center">
                  <img src={activePlayer.image} alt={activePlayer.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-2 -left-4 w-12 h-12 bg-white rounded-full border-2 border-slate-200 flex items-center justify-center shadow-md">
                   <span className="text-[10px] font-black text-slate-500">#{activePlayer.jerseyNumber}</span>
                </div>
                <div className="absolute -bottom-2 -right-4 w-12 h-12 bg-white rounded-full border-2 border-slate-200 flex items-center justify-center shadow-md">
                   <span className="text-[10px] font-black text-slate-500">{activePlayer.positionAbbr}</span>
                </div>
              </div>
            </div>
            
            <div className="col-span-2 flex items-center justify-center bg-slate-100/50">
               <div className="text-2xl font-black text-slate-300 italic uppercase">VS</div>
            </div>

            <div className="col-span-5 p-10 flex flex-col items-center justify-center bg-slate-50/50">
              <div className="relative">
                <div className="w-48 h-48 rounded-full bg-slate-200 border-8 border-white shadow-xl overflow-hidden flex items-center justify-center">
                  <img src={candidate.image} alt={candidate.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-2 -right-4 w-12 h-12 bg-white rounded-full border-2 border-slate-200 flex items-center justify-center shadow-md">
                   <span className="text-[10px] font-black text-slate-500">CAND</span>
                </div>
                <div className="absolute -bottom-2 -left-4 w-12 h-12 bg-white rounded-full border-2 border-slate-200 flex items-center justify-center shadow-md">
                   <span className="text-[10px] font-black text-slate-500">{candidate.positionAbbr}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Labels and Rows */}
          <div className="bg-slate-900 py-3 text-center border-t border-slate-800">
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">PROFILE</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {profileRows.map((row) => (
              <div key={row.label} className="grid grid-cols-12 bg-white group hover:bg-slate-50/80 transition-colors">
                <div className="col-span-5 p-4 text-center font-bold text-xs text-slate-700">{getNestedValue(activePlayer, row.playerKey)}</div>
                <div className="col-span-2 p-4 text-center bg-slate-50/50 border-x border-slate-100">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{row.label}</span>
                </div>
                <div className="col-span-5 p-4 text-center font-bold text-xs text-slate-700">{getNestedValue(candidate, row.candidateKey)}</div>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 py-3 text-center border-t border-slate-800">
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">SEASON STATS</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {statsRows.map((row) => (
              <div key={row.label} className="grid grid-cols-12 bg-white group hover:bg-slate-50/80 transition-colors">
                <div className="col-span-5 p-4 text-center font-black text-sm text-slate-900">{getNestedValue(activePlayer, row.playerKey)}</div>
                <div className="col-span-2 p-4 text-center bg-slate-50/50 border-x border-slate-100">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{row.label}</span>
                </div>
                <div className="col-span-5 p-4 text-center font-black text-sm text-slate-900">{getNestedValue(candidate, row.candidateKey)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto min-h-screen bg-white">
      <div className="w-full max-w-5xl mx-auto mb-10">
        <div className="bg-slate-200 rounded-2xl py-8 text-center shadow-sm border border-slate-300/50 relative overflow-hidden">
          <h1 className="text-3xl font-extrabold text-slate-700 tracking-[0.05em] uppercase relative z-10">Perbandingan Pemain & Calon Pemain</h1>
        </div>
        <p className="text-right text-[10px] font-black text-slate-400 mt-4 tracking-widest uppercase italic">* pilih 1 pemain & 1 calon pemain untuk dibandingkan</p>
      </div>

      <div className="max-w-6xl mx-auto space-y-16">
        {/* PEMAIN AKTIF SECTION */}
        <section className="space-y-8">
           <div className="inline-block px-8 py-3 bg-slate-200 border border-slate-300/40 rounded-xl shadow-sm">
             <h2 className="text-xs font-black text-slate-600 tracking-widest uppercase">PEMAIN AKTIF</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
             {categories.map((cat) => (
               <div key={`p-${cat.label}`} className="space-y-4">
                 <div className="bg-slate-100/50 py-3 text-center rounded-lg border border-slate-200 shadow-sm">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest truncate block px-1">{cat.label}</span>
                 </div>
                 <div className="space-y-3">
                    {PLAYERS.filter(p => cat.positions.some(pos => p.position.includes(pos))).map(p => (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPlayerId(p.id)}
                        className={`w-full flex items-center gap-3 p-3 rounded-2xl border transition-all ${
                          selectedPlayerId === p.id 
                            ? 'bg-white border-primary shadow-xl ring-2 ring-primary/10' 
                            : 'bg-slate-50 border-slate-100 hover:bg-white hover:shadow-lg'
                        }`}
                      >
                        <div className="w-10 h-10 rounded-full bg-slate-200 shrink-0 overflow-hidden border border-slate-100 shadow-inner">
                          <img src={p.image} className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1 text-left">
                          <p className="text-[9px] font-black text-slate-800 uppercase truncate">{p.name}</p>
                          <p className="text-[7px] font-bold text-slate-400 uppercase tracking-tighter">#{p.jerseyNumber} • {p.positionAbbr}</p>
                        </div>
                      </button>
                    ))}
                    {PLAYERS.filter(p => cat.positions.some(pos => p.position.includes(pos))).length === 0 && (
                      <div className="h-12 border border-dashed border-slate-200 rounded-2xl flex items-center justify-center opacity-30">
                        <span className="material-icons text-slate-300 text-sm">person_off</span>
                      </div>
                    )}
                 </div>
               </div>
             ))}
           </div>
        </section>

        {/* CALON PEMAIN SECTION */}
        <section className="space-y-8">
           <div className="inline-block px-8 py-3 bg-slate-200 border border-slate-300/40 rounded-xl shadow-sm">
             <h2 className="text-xs font-black text-slate-600 tracking-widest uppercase">CALON PEMAIN</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
             {categories.map((cat) => (
               <div key={`c-${cat.label}`} className="space-y-4">
                 <div className="bg-slate-100/50 py-3 text-center rounded-lg border border-slate-200 shadow-sm">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest truncate block px-1">{cat.label}</span>
                 </div>
                 <div className="space-y-3">
                    {CANDIDATES.filter(c => cat.positions.some(pos => c.position.includes(pos))).map(c => (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCandidateId(c.id)}
                        className={`w-full flex items-center gap-3 p-3 rounded-2xl border transition-all ${
                          selectedCandidateId === c.id 
                            ? 'bg-white border-primary shadow-xl ring-2 ring-primary/10' 
                            : 'bg-slate-50 border-slate-100 hover:bg-white hover:shadow-lg'
                        }`}
                      >
                        <div className="w-10 h-10 rounded-full bg-slate-200 shrink-0 overflow-hidden border border-slate-100 shadow-inner">
                          <img src={c.image} className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1 text-left">
                          <p className="text-[9px] font-black text-slate-800 uppercase truncate">{c.name}</p>
                          <p className="text-[7px] font-bold text-slate-400 uppercase tracking-tighter">{c.positionAbbr}</p>
                        </div>
                      </button>
                    ))}
                    {CANDIDATES.filter(c => cat.positions.some(pos => c.position.includes(pos))).length === 0 && (
                      <div className="h-12 border border-dashed border-slate-200 rounded-2xl flex items-center justify-center opacity-30">
                        <span className="material-icons text-slate-300 text-sm">person_off</span>
                      </div>
                    )}
                 </div>
               </div>
             ))}
           </div>
        </section>

        {/* CONFIRM BUTTON */}
        <div className="pt-10 flex justify-center sticky bottom-10 z-30">
          <button 
            disabled={!selectedPlayerId || !selectedCandidateId}
            onClick={() => setViewMode('comparison')}
            className={`px-24 py-5 rounded-xl text-[11px] font-black tracking-[0.4em] uppercase transition-all shadow-2xl border-4 border-white active:scale-95 ${
              (selectedPlayerId && selectedCandidateId)
                ? 'bg-slate-300 text-slate-700 hover:bg-slate-400 cursor-pointer shadow-slate-200' 
                : 'bg-slate-100 text-slate-300 cursor-not-allowed border-slate-50'
            }`}
          >
            CONFIRM
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCandidateComparison;
