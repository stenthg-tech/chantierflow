
import React from 'react';
import { AppData, ReserveStatus } from '../types';
import { STATUS_COLORS, STATUS_LABELS } from '../constants';

interface DashboardProps {
  data: AppData;
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const total = data.reserves.length;
  const resolved = data.reserves.filter(r => r.status === ReserveStatus.RESOLVED).length;
  const inProgress = data.reserves.filter(r => r.status === ReserveStatus.IN_PROGRESS).length;
  const toDo = data.reserves.filter(r => r.status === ReserveStatus.TO_DO).length;
  
  const percentage = total === 0 ? 0 : Math.round((resolved / total) * 100);

  return (
    <div className="space-y-6 animate-fadeIn">
      <header>
        <h2 className="text-2xl font-bold text-gray-800">Tableau de Bord</h2>
        <p className="text-gray-500">{data.projectName}</p>
      </header>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
          <span className="text-gray-400 text-sm font-medium uppercase mb-2">Avancement Global</span>
          <div className="relative w-32 h-32">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-100" />
              <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                strokeDasharray={364}
                strokeDashoffset={364 - (364 * percentage) / 100}
                className="text-blue-600 transition-all duration-1000 ease-out" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-bold">{percentage}%</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 font-medium">Total des réserves</span>
            <span className="text-2xl font-bold">{total}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-green-600 font-medium">Levées</span>
            <span className="text-xl font-bold">{resolved}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-orange-600 font-medium">En cours</span>
            <span className="text-xl font-bold">{inProgress}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-red-600 font-medium">À lever</span>
            <span className="text-xl font-bold">{toDo}</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
           <h3 className="text-sm font-semibold uppercase text-gray-400 mb-4">Avancement par Lot</h3>
           <div className="space-y-3 overflow-y-auto max-h-48 pr-1">
             {data.lots.map(lot => {
               const lotReserves = data.reserves.filter(r => r.lotId === lot.id);
               const lotTotal = lotReserves.length;
               if (lotTotal === 0) return null;
               const lotResolved = lotReserves.filter(r => r.status === ReserveStatus.RESOLVED).length;
               const lotPct = Math.round((lotResolved / lotTotal) * 100);
               return (
                 <div key={lot.id}>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="truncate max-w-[150px]">{lot.name}</span>
                      <span>{lotPct}%</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${lotPct}%`, backgroundColor: lot.color }} />
                    </div>
                 </div>
               );
             })}
             {data.reserves.length === 0 && <p className="text-xs text-gray-400 italic">Aucune réserve enregistrée</p>}
           </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4">Dernières réserves ajoutées</h3>
        <div className="space-y-3">
          {data.reserves.slice(-5).reverse().map(res => {
            const lot = data.lots.find(l => l.id === res.lotId);
            return (
              <div key={res.id} className="flex items-center justify-between p-3 border border-gray-50 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex flex-col">
                  <span className="font-semibold text-sm">{res.title}</span>
                  <span className="text-xs text-gray-400">{lot?.name} • {new Date(res.createdAt).toLocaleDateString('fr-FR')}</span>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase border ${STATUS_COLORS[res.status]}`}>
                  {STATUS_LABELS[res.status]}
                </span>
              </div>
            );
          })}
          {data.reserves.length === 0 && <p className="text-sm text-gray-500 text-center py-4">Pas encore de réserve.</p>}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
