
import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PLAYERS } from '../constants';

// Mock detailed match data for demonstration
const MOCK_PERFORMANCE_DATA: Record<string, any[]> = {
  '1': [
    { date: '2025-01-10', opponent: 'Phoenix Suns', min: 35, pts: 41, reb: 8, ast: 9, stl: 2, blk: 1, tov: 3, fg: '56%', p3: '47%', eff: 44 },
    { date: '2025-01-15', opponent: 'Milwaukee Bucks', min: 32, pts: 29, reb: 4, ast: 7, stl: 1, blk: 0, tov: 3, fg: '48%', p3: '39%', eff: 31 },
    { date: '2025-01-18', opponent: 'Dallas Mavericks', min: 31, pts: 35, reb: 3, ast: 5, stl: 3, blk: 1, tov: 4, fg: '54%', p3: '48%', eff: 34 },
    { date: '2025-01-22', opponent: 'Miami Heat', min: 33, pts: 28, reb: 4, ast: 6, stl: 1, blk: 0, tov: 2, fg: '49%', p3: '43%', eff: 30 },
    { date: '2025-01-26', opponent: 'Boston Celtics', min: 34, pts: 32, reb: 5, ast: 8, stl: 2, blk: 0, tov: 3, fg: '51%', p3: '45%', eff: 37 },
    { date: '2025-02-01', opponent: 'NY Knicks', min: 36, pts: 24, reb: 7, ast: 11, stl: 2, blk: 2, tov: 5, fg: '42%', p3: '33%', eff: 28 },
    { date: '2025-02-05', opponent: 'Denver Nuggets', min: 38, pts: 33, reb: 9, ast: 8, stl: 0, blk: 1, tov: 2, fg: '50%', p3: '40%', eff: 39 },
  ],
  '2': [
    { date: '2025-01-12', opponent: 'Chicago Bulls', min: 34, pts: 26, reb: 14, ast: 3, stl: 1, blk: 4, tov: 2, fg: '58%', p3: '25%', eff: 38 },
    { date: '2025-01-16', opponent: 'Portland Blazers', min: 32, pts: 30, reb: 11, ast: 4, stl: 2, blk: 3, tov: 1, fg: '62%', p3: '33%', eff: 42 },
    { date: '2025-01-20', opponent: 'Houston Rockets', min: 30, pts: 22, reb: 15, ast: 2, stl: 1, blk: 5, tov: 3, fg: '54%', p3: '0%', eff: 35 },
    { date: '2025-01-25', opponent: 'Utah Jazz', min: 33, pts: 28, reb: 13, ast: 4, stl: 1, blk: 2, tov: 2, fg: '51%', p3: '20%', eff: 33 },
  ],
  '3': [
    { date: '2025-01-05', opponent: 'Golden State', min: 28, pts: 12, reb: 9, ast: 2, stl: 3, blk: 1, tov: 1, fg: '45%', p3: '25%', eff: 20 },
    { date: '2025-01-11', opponent: 'OKC Thunder', min: 30, pts: 8, reb: 7, ast: 3, stl: 2, blk: 0, tov: 2, fg: '40%', p3: '33%', eff: 15 },
  ]
};

