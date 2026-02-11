
import React, { useState } from 'react';
import { AppData, Reserve, ReserveStatus, Lot, ReserveImage } from '../types';
import { STATUS_COLORS, STATUS_LABELS } from '../constants';
import { Plus, Search, Filter, Camera, X, CheckCircle, ChevronRight, MessageSquare, Trash2 } from 'lucide-react';

interface ReservesListProps {
  data: AppData;
  updateReserves: (reserves: Reserve[]) => void;
}

const ReservesList: React.FC<ReservesListProps> = ({ data, updateReserves }) => {
  const [filterLot, setFilterLot] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [editingReserve, setEditingReserve] = useState<Reserve | null>(null);

  const filteredReserves = data.reserves.filter(r => {
    const matchLot = filterLot === 'all' || r.lotId === filterLot;
    const matchStatus = filterStatus === 'all' || r.status === filterStatus;
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || 
                        r.description.toLowerCase().includes(search.toLowerCase());
    return matchLot && matchStatus && matchSearch;
  });

  const handleDelete = (id: string) => {
    if (confirm('Supprimer cette réserve ?')) {
      updateReserves(data.reserves.filter(r => r.id !== id));
    }
  };

  const handleToggleStatus = (reserve: Reserve) => {
    const newStatus = reserve.status === ReserveStatus.RESOLVED ? ReserveStatus.TO_DO : ReserveStatus.RESOLVED;
    const newReserves = data.reserves.map(r => 
      r.id === reserve.id 
        ? { ...r, status: newStatus, resolvedAt: newStatus === ReserveStatus.RESOLVED ? new Date().toISOString() : undefined }
        : r
    );
    updateReserves(newReserves);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Suivi des Réserves</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center font-semibold hover:bg-blue-700 transition-colors shadow-md"
        >
          <Plus className="w-5 h-5 mr-1" /> Nouveau
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Rechercher..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <select 
            className="flex-1 md:flex-none px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white outline-none"
            value={filterLot}
            onChange={(e) => setFilterLot(e.target.value)}
          >
            <option value="all">Tous les lots</option>
            {data.lots.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
          <select 
            className="flex-1 md:flex-none px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white outline-none"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Tous les statuts</option>
            {Object.values(ReserveStatus).map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
          </select>
        </div>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 gap-3 pb-8">
        {filteredReserves.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
            <Filter className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-500">Aucune réserve ne correspond à vos filtres.</p>
          </div>
        ) : (
          filteredReserves.slice().reverse().map(res => (
            <div key={res.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-all">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase border ${STATUS_COLORS[res.status]}`}>
                      {STATUS_LABELS[res.status]}
                    </span>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-tighter">
                      {data.lots.find(l => l.id === res.lotId)?.name}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-800 text-lg leading-tight">{res.title}</h3>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setEditingReserve(res)} className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 line-clamp-2 mb-4">{res.description}</p>
              
              <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                <div className="flex -space-x-2">
                  {res.images.length > 0 ? (
                    res.images.slice(0, 3).map((img, i) => (
                      <img key={img.id} src={img.data} className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                    ))
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border-2 border-white text-gray-300">
                      <Camera className="w-4 h-4" />
                    </div>
                  )}
                  {res.images.length > 3 && (
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center border-2 border-white text-[10px] font-bold">
                      +{res.images.length - 3}
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => handleToggleStatus(res)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      res.status === ReserveStatus.RESOLVED 
                      ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <CheckCircle className={`w-4 h-4 ${res.status === ReserveStatus.RESOLVED ? 'fill-green-700 text-white' : ''}`} />
                    {res.status === ReserveStatus.RESOLVED ? 'Levée' : 'Marquer Levée'}
                  </button>
                  <button onClick={() => handleDelete(res.id)} className="p-1.5 text-gray-400 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Modal */}
      {(isAdding || editingReserve) && (
        <ReserveModal 
          onClose={() => { setIsAdding(false); setEditingReserve(null); }}
          onSave={(newRes) => {
            if (editingReserve) {
              updateReserves(data.reserves.map(r => r.id === editingReserve.id ? newRes : r));
            } else {
              updateReserves([...data.reserves, newRes]);
            }
            setIsAdding(false);
            setEditingReserve(null);
          }}
          lots={data.lots}
          initialData={editingReserve}
        />
      )}
    </div>
  );
};

// Form Modal for Adding/Editing
const ReserveModal: React.FC<{ 
  onClose: () => void; 
  onSave: (res: Reserve) => void; 
  lots: Lot[];
  initialData: Reserve | null;
}> = ({ onClose, onSave, lots, initialData }) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [lotId, setLotId] = useState(initialData?.lotId || (lots[0]?.id || ''));
  const [status, setStatus] = useState<ReserveStatus>(initialData?.status || ReserveStatus.TO_DO);
  const [images, setImages] = useState<ReserveImage[]>(initialData?.images || []);

  const handleImageAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImage: ReserveImage = {
          id: Math.random().toString(36).substr(2, 9),
          data: reader.result as string,
          createdAt: new Date().toISOString()
        };
        setImages([...images, newImage]);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (id: string) => {
    setImages(images.filter(i => i.id !== id));
  };

  const updateImageComment = (id: string, comment: string) => {
    setImages(images.map(i => i.id === id ? { ...i, comment } : i));
  };

  const handleSave = () => {
    if (!title) return alert('Le titre est requis');
    const reserve: Reserve = {
      id: initialData?.id || Math.random().toString(36).substr(2, 9),
      title,
      description,
      lotId,
      status,
      createdAt: initialData?.createdAt || new Date().toISOString(),
      resolvedAt: status === ReserveStatus.RESOLVED ? (initialData?.resolvedAt || new Date().toISOString()) : undefined,
      images
    };
    onSave(reserve);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end md:items-center justify-center p-0 md:p-4 animate-fadeIn">
      <div className="bg-white w-full max-w-lg md:rounded-2xl flex flex-col max-h-[90vh] shadow-2xl">
        <header className="p-4 border-b flex justify-between items-center sticky top-0 bg-white md:rounded-t-2xl z-10">
          <h3 className="text-xl font-bold text-gray-800">{initialData ? 'Modifier' : 'Nouvelle Réserve'}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Titre de la réserve *</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="ex: Fissure cloison salon"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Lot</label>
              <select 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white"
                value={lotId}
                onChange={e => setLotId(e.target.value)}
              >
                {lots.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Statut</label>
              <select 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white"
                value={status}
                onChange={e => setStatus(e.target.value as ReserveStatus)}
              >
                {Object.values(ReserveStatus).map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Commentaires / Description</label>
            <textarea 
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="Détails techniques, localisation précise..."
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-bold text-gray-700">Photos ({images.length})</label>
              <label className="cursor-pointer flex items-center text-blue-600 text-sm font-semibold hover:underline">
                <Plus className="w-4 h-4 mr-1" /> Ajouter
                <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleImageAdd} />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {images.map(img => (
                <div key={img.id} className="group relative bg-gray-50 rounded-xl border border-gray-200 p-2 overflow-hidden">
                  <div className="flex gap-4">
                    <img src={img.data} className="w-20 h-20 object-cover rounded-lg shadow-sm" />
                    <div className="flex-1">
                       <textarea 
                          placeholder="Commentaire photo..."
                          className="w-full h-full text-xs p-2 bg-transparent border-none outline-none resize-none"
                          value={img.comment || ''}
                          onChange={(e) => updateImageComment(img.id, e.target.value)}
                       />
                    </div>
                  </div>
                  <button 
                    onClick={() => removeImage(img.id)}
                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {images.length === 0 && (
                <div className="border-2 border-dashed border-gray-200 rounded-xl py-8 flex flex-col items-center justify-center text-gray-400">
                  <Camera className="w-10 h-10 mb-2 opacity-30" />
                  <span className="text-sm">Aucune photo</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <footer className="p-4 border-t bg-gray-50 md:rounded-b-2xl flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 px-4 border border-gray-300 rounded-xl font-bold text-gray-600 hover:bg-white transition-colors"
          >
            Annuler
          </button>
          <button 
            onClick={handleSave}
            className="flex-[2] py-3 px-4 bg-blue-600 text-white rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all active:scale-95"
          >
            Enregistrer
          </button>
        </footer>
      </div>
    </div>
  );
};

export default ReservesList;
