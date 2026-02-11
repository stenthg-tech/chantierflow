
import React, { useState } from 'react';
import { AppData, Lot } from '../types';
import { Plus, Trash2, Edit2, Check, X, Palette } from 'lucide-react';

interface LotSettingsProps {
  data: AppData;
  updateLots: (lots: Lot[]) => void;
}

const LotSettings: React.FC<LotSettingsProps> = ({ data, updateLots }) => {
  const [newLotName, setNewLotName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const handleAdd = () => {
    if (!newLotName) return;
    const colors = ['#1e40af', '#b91c1c', '#047857', '#7e22ce', '#a16207', '#374151', '#db2777', '#d97706'];
    const newLot: Lot = {
      id: Math.random().toString(36).substr(2, 9),
      name: newLotName,
      color: colors[data.lots.length % colors.length]
    };
    updateLots([...data.lots, newLot]);
    setNewLotName('');
  };

  const handleDelete = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer ce lot ? Les réserves associées ne seront pas supprimées mais perdront leur lot.')) {
      updateLots(data.lots.filter(l => l.id !== id));
    }
  };

  const startEdit = (lot: Lot) => {
    setEditingId(lot.id);
    setEditName(lot.name);
  };

  const saveEdit = () => {
    if (!editName) return;
    updateLots(data.lots.map(l => l.id === editingId ? { ...l, name: editName } : l));
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-gray-800">Gestion des Lots</h2>
        <p className="text-gray-500">Configurez les différents corps d'état de votre chantier.</p>
      </header>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex gap-2 mb-6">
          <input 
            type="text" 
            placeholder="Nouveau lot (ex: Peinture)"
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            value={newLotName}
            onChange={e => setNewLotName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
          />
          <button 
            onClick={handleAdd}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors"
          >
            Ajouter
          </button>
        </div>

        <div className="space-y-2">
          {data.lots.map(lot => (
            <div key={lot.id} className="flex items-center justify-between p-4 border border-gray-50 rounded-xl hover:bg-gray-50 transition-colors group">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: lot.color }} />
                {editingId === lot.id ? (
                  <input 
                    autoFocus
                    className="flex-1 border-b-2 border-blue-500 outline-none font-medium text-gray-800 bg-transparent"
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && saveEdit()}
                  />
                ) : (
                  <span className="font-semibold text-gray-800">{lot.name}</span>
                )}
              </div>

              <div className="flex gap-1">
                {editingId === lot.id ? (
                  <>
                    <button onClick={saveEdit} className="p-2 text-green-600 hover:bg-green-50 rounded-lg">
                      <Check className="w-5 h-5" />
                    </button>
                    <button onClick={() => setEditingId(null)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(lot)} className="p-2 text-gray-400 hover:text-blue-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleDelete(lot.id)} className="p-2 text-gray-400 hover:text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LotSettings;