const PlayerDevelopment: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Pending State (for filters before Apply is clicked)
  const [pendingPlayerId, setPendingPlayerId] = useState(id || '1');
  const [pendingRange, setPendingRange] = useState('10 Game Terakhir');
  const [pendingDateFrom, setPendingDateFrom] = useState('2025-01-01');
  const [pendingDateTo, setPendingDateTo] = useState('2025-02-28');

  // Applied State (data only updates based on this)
  const [activeFilters, setActiveFilters] = useState({
    id: id || '1',
    range: '10 Game Terakhir',
    dateFrom: '2025-01-01',
    dateTo: '2025-02-28'
  });

  // Sync initial ID when URL changes
  useEffect(() => {
    if (id) {
      setPendingPlayerId(id);
      setActiveFilters(prev => ({ ...prev, id }));
    }
  }, [id]);

  const player = PLAYERS.find((p) => p.id === activeFilters.id) || PLAYERS[0];

  const handleApply = () => {
    if (!pendingPlayerId || !pendingRange || !pendingDateFrom || !pendingDateTo) {
      alert("Harap pilih semua filter sebelum menerapkan.");
      return;
    }

    setActiveFilters({
      id: pendingPlayerId,
      range: pendingRange,
      dateFrom: pendingDateFrom,
      dateTo: pendingDateTo
    });
    
    // Smoothly update URL without re-rendering everything if only player changed
    if (pendingPlayerId !== id) {
      navigate(`/players/${pendingPlayerId}/development`, { replace: true });
    }
  };

  const filteredData = useMemo(() => {
    const rawData = MOCK_PERFORMANCE_DATA[activeFilters.id] || MOCK_PERFORMANCE_DATA['1'];
    let result = rawData.filter(item => {
      const itemDate = new Date(item.date).getTime();
      const fromDate = new Date(activeFilters.dateFrom).getTime();
      const toDate = new Date(activeFilters.dateTo).getTime();
      return itemDate >= fromDate && itemDate <= toDate;
    });

    if (activeFilters.range === '5 Game Terakhir') {
      result = result.slice(0, 5);
    } else if (activeFilters.range === '10 Game Terakhir') {
      result = result.slice(0, 10);
    }
    return result;
  }, [activeFilters]);

  const averages = useMemo(() => {
    if (filteredData.length === 0) return { pts: '0.0', reb: '0.0', ast: '0.0' };
    const sums = filteredData.reduce((acc, curr) => ({
      pts: acc.pts + curr.pts,
      reb: acc.reb + curr.reb,
      ast: acc.ast + curr.ast,
    }), { pts: 0, reb: 0, ast: 0 });
    return {
      pts: (sums.pts / filteredData.length).toFixed(1),
      reb: (sums.reb / filteredData.length).toFixed(1),
      ast: (sums.ast / filteredData.length).toFixed(1),
    };
  }, [filteredData]);

  // Points for SVG path generation
  const getGraphPath = (key: string, color: string) => {
    if (filteredData.length < 2) return null;
    const width = 1000;
    const height = 300;
    const paddingX = 50;
    const rangeX = width - paddingX * 2;
    
    const maxVal = 50; 
    const points = filteredData.map((d, i) => {
      const x = paddingX + (i * (rangeX / (filteredData.length - 1)));
      const y = height - ((d[key] / maxVal) * height);
      return { x, y };
    });

    const dPath = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;
    return (
      <g>
        <path d={dPath} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="5" fill="white" stroke={color} strokeWidth="2.5" />
        ))}
      </g>
    );
  };

  const isFormValid = pendingPlayerId && pendingRange && pendingDateFrom && pendingDateTo;

  return (
    <div className="p-6 md:p-8 max-w-[1440px] mx-auto bg-[#f8fafc] min-h-screen">
      {/* Symmetric Header Bar */}
      <div className="w-full max-w-3xl mx-auto mb-10 flex items-center justify-center gap-4">
        <button 
          onClick={() => navigate('/players')}
          className="w-10 h-10 bg-white border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center shrink-0"
        >
          <span className="material-icons text-slate-600">arrow_back</span>
        </button>
        <div className="flex-1 bg-slate-200/80 h-[48px] rounded-xl text-center border border-slate-300/40 shadow-sm flex items-center justify-center">
          <h1 className="text-lg font-black text-slate-700 tracking-[0.2em] uppercase">Statistik Pemain</h1>
        </div>
        <div className="w-10 shrink-0 invisible"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Data Visuals & Tables */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Enhanced Filter Row */}
          <div className="flex flex-wrap gap-4 items-end bg-white p-6 rounded-2xl shadow-md border border-slate-100">
            <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nama Pemain — Posisi</label>
              <div className="relative">
                <select 
                  value={pendingPlayerId}
                  onChange={(e) => setPendingPlayerId(e.target.value)}
                  className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer"
                >
                  {PLAYERS.map(p => (
                    <option key={p.id} value={p.id}>{p.name} — {p.position}</option>
                  ))}
                </select>
                <span className="material-icons absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-sm">expand_more</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-1.5 min-w-[150px]">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Rentang Game</label>
              <div className="relative">
                <select 
                  value={pendingRange}
                  onChange={(e) => setPendingRange(e.target.value)}
                  className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-700 outline-none appearance-none cursor-pointer"
                >
                  <option>5 Game Terakhir</option>
                  <option>10 Game Terakhir</option>
                  <option>Musim Reguler</option>
                </select>
                <span className="material-icons absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-sm">expand_more</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Rentang Waktu</label>
              <div className="flex items-center gap-3 bg-slate-100 border border-slate-200 rounded-xl px-4 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-black text-slate-400 uppercase">Dari</span>
                  <input 
                    type="date" 
                    value={pendingDateFrom}
                    onChange={(e) => setPendingDateFrom(e.target.value)}
                    className="bg-transparent text-[11px] font-black text-slate-700 outline-none w-32 cursor-pointer"
                  />
                </div>
                <div className="w-[1px] h-4 bg-slate-300"></div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-black text-slate-400 uppercase">Hingga</span>
                  <input 
                    type="date" 
                    value={pendingDateTo}
                    onChange={(e) => setPendingDateTo(e.target.value)}
                    className="bg-transparent text-[11px] font-black text-slate-700 outline-none w-32 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <button 
              onClick={handleApply}
              disabled={!isFormValid}
              className={`px-8 h-[44px] rounded-xl text-[10px] font-black uppercase tracking-[0.15em] transition-all shadow-lg active:scale-95 ${
                isFormValid 
                  ? 'bg-black text-white hover:bg-slate-800 shadow-black/10' 
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              }`}
            >
              Terapkan
            </button>
          </div>

          {/* Statistics Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    {['Tanggal', 'Lawan', 'MIN', 'PTS', 'REB', 'AST', 'STL', 'BLK', 'TOV', 'FG%', '3PT%', 'EFF'].map((head) => (
                      <th key={head} className="px-5 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-4 text-[11px] font-bold text-slate-500 whitespace-nowrap">{row.date}</td>
                      <td className="px-5 py-4 text-[11px] font-black text-slate-800 uppercase whitespace-nowrap">{row.opponent}</td>
                      <td className="px-5 py-4 text-[11px] font-bold text-slate-600 text-center">{row.min}</td>
                      <td className="px-5 py-4 text-[11px] font-black text-slate-800 text-center">{row.pts}</td>
                      <td className="px-5 py-4 text-[11px] font-bold text-slate-600 text-center">{row.reb}</td>
                      <td className="px-5 py-4 text-[11px] font-bold text-slate-600 text-center">{row.ast}</td>
                      <td className="px-5 py-4 text-[11px] font-bold text-slate-600 text-center">{row.stl}</td>
                      <td className="px-5 py-4 text-[11px] font-bold text-slate-600 text-center">{row.blk}</td>
                      <td className="px-5 py-4 text-[11px] font-bold text-slate-600 text-center">{row.tov}</td>
                      <td className="px-5 py-4 text-[11px] font-bold text-slate-600 text-center">{row.fg}</td>
                      <td className="px-5 py-4 text-[11px] font-bold text-slate-600 text-center">{row.p3}</td>
                      <td className="px-5 py-4 text-[11px] font-black text-primary text-center">{row.eff}</td>
                    </tr>
                  ))}
                  {filteredData.length === 0 && (
                    <tr>
                      <td colSpan={12} className="px-5 py-24 text-center">
                        <div className="flex flex-col items-center gap-2 opacity-40">
                          <span className="material-icons text-4xl">event_busy</span>
                          <span className="text-[10px] font-black uppercase tracking-widest">Tidak ada data untuk periode ini</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Performance Graph Card - Symmetrical Design */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.25em]">Grafik Performa</h3>
              <div className="flex gap-6">
                {[
                  { color: 'bg-blue-500', label: 'Poin' },
                  { color: 'bg-emerald-500', label: 'Rebound' },
                  { color: 'bg-orange-500', label: 'Assist' }
                ].map(legend => (
                  <div key={legend.label} className="flex items-center gap-2.5">
                    <div className={`w-3 h-3 ${legend.color} rounded-sm shadow-sm`}></div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{legend.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative w-full h-72">
              <svg className="w-full h-full" viewBox="0 0 1000 300" preserveAspectRatio="none">
                {[0, 60, 120, 180, 240, 300].map((y) => (
                  <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="#f1f5f9" strokeWidth="1" />
                ))}
                
                {getGraphPath('pts', '#3b82f6')}
                {getGraphPath('reb', '#10b981')}
                {getGraphPath('ast', '#f59e0b')}
              </svg>
              
              {/* Perfectly Centered Date Labels */}
              <div className="absolute left-0 right-0 -bottom-8 flex justify-between px-[50px]">
                {filteredData.map((d, i) => (
                  <div key={d.date} className="relative w-0 flex justify-center">
                    <span className="text-[9px] font-black text-slate-400 tracking-wider whitespace-nowrap bg-white px-2 py-1 rounded">
                      {d.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="h-6"></div>
          </div>
        </div>

        {/* Right Sidebar: Profile, Averages, Notes */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Player Identity Card - Vibrant Colors */}
          <div className="bg-slate-200 rounded-3xl p-6 shadow-sm border border-slate-300/50 flex items-center gap-4">
            <div className="w-20 h-24 bg-white/60 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden border-2 border-white shadow-inner">
               <img src={player.image} alt={player.name} className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden">
              <h4 className="text-lg font-black text-slate-800 leading-tight truncate">{player.name}</h4>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{player.position} • #30</p>
            </div>
          </div>

          {/* Average Stats Card */}
          <div className="bg-slate-200 rounded-3xl p-6 shadow-sm border border-slate-300/50">
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'AVG Poin', val: averages.pts },
                { label: 'AVG Reb', val: averages.reb },
                { label: 'AVG Ast', val: averages.ast }
              ].map((avg) => (
                <div key={avg.label} className="bg-slate-50/50 rounded-2xl p-3 text-center border border-white/40">
                  <span className="block text-[8px] font-black text-slate-400 uppercase mb-1 whitespace-nowrap">{avg.label}</span>
                  <span className="text-lg font-black text-slate-800">{avg.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Catatan & Rekomendasi Card */}
          <div className="bg-slate-200 rounded-3xl p-6 shadow-sm border border-slate-300/50 min-h-[240px] flex flex-col">
            <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Catatan & Rekomendasi</h5>
            <div className="space-y-4 flex-1">
              <div className="bg-white/40 p-4 rounded-xl border border-white/60">
                <p className="text-xs font-medium text-slate-600 italic leading-relaxed">
                  "Konsistensi dalam mencetak poin di atas 25 per game sangat stabil. Perlu meningkatkan akurasi lemparan bebas."
                </p>
              </div>
              <div className="space-y-2 px-1">
                <div className="h-2 w-full bg-slate-300/40 rounded-full"></div>
                <div className="h-2 w-2/3 bg-slate-300/40 rounded-full"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PlayerDevelopment;
