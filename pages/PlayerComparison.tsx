
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PLAYERS } from '../constants';
import { Player } from '../types';

const PlayerComparison: React.FC = () => {
  const navigate = useNavigate();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  const togglePlayer = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((pid) => pid !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const selectedPlayers = PLAYERS.filter((p) => selectedIds.includes(p.id));

  // Category sorting logic based on basketball positions
  const categories = [
    { title: 'POINT GUARD', positions: ['Guard'] },
    { title: 'SHOOTING GUARD', positions: ['Guard'] },
    { title: 'SMALL FORWARD', positions: ['Forward'] },
    { title: 'POWER FORWARD', positions: ['Forward', 'Center - Forward'] },
    { title: 'CENTER', positions: ['Center', 'Center - Forward'] },
  ];

  const StatRow = ({ label, values, isHeader }: { label: string; values: (string | number)[]; isHeader?: boolean }) => {
    if (isHeader) {
      return (
        <div className="bg-slate-200 py-1.5 px-4 text-center border-y border-slate-300 mt-2 first:mt-0">
          <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{label}</span>
        </div>
      );
    }

    const isTwo = values.length === 2;

    return (
      <div className={`grid ${isTwo ? 'grid-cols-5' : 'grid-cols-4'} items-center border-b border-slate-100 last:border-0`}>
        {isTwo ? (
          <>
            <div className="col-span-2 py-3 px-6 text-center text-sm font-bold text-slate-800">{values[0]}</div>
            <div className="col-span-1 bg-slate-100 py-3 text-center">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
            </div>
            <div className="col-span-2 py-3 px-6 text-center text-sm font-bold text-slate-800">{values[1]}</div>
          </>
        ) : (
          <>
            <div className="col-span-1 bg-slate-100 py-3 text-center border-r border-slate-200">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
            </div>
            {values.map((v, i) => (
              <div key={i} className="col-span-1 py-3 px-2 text-center text-sm font-bold text-slate-800 border-r border-slate-100 last:border-0">{v}</div>
            ))}
          </>
        )}
      </div>
    );
  };

  if (showComparison) {
    return (
      <div className="p-8 lg:p-12 max-w-7xl mx-auto bg-white min-h-screen">
        <div className="flex items-center gap-6 mb-12">
          <button 
            onClick={() => setShowComparison(false)}
            className="w-10 h-10 bg-white border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center shrink-0"
          >
            <span className="material-icons text-slate-600">arrow_back</span>
          </button>
          <div className="flex-1 bg-slate-200 h-[56px] rounded-xl text-center border border-slate-300 shadow-sm flex items-center justify-center">
            <h1 className="text-xl font-black text-slate-700 tracking-[0.2em] uppercase">Perbandingan Pemain</h1>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Header Row: Photos, Dynamic Jersey Number, and Position Abbreviation */}
          <div className={`grid ${selectedPlayers.length === 2 ? 'grid-cols-5' : 'grid-cols-4'} gap-4 mb-4`}>
            {selectedPlayers.length === 2 ? (
              <>
                <div className="col-span-2 flex flex-col items-center">
                  <div className="relative mb-6">
                    <div className="w-40 h-40 bg-slate-200 rounded-full border-4 border-white shadow-xl overflow-hidden">
                      <img src={selectedPlayers[0].image} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-300 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                      <span className="text-[10px] font-black text-slate-700">{selectedPlayers[0].jerseyNumber}</span>
                    </div>
                    <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-300 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                      <span className="text-[10px] font-black text-slate-700">{selectedPlayers[0].positionAbbr}</span>
                    </div>
                  </div>
                </div>
                <div className="col-span-1"></div>
                <div className="col-span-2 flex flex-col items-center">
                  <div className="relative mb-6">
                    <div className="w-40 h-40 bg-slate-200 rounded-full border-4 border-white shadow-xl overflow-hidden">
                      <img src={selectedPlayers[1].image} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-300 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                      <span className="text-[10px] font-black text-slate-700">{selectedPlayers[1].positionAbbr}</span>
                    </div>
                    <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-300 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                      <span className="text-[10px] font-black text-slate-700">{selectedPlayers[1].jerseyNumber}</span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="col-span-1"></div>
                {selectedPlayers.map((p, i) => (
                  <div key={i} className="col-span-1 flex flex-col items-center">
                    <div className="relative mb-6">
                      <div className="w-32 h-32 bg-slate-200 rounded-full border-4 border-white shadow-xl overflow-hidden">
                        <img src={p.image} className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute -left-2 bottom-2 w-8 h-8 bg-slate-300 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                        <span className="text-[8px] font-black text-slate-700">{p.jerseyNumber}</span>
                      </div>
                      <div className="absolute -right-2 bottom-2 w-8 h-8 bg-slate-300 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                        <span className="text-[8px] font-black text-slate-700">{p.positionAbbr}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <StatRow label="PROFILE" values={[]} isHeader />
            <StatRow label="NAMA" values={selectedPlayers.map(p => p.name)} />
            <StatRow label="UMUR" values={selectedPlayers.map(p => p.age)} />
            <StatRow label="NEGARA" values={selectedPlayers.map(p => p.country)} />
            <StatRow label="TINGGI" values={selectedPlayers.map(p => p.height)} />
            <StatRow label="BERAT" values={selectedPlayers.map(p => p.weight)} />
            <StatRow label="WINGSPAN" values={selectedPlayers.map(p => p.wingspan)} />

            <StatRow label="SEASON STATS" values={[]} isHeader />
            <StatRow label="G" values={selectedPlayers.map(() => "82")} />
            <StatRow label="PTS/G" values={selectedPlayers.map(p => p.summaryStats.ppg)} />
            <StatRow label="RB/G" values={selectedPlayers.map(p => p.summaryStats.rpg)} />
            <StatRow label="AST/G" values={selectedPlayers.map(p => p.summaryStats.apg)} />
            <StatRow label="BLK/G" values={selectedPlayers.map(p => p.summaryStats.bpg)} />
            <StatRow label="STL/G" values={selectedPlayers.map(p => p.summaryStats.spg)} />
            <StatRow label="FG" values={selectedPlayers.map(p => p.summaryStats.fg)} />
            <StatRow label="FGA" values={selectedPlayers.map(p => p.summaryStats.fga)} />
            <StatRow label="FG%" values={selectedPlayers.map(p => p.summaryStats.fgPct)} />
            <StatRow label="3P" values={selectedPlayers.map(p => p.summaryStats.p3)} />
            <StatRow label="3PA" values={selectedPlayers.map(p => p.summaryStats.p3a)} />
            <StatRow label="3P%" values={selectedPlayers.map(p => p.summaryStats.p3Pct)} />
            <StatRow label="FT" values={selectedPlayers.map(p => p.summaryStats.ft)} />
            <StatRow label="FTA" values={selectedPlayers.map(p => p.summaryStats.fta)} />
            <StatRow label="FT%" values={selectedPlayers.map(p => p.summaryStats.ftPct)} />
            <StatRow label="TPG" values={selectedPlayers.map(p => p.summaryStats.tpg)} />
          </div>

          <div className="mt-12 flex justify-center">
            <button 
              onClick={() => navigate('/players')}
              className="bg-black text-white px-10 py-3 rounded-xl text-sm font-black uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all active:scale-95"
            >
              KEMBALI KE STATISTIK
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-8 max-w-full mx-auto bg-white min-h-screen flex flex-col items-center overflow-hidden">
      {/* Selection Header */}
      <div className="w-full max-w-4xl mb-6 text-center">
        <div className="bg-slate-200 h-[64px] rounded-xl flex items-center justify-center mb-4 border border-slate-300 shadow-sm">
          <h1 className="text-2xl font-black text-slate-700 tracking-[0.2em] uppercase">Perbandingan Pemain</h1>
        </div>
        <p className="text-xs font-bold text-slate-400 italic tracking-wide">*pilih 2 pemain maksimal 3 untuk melihat perbandingannya</p>
      </div>

      {/* Categories Grid - Adjusted to fit 5 columns without scroll */}
      <div className="w-full mt-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
          {categories.map((cat) => (
            <div key={cat.title} className="flex flex-col min-w-0">
              <div className="bg-slate-200 py-2.5 text-center rounded-lg mb-3 border border-slate-300 shadow-sm">
                <span className="text-[9px] font-black text-slate-600 tracking-widest uppercase truncate px-1 block">{cat.title}</span>
              </div>
              
              <div className="space-y-2.5">
                {PLAYERS.filter(p => cat.positions.some(pos => p.position.includes(pos))).map((player) => (
                  <button
                    key={player.id}
                    onClick={() => togglePlayer(player.id)}
                    className={`w-full group bg-slate-100 p-2.5 rounded-xl flex items-center gap-2.5 transition-all border-2 ${
                      selectedIds.includes(player.id) 
                        ? 'border-primary shadow-md ring-2 ring-primary/20' 
                        : 'border-transparent hover:bg-slate-200 hover:shadow-sm'
                    }`}
                  >
                    <div className="w-8 h-8 bg-slate-300 rounded-full shrink-0 overflow-hidden border-2 border-white shadow-sm">
                      <img src={player.image} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-left overflow-hidden">
                      <p className="text-[9px] font-black text-slate-800 uppercase truncate tracking-tight">{player.name}</p>
                      <p className="text-[7px] font-bold text-slate-400 uppercase truncate tracking-wider">{player.positionAbbr} • #{player.jerseyNumber}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Confirm */}
      <div className="mt-auto pt-6 pb-4">
        <button
          disabled={selectedIds.length < 2}
          onClick={() => setShowComparison(true)}
          className={`px-12 py-3.5 rounded-xl text-sm font-black uppercase tracking-[0.2em] transition-all active:scale-95 ${
            selectedIds.length >= 2 
              ? 'bg-slate-200 text-slate-800 hover:bg-slate-300 border border-slate-400 shadow-md cursor-pointer' 
              : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200 opacity-60'
          }`}
        >
          CONFIRM
        </button>
      </div>
    </div>
  );
};

export default PlayerComparison;
