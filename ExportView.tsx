
import React, { useState } from 'react';
import { AppData, ReserveStatus } from '../types';
import { STATUS_LABELS } from '../constants';
import { FileText, Download, Share2, Info } from 'lucide-react';

interface ExportViewProps {
  data: AppData;
}

const ExportView: React.FC<ExportViewProps> = ({ data }) => {
  const [exportLot, setExportLot] = useState('all');
  const [exportStatus, setExportStatus] = useState('all');

  const handleExport = () => {
    // In a real app, we'd use jsPDF and html2canvas.
    // Here we simulate a trigger.
    alert("La génération du PDF est en cours. Dans une version réelle, le fichier serait téléchargé.");
    
    // Simulate content for the user to copy if needed
    const filtered = data.reserves.filter(r => {
      const matchLot = exportLot === 'all' || r.lotId === exportLot;
      const matchStatus = exportStatus === 'all' || r.status === exportStatus;
      return matchLot && matchStatus;
    });

    console.log("Exporting:", filtered);
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-gray-800">Export PDF</h2>
        <p className="text-gray-500">Générez un rapport professionnel pour vos sous-traitants.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" /> Paramètres du rapport
          </h3>
          
          <div className="space-y-4">
             <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Lot à inclure</label>
              <select 
                className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500"
                value={exportLot}
                onChange={e => setExportLot(e.target.value)}
              >
                <option value="all">Tous les lots</option>
                {data.lots.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Statut des réserves</label>
              <select 
                className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500"
                value={exportStatus}
                onChange={e => setExportStatus(e.target.value)}
              >
                <option value="all">Tous les statuts</option>
                <option value={ReserveStatus.TO_DO}>À lever uniquement</option>
                <option value={ReserveStatus.RESOLVED}>Levées uniquement</option>
              </select>
            </div>

            <div className="pt-4">
              <button 
                onClick={handleExport}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 shadow-lg active:scale-95 transition-all"
              >
                <Download className="w-5 h-5" /> Générer le Rapport PDF
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
           <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
             <h4 className="font-bold text-blue-800 flex items-center gap-2 mb-2">
               <Info className="w-5 h-5" /> Information Export
             </h4>
             <p className="text-sm text-blue-700 leading-relaxed">
               Le rapport généré inclura le nom du chantier, la liste des réserves filtrées, leurs descriptions, leurs statuts avec codes couleur, ainsi que toutes les photos associées. 
               <br/><br/>
               Format optimisé pour l'impression A4 et le partage par email.
             </p>
           </div>

           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 opacity-50 cursor-not-allowed">
             <h4 className="font-bold text-gray-800 flex items-center gap-2 mb-2">
               <Share2 className="w-5 h-5" /> Envoi Automatique
             </h4>
             <p className="text-xs text-gray-500">
               Fonctionnalité PRO : Envoyer automatiquement par email aux responsables de lot lors de la génération.
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ExportView;
