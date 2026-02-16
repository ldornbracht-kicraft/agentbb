import React from 'react';
import { ProjectMetaData } from '../types';
import { Building2, MapPin, Calendar, UserCircle } from 'lucide-react';

interface ProjectDataProps {
  data: ProjectMetaData;
}

export const ProjectData: React.FC<ProjectDataProps> = ({ data }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Main Project Info */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
          <Building2 className="w-5 h-5 mr-2 text-brumberg-blue" />
          Projekt-Stammdaten
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Projektname</label>
            <p className="text-lg font-medium text-slate-900 mt-1">{data.projectName || 'Nicht angegeben'}</p>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Standort</label>
            <div className="flex items-center mt-1">
              <MapPin className="w-4 h-4 text-slate-400 mr-1" />
              <p className="text-lg font-medium text-slate-900">{data.location || 'Nicht angegeben'}</p>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Ausschreibungsdatum</label>
            <div className="flex items-center mt-1">
              <Calendar className="w-4 h-4 text-slate-400 mr-1" />
              <p className="text-slate-900">{data.date || 'Nicht angegeben'}</p>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Submission</label>
            <div className="flex items-center mt-1">
              <Calendar className="w-4 h-4 text-red-400 mr-1" />
              <p className="text-slate-900 font-medium">{data.submissionDate || 'Nicht angegeben'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stakeholders Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h3 className="text-lg font-bold text-slate-800 flex items-center">
            <UserCircle className="w-5 h-5 mr-2 text-brumberg-blue" />
            Beteiligte
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 w-1/4">Rolle</th>
                <th className="px-6 py-3 w-1/3">Firma / Name</th>
                <th className="px-6 py-3">Ort / Kontakt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.stakeholders && data.stakeholders.length > 0 ? (
                data.stakeholders.map((stakeholder, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-medium text-slate-700">{stakeholder.role}</td>
                    <td className="px-6 py-4 text-slate-900 font-semibold">{stakeholder.company || '-'}</td>
                    <td className="px-6 py-4 text-slate-600">{stakeholder.location || '-'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="px-6 py-8 text-center text-slate-500 italic">
                    Keine Beteiligten im Dokument gefunden.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};