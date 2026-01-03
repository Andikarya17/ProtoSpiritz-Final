
import React, { useState } from 'react';
import { CANDIDATES, SCOUTS, ASSIGNMENTS } from '../constants';
import { Candidate, Scout, Assignment } from '../types';

const AssignCandidate: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>(CANDIDATES);
  const [scouts, setScouts] = useState<Scout[]>(SCOUTS);
  const [history, setHistory] = useState<Assignment[]>(ASSIGNMENTS);
  
  const [formData, setFormData] = useState({ name: '', team: '', notes: '' });
  const [selectingFor, setSelectingFor] = useState<Candidate | null>(null);

  const handleAddCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.team) return;
    
    const newCandidate: Candidate = {
      id: `c-${Date.now()}`,
      name: formData.name,
      university: formData.team,
      position: formData.notes || 'Unknown',
      positionAbbr: (formData.notes || 'UN').substring(0, 2).toUpperCase(),
      gender: '-', height: '-', weight: '-', wingspan: '-', avgSpeed: '-', jumpReach: '-', 
      image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name}`,
      age: '-', country: '-',
      isAssigned: false,
      stats: { gp: '0', ppg: '0', rpg: '0', apg: '0', spg: '0', bpg: '0', tpg: '0', ft: '0', fg: '0', p3: '0', fta: '0', fga: '0', p3a: '0', ftPct: '0', fgPct: '0', p3Pct: '0' }
    };

    setCandidates([newCandidate, ...candidates]);
    setFormData({ name: '', team: '', notes: '' });
  };

  const assignScout = (scout: Scout) => {
    if (!selectingFor) return;

    // Create history record
    const newAssignment: Assignment = {
      id: `a-${Date.now()}`,
      candidateName: selectingFor.name,
      scoutName: scout.name,
      timestamp: new Date().toLocaleString()
    };

    // Update state
    setHistory([newAssignment, ...history]);
    setCandidates(candidates.map(c => c.id === selectingFor.id ? { ...c, isAssigned: true } : c));
    setScouts(scouts.map(s => s.id === scout.id ? { ...s, workload: s.workload + 1 } : s));
    setSelectingFor(null);
  };

  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto min-h-screen bg-white">
      {/* Title Banner */}
      <div className="w-full max-w-5xl mx-auto mb-10">
        <div className="bg-slate-200 rounded-2xl py-6 text-center shadow-sm border border-slate-300/50">
          <h1 className="text-3xl font-extrabold text-slate-700 tracking-tight uppercase">Assign Calon Pemain</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Column 1: Add and Pending List */}
        <div className="space-y-8">
          <div className="bg-slate-200 p-8 rounded-3xl shadow-sm border border-slate-300/50">
            <h2 className="text-lg font-black text-slate-700 mb-6 uppercase">1. Tambah Calon Pemain Baru</h2>
            <form onSubmit={handleAddCandidate} className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Nama <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border-none rounded-xl px-4 py-3 text-sm font-bold text-slate-700 shadow-sm focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Tim Terakhir (sekolah/univ/club) <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  value={formData.team}
                  onChange={e => setFormData({ ...formData, team: e.target.value })}
                  className="w-full bg-white border-none rounded-xl px-4 py-3 text-sm font-bold text-slate-700 shadow-sm focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Posisi / Catatan (opsional)</label>
                <input 
                  type="text" 
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white border-none rounded-xl px-4 py-3 text-sm font-bold text-slate-700 shadow-sm focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <button 
                type="submit"
                className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-black text-[10px] tracking-widest uppercase px-10 py-4 rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-95"
              >
                Buat Data Calon Pemain
              </button>
            </form>

            <div className="mt-12">
              <h3 className="text-xs font-black text-slate-500 mb-4 uppercase tracking-widest">Calon pemain belum ter-assign</h3>
              <div className="space-y-3">
                {candidates.filter(c => !c.isAssigned).map(c => (
                  <div key={c.id} className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-slate-100 group">
                    <div>
                      <p className="text-xs font-black text-slate-800 uppercase">{c.name}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{c.university} • {c.position}</p>
                    </div>
                    <button 
                      onClick={() => setSelectingFor(c)}
                      className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${
                        selectingFor?.id === c.id 
                          ? 'bg-blue-50 text-blue-600 ring-2 ring-blue-500' 
                          : 'bg-white border-2 border-emerald-500 text-emerald-500 hover:bg-emerald-50'
                      }`}
                    >
                      {selectingFor?.id === c.id ? 'SEDANG DIPILIH' : 'PILIH SCOUT'}
                    </button>
                  </div>
                ))}
                {candidates.filter(c => !c.isAssigned).length === 0 && (
                   <div className="text-center py-8 text-slate-400 font-bold italic text-xs">Semua calon pemain sudah ter-assign</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Scouts and History */}
        <div className="space-y-8">
          <div className="bg-slate-200 p-8 rounded-3xl shadow-sm border border-slate-300/50 min-h-[400px]">
            <h2 className="text-lg font-black text-slate-700 mb-6 uppercase">2. Daftar Scout & Beban Kerja</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {scouts.map(s => (
                <div key={s.id} className="bg-white p-6 rounded-2xl flex flex-col items-center text-center shadow-sm border border-slate-100 relative group overflow-hidden">
                  <div className="w-14 h-14 rounded-full bg-slate-600 text-white flex items-center justify-center font-black text-lg mb-3 shadow-md">
                    {s.initials}
                  </div>
                  <h4 className="text-sm font-black text-slate-800 uppercase">{s.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-4">{s.region}</p>
                  
                  <div className="bg-cyan-500 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest mb-4">
                    Beban: {s.workload}
                  </div>
                  
                  <button 
                    disabled={!selectingFor}
                    onClick={() => assignScout(s)}
                    className={`w-full py-2 rounded-lg text-[9px] font-black uppercase tracking-widest border-2 transition-all ${
                      selectingFor 
                        ? 'border-blue-500 text-blue-500 hover:bg-blue-50 cursor-pointer' 
                        : 'border-slate-100 text-slate-200 cursor-not-allowed'
                    }`}
                  >
                    Assign
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-200 p-8 rounded-3xl shadow-sm border border-slate-300/50">
            <h2 className="text-lg font-black text-slate-700 mb-6 uppercase">Riwayat Assign</h2>
            <div className="space-y-2">
              {history.map(item => (
                <div key={item.id} className="bg-white p-4 rounded-xl flex items-center shadow-sm">
                   <p className="text-[10px] font-black text-slate-600 uppercase">
                     {item.candidateName} <span className="mx-2 text-slate-300">→</span> {item.scoutName}
                   </p>
                   <span className="ml-auto text-[8px] font-bold text-slate-400 uppercase">{item.timestamp}</span>
                </div>
              ))}
              {history.length === 0 && (
                 <div className="text-center py-6 text-slate-400 font-bold italic text-xs">Belum ada riwayat penugasan</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignCandidate;
