import React from 'react';
import { AnalysisResult, MatchStatus, LVPosition } from '../types';
import { CheckCircle2, AlertTriangle, XCircle, Info, Download } from 'lucide-react';

interface ResultsTableProps {
  data: AnalysisResult;
}

const StatusBadge: React.FC<{ status: MatchStatus }> = ({ status }) => {
  switch (status) {
    case MatchStatus.MATCH:
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
          <CheckCircle2 className="w-3 h-3 mr-1" /> MATCH
        </span>
      );
    case MatchStatus.DEVIATION:
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">
          <AlertTriangle className="w-3 h-3 mr-1" /> ABWEICHUNG
        </span>
      );
    case MatchStatus.NO_BID:
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
          <XCircle className="w-3 h-3 mr-1" /> NO-BID
        </span>
      );
    default:
      return null;
  }
};

export const ResultsTable: React.FC<ResultsTableProps> = ({ data }) => {
  
  const handleExport = () => {
    // Simple CSV Export
    const headers = ["Pos", "Menge", "Beschreibung", "Ref. Fabrikat", "Brumberg Art.Nr", "Brumberg Serie", "Status", "Kommentar"];
    const rows = data.positions.map(p => [
      p.posNumber,
      p.quantity,
      `"${p.description.replace(/"/g, '""')}"`,
      p.referenceBrand || '',
      p.brumbergProposal.articleNumber,
      p.brumbergProposal.seriesName,
      p.status,
      `"${p.comment.replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Brumberg_Analyse_${data.projectName || 'Export'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <h2 className="text-lg font-bold text-slate-800">Positions-Details</h2>
        <button 
          onClick={handleExport}
          className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <Download className="w-4 h-4 mr-2" />
          CSV Export
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 w-16">Pos.</th>
              <th className="px-6 py-4 w-16">Menge</th>
              <th className="px-6 py-4 max-w-xs">Anforderung (LV)</th>
              <th className="px-6 py-4 max-w-xs">Brumberg Vorschlag</th>
              <th className="px-6 py-4 w-32">Status</th>
              <th className="px-6 py-4">Kommentar / Argument</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.positions.map((pos, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900 align-top">{pos.posNumber}</td>
                <td className="px-6 py-4 text-slate-600 align-top">{pos.quantity}</td>
                
                {/* Requirement Column */}
                <td className="px-6 py-4 align-top">
                  <div className="font-medium text-slate-800 mb-1">{pos.description}</div>
                  {pos.referenceBrand && (
                    <div className="text-xs text-slate-500 mb-2">Ref: <span className="font-semibold">{pos.referenceBrand}</span></div>
                  )}
                  <div className="flex flex-wrap gap-1">
                    {pos.specs.lumen && <span className="px-1.5 py-0.5 bg-slate-100 rounded text-xs text-slate-600">{pos.specs.lumen}</span>}
                    {pos.specs.kelvin && <span className="px-1.5 py-0.5 bg-slate-100 rounded text-xs text-slate-600">{pos.specs.kelvin}</span>}
                    {pos.specs.cutout && <span className="px-1.5 py-0.5 bg-slate-100 rounded text-xs text-slate-600">DA: {pos.specs.cutout}</span>}
                  </div>
                </td>

                {/* Proposal Column */}
                <td className="px-6 py-4 align-top">
                  {pos.status !== MatchStatus.NO_BID ? (
                    <>
                      <div className="font-bold text-brumberg-blue">{pos.brumbergProposal.articleNumber}</div>
                      <div className="text-slate-700 text-sm mb-1">{pos.brumbergProposal.seriesName}</div>
                      <div className="text-xs text-slate-500">{pos.brumbergProposal.specs}</div>
                    </>
                  ) : (
                    <span className="text-slate-400 italic">Kein Produkt verfügbar</span>
                  )}
                </td>

                {/* Status Column */}
                <td className="px-6 py-4 align-top">
                  <StatusBadge status={pos.status} />
                </td>

                {/* Comment Column */}
                <td className="px-6 py-4 align-top">
                  <div className="flex items-start text-slate-600">
                    <Info className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-brumberg-blue/60" />
                    <span>{pos.comment}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};