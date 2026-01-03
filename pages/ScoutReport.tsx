
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CANDIDATES, SCOUT_REPORTS } from '../constants';
import { ScoutStatus } from '../types';

const ScoutReport: React.FC = () => {
  const navigate = useNavigate();
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  const selectedReport = SCOUT_REPORTS.find(r => r.id === selectedReportId);
  const candidate = selectedReport ? CANDIDATES.find(c => c.id === selectedReport.candidateId) : null;

  const Banner = ({ title, showBack }: { title: string; showBack?: boolean }) => (
    <div className="w-full max-w-5xl mx-auto mb-10 flex items-center gap-4">
      {showBack && (
        <button 
          onClick={() => setSelectedReportId(null)}
          className="w-12 h-12 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center shrink-0"
        >
          <span className="material-icons text-slate-600">arrow_back</span>
        </button>
      )}
      <div className="flex-1 bg-slate-200 rounded-2xl py-6 text-center shadow-sm border border-slate-300/50 relative overflow-hidden flex items-center justify-center min-h-[64px]">
        <h1 className="text-2xl font-black text-slate-700 tracking-[0.2em] uppercase relative z-10">{title}</h1>
      </div>
      {showBack && <div className="w-12 invisible"></div>}
    </div>
  );

  const getStatusStyle = (status: ScoutStatus) => {
    switch (status) {
      case 'POTENSIAL': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'LAYAK TRIAL': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'BUTUH PENGAMATAN': return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  // List View
  if (!selectedReportId) {
    return (
      <div className="p-8 lg:p-12 max-w-7xl mx-auto min-h-screen bg-white">
        <Banner title="Laporan Scout" />

        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <span className="bg-slate-200 text-slate-700 font-black px-8 py-3 rounded-xl text-[10px] tracking-widest uppercase border border-slate-300/50 shadow-sm">
              Daftar Laporan
            </span>
          </div>

          <div className="space-y-4">
            {SCOUT_REPORTS.map((report) => {
              const c = CANDIDATES.find(cand => cand.id === report.candidateId);
              if (!c) return null;

              return (
                <button
                  key={report.id}
                  onClick={() => setSelectedReportId(report.id)}
                  className="w-full group bg-white border border-slate-100 p-6 rounded-3xl flex flex-col md:flex-row md:items-center gap-6 text-left transition-all hover:shadow-xl hover:shadow-slate-200/50 hover:scale-[1.01] hover:border-primary/20 relative overflow-hidden"
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                    report.status === 'POTENSIAL' ? 'bg-emerald-500' : 
                    report.status === 'LAYAK TRIAL' ? 'bg-blue-500' : 'bg-amber-500'
                  }`}></div>

                  <div className="flex items-center gap-6 flex-1">
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 border-2 border-white shadow-inner overflow-hidden shrink-0">
                      <img src={c.image} alt={c.name} className="w-full h-full object-cover grayscale brightness-110" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-base font-black text-slate-800 uppercase tracking-tight truncate">{c.name}</h3>
                        <span className={`px-3 py-0.5 rounded-full text-[8px] font-black border uppercase tracking-widest ${getStatusStyle(report.status)}`}>
                          {report.status}
                        </span>
                      </div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <span>{c.position}</span>
                        <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                        <span>{c.height}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 md:border-x border-slate-50 md:px-10">
                    {[
                      { label: 'PPG', val: c.stats.ppg },
                      { label: 'AST', val: c.stats.apg },
                      { label: 'REB', val: c.stats.rpg }
                    ].map(stat => (
                      <div key={stat.label} className="text-center bg-slate-50/50 rounded-xl px-4 py-2 border border-slate-100/50">
                        <span className="block text-[8px] font-black text-slate-400 uppercase mb-0.5">{stat.label}</span>
                        <span className="text-sm font-black text-slate-800">{stat.val}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-10 md:min-w-[120px]">
                    <div className="text-right">
                      <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Dibuat Pada</span>
                      <span className="text-[10px] font-bold text-slate-600">{report.createdAt}</span>
                    </div>
                    <span className="material-icons text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all">arrow_forward</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Detail View
  if (selectedReport && candidate) {
    return (
      <div className="p-8 lg:p-12 max-w-7xl mx-auto min-h-screen bg-white">
        <Banner title="Laporan Scout" showBack />

        <div className="max-w-6xl mx-auto grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-4 flex flex-col items-center">
             <div className="w-64 h-64 rounded-full bg-slate-200 border-8 border-white shadow-2xl flex items-center justify-center overflow-hidden mb-6 relative group">
                <img src={candidate.image} alt={candidate.name} className="w-full h-full object-cover grayscale brightness-110" />
                <div className="absolute inset-0 bg-slate-400/10 flex items-center justify-center text-slate-500 font-black tracking-widest uppercase opacity-40 text-2xl rotate-[-20deg] pointer-events-none">
                  FOTO
                </div>
             </div>
             <div className="text-center">
                <span className={`px-6 py-2 rounded-full text-[10px] font-black tracking-[0.2em] uppercase border-2 ${getStatusStyle(selectedReport.status)}`}>
                  {selectedReport.status}
                </span>
             </div>
          </div>

          <div className="col-span-12 lg:col-span-8">
            <table className="w-full text-left text-xs">
              <tbody className="divide-y divide-slate-100">
                {[
                  { label: 'Nama', value: candidate.name },
                  { label: 'Jenis Kelamin', value: candidate.gender },
                  { label: 'Posisi', value: candidate.position },
                  { label: 'Tinggi', value: candidate.height },
                  { label: 'Berat', value: candidate.weight },
                  { label: 'Wingspan', value: candidate.wingspan },
                  { label: 'Kecepatan Lari', value: candidate.avgSpeed },
                  { label: 'Tinggi Loncatan', value: candidate.jumpReach },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <th className="py-4 font-black text-slate-800 uppercase tracking-widest w-1/3">{row.label}</th>
                    <td className="py-4 font-bold text-slate-500 tracking-tight">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="col-span-12 lg:col-span-8">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                   <h3 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] mb-4 pb-2 border-b border-slate-200">Statistik Umum</h3>
                   <div className="space-y-4">
                      {[
                        { label: 'PPG', value: candidate.stats.ppg },
                        { label: 'Assist', value: candidate.stats.apg },
                        { label: 'Rebound', value: candidate.stats.rpg },
                      ].map((s, i) => (
                        <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0 group">
                           <span className="text-xs font-black text-slate-400 group-hover:text-primary transition-colors">{s.label}</span>
                           <span className="text-sm font-black text-slate-800">{s.value}</span>
                        </div>
                      ))}
                   </div>
                </div>

                <div>
                   <h3 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] mb-4 pb-2 border-b border-slate-200">Statistik Pertandingan</h3>
                   <div className="space-y-1">
                      {[
                        { label: 'Point', value: candidate.stats.ppg },
                        { label: 'Rebound', value: candidate.stats.rpg },
                        { label: 'Assist', value: candidate.stats.apg },
                        { label: 'Block', value: candidate.stats.bpg },
                        { label: 'Steal', value: candidate.stats.spg },
                        { label: 'Turnover', value: candidate.stats.tpg },
                        { label: 'FT', value: candidate.stats.ft },
                        { label: 'FTA', value: candidate.stats.fta },
                        { label: 'FT%', value: candidate.stats.ftPct },
                        { label: 'FG', value: candidate.stats.fg },
                        { label: 'FGA', value: candidate.stats.fga },
                        { label: 'FG%', value: candidate.stats.fgPct },
                        { label: '3P', value: candidate.stats.p3 },
                        { label: '3PA', value: candidate.stats.p3a },
                        { label: '3P%', value: candidate.stats.p3Pct },
                      ].map((s, i) => (
                        <div key={i} className="flex justify-between items-center py-1.5 border-b border-slate-50 last:border-0 group hover:bg-slate-50/50 px-1 -mx-1 rounded">
                           <span className="text-[10px] font-black text-slate-400 uppercase group-hover:text-primary transition-colors">{s.label}</span>
                           <span className="text-[11px] font-bold text-slate-700">{s.value}</span>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
          </div>

          <div className="col-span-12 lg:col-span-4">
             <div className="bg-slate-200 p-8 rounded-3xl h-full border border-slate-300/40 shadow-xl shadow-slate-100 relative">
                <div className="absolute top-0 right-0 p-6">
                  <span className="material-icons text-slate-300/50 text-4xl">format_quote</span>
                </div>
                <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-6">Catatan Scout :</h3>
                <div className="bg-white/50 rounded-2xl p-6 border border-white/60 shadow-inner">
                  <p className="text-xs font-bold text-slate-600 leading-relaxed italic relative z-10">
                    "{selectedReport.notes}"
                  </p>
                </div>
                <div className="mt-8 pt-8 border-t border-slate-300/50 flex flex-col gap-3">
                   <div className="h-2 w-full bg-slate-300/40 rounded-full"></div>
                   <div className="h-2 w-2/3 bg-slate-300/40 rounded-full"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default ScoutReport;
