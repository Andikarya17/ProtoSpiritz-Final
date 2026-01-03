
import React from 'react';
import { Link } from 'react-router-dom';
import { PLAYERS } from '../constants';

const PlayerList: React.FC = () => {
  return (
    <div className="p-8 md:p-12 max-w-7xl mx-auto">
      {/* Improved Header Banner */}
      <div className="w-full max-w-4xl mx-auto mb-16 flex items-center gap-4">
        <div className="flex-1 bg-slate-200/80 rounded-xl py-4 px-6 text-center shadow-sm border border-slate-300/40 relative overflow-hidden flex items-center justify-center min-h-[64px]">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-white rounded-full"></div>
            <div className="absolute left-10 bottom-0 w-24 h-1 bg-slate-400 rounded-full"></div>
          </div>
          <h1 className="text-2xl font-black text-slate-700 tracking-[0.2em] uppercase relative z-10">Statistik Pemain</h1>
        </div>
      </div>

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {PLAYERS.map((player) => (
          <div key={player.id} className="bg-white border border-slate-100 rounded-[1.5rem] p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 shadow-xl shadow-slate-200/30 hover:shadow-2xl hover:shadow-slate-300/40 transition-all duration-300 group">
            {/* Player Avatar */}
            <div className="w-24 h-28 bg-primary/20 flex-shrink-0 rounded-2xl shadow-inner overflow-hidden border-2 border-white">
              <img 
                src={player.image} 
                alt={player.name} 
                className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
            
            {/* Player Info */}
            <div className="flex-1 text-center sm:text-left flex flex-col h-full justify-center">
              <h2 className="text-xl font-black text-slate-800 tracking-tight">{player.name}</h2>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">{player.position}</p>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col gap-3 w-full sm:w-auto mt-4 sm:mt-0 border-l border-slate-50 sm:pl-6 min-w-[140px]">
              <Link 
                to={`/players/${player.id}/summary`}
                className="flex items-center justify-between sm:justify-end gap-3 text-[10px] font-black text-slate-600 hover:text-primary transition-colors uppercase tracking-widest group/btn"
              >
                <span>Statistik Total</span>
                <span className="material-icons-outlined text-sm transform group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
              <Link 
                to={`/players/${player.id}/development`}
                className="flex items-center justify-between sm:justify-end gap-3 text-[10px] font-black text-slate-600 hover:text-primary transition-colors uppercase tracking-widest group/btn"
              >
                <span>Perkembangan</span>
                <span className="material-icons-outlined text-sm transform group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
              <Link 
                to={`/players/${player.id}/matches`}
                className="flex items-center justify-between sm:justify-end gap-3 text-[10px] font-black text-slate-600 hover:text-primary transition-colors uppercase tracking-widest group/btn"
              >
                <span>Per Pertandingan</span>
                <span className="material-icons-outlined text-sm transform group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlayerList;
