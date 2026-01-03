
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const navCards = [
    {
      title: 'Statistik Pemain',
      subtitle: 'Lihat data dan Statistik Pemain',
      path: '/players',
      color: 'bg-blue-50',
      icon: (
        <div className="relative mb-4">
          <span className="material-icons text-6xl text-blue-500">analytics</span>
          <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm">
            <span className="material-icons text-xl text-blue-600">person</span>
          </div>
        </div>
      )
    },
    {
      title: 'Bandingkan Pemain',
      subtitle: 'Bandingkan Performa 1 sampai 3 Pemain',
      path: '/compare',
      color: 'bg-indigo-50',
      icon: (
        <div className="relative mb-4">
          <span className="material-icons text-6xl text-indigo-500">compare_arrows</span>
          <div className="absolute -top-2 -left-2 opacity-20">
            <span className="material-icons text-4xl text-indigo-900">groups</span>
          </div>
        </div>
      )
    },
    {
      title: 'Laporan Scout',
      subtitle: 'Lihat Laporan Scouting',
      path: '/scout-report',
      color: 'bg-pink-50',
      icon: (
        <div className="relative mb-4">
          <span className="material-icons text-6xl text-pink-500">assignment</span>
          <div className="absolute top-1 right-1">
            <span className="material-icons text-2xl text-pink-600">search</span>
          </div>
        </div>
      )
    },
    {
      title: 'Pemain & Calon Pemain',
      subtitle: 'Bandingkan Pemain dengan Calon Pemain',
      path: '/potential',
      color: 'bg-emerald-50',
      icon: (
        <div className="relative mb-4">
          <span className="material-icons text-6xl text-emerald-500">group_add</span>
          <div className="absolute -right-2 top-0">
            <span className="material-icons text-2xl text-emerald-600">star</span>
          </div>
        </div>
      )
    },
    {
      title: 'Assign Calon Pemain',
      subtitle: 'Pilih Calon Pemain yang akan di pantau',
      path: '/assign',
      color: 'bg-orange-50',
      icon: (
        <div className="relative mb-4">
          <span className="material-icons text-6xl text-orange-500">how_to_reg</span>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-full bg-slate-50 p-12 flex flex-col items-center">
      {/* Dashboard Header */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 items-center mb-16 gap-8">
        {/* Coach Illustration (Using Material Design style) */}
        <div className="flex justify-center md:justify-start">
          <div className="w-48 h-48 bg-white rounded-full shadow-xl flex items-center justify-center border-8 border-white overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=CoachJustin&backgroundColor=b58383" alt="Coach" className="w-40 h-40 mt-4" />
          </div>
        </div>

        {/* Title Box */}
        <div className="flex justify-center">
          <div className="bg-white px-12 py-6 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 text-center transform -rotate-1">
            <h1 className="text-3xl font-black text-slate-800 tracking-tight uppercase">Dashboard Pelatih</h1>
            <div className="h-1 w-20 bg-primary mx-auto mt-2 rounded-full"></div>
          </div>
        </div>

        {/* NBA Logo Style */}
        <div className="flex justify-center md:justify-end">
          <div className="flex items-center space-x-2 bg-slate-900 px-6 py-4 rounded-2xl shadow-2xl">
            <div className="h-14 w-8 bg-blue-700 relative flex flex-col rounded-sm overflow-hidden border border-slate-700">
              <div className="h-1/2 bg-red-600 w-full"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-icons text-white text-lg">sports_basketball</span>
              </div>
            </div>
            <span className="text-white font-black text-4xl italic tracking-tighter">NBA</span>
          </div>
        </div>
      </div>

      {/* Navigation Grid */}
      <div className="w-full max-w-6xl">
        {/* Top Row: 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {navCards.slice(0, 3).map((card) => (
            <button
              key={card.path}
              onClick={() => navigate(card.path)}
              className="flex flex-col items-center group"
            >
              <h3 className="text-lg font-black text-slate-700 mb-4 group-hover:text-primary transition-colors uppercase tracking-wider">{card.title}</h3>
              <div className={`w-full ${card.color} aspect-[4/3] rounded-[2.5rem] flex flex-col items-center justify-center p-8 border border-white shadow-xl shadow-slate-200/60 group-hover:scale-105 group-hover:shadow-2xl transition-all duration-300`}>
                {card.icon}
                <p className="text-[11px] font-bold text-slate-400 text-center uppercase tracking-widest mt-2">{card.subtitle}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom Row: 2 Cards (Centered) */}
        <div className="flex flex-col md:flex-row justify-center gap-10">
          {navCards.slice(3).map((card) => (
            <button
              key={card.path}
              onClick={() => navigate(card.path)}
              className="flex flex-col items-center group w-full md:w-[31%]"
            >
              <h3 className="text-lg font-black text-slate-700 mb-4 group-hover:text-primary transition-colors uppercase tracking-wider">{card.title}</h3>
              <div className={`w-full ${card.color} aspect-[4/3] rounded-[2.5rem] flex flex-col items-center justify-center p-8 border border-white shadow-xl shadow-slate-200/60 group-hover:scale-105 group-hover:shadow-2xl transition-all duration-300`}>
                {card.icon}
                <p className="text-[11px] font-bold text-slate-400 text-center uppercase tracking-widest mt-2">{card.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
