import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { AnalysisResult, MatchStatus } from '../types';
import { CheckCircle2, AlertTriangle, XCircle, FileText } from 'lucide-react';

interface DashboardProps {
  data: AnalysisResult;
}

export const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const chartData = [
    { name: 'Match', value: data.summary.matchCount, color: '#22c55e' }, // green-500
    { name: 'Abweichung', value: data.summary.deviationCount, color: '#f59e0b' }, // amber-500
    { name: 'No-Bid', value: data.summary.noBidCount, color: '#ef4444' }, // red-500
  ].filter(d => d.value > 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Stats Cards */}
      <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Projekt</p>
            <h3 className="text-xl font-bold text-slate-800 mt-1 truncate max-w-[200px]">{data.projectName || 'Unbenannt'}</h3>
            <div className="flex items-center mt-4 text-slate-600 text-sm">
              <FileText className="w-4 h-4 mr-2" />
              <span>{data.summary.totalPositions} Positionen analysiert</span>
            </div>
          </div>
          <div className="bg-blue-50 p-3 rounded-lg">
            <FileText className="w-6 h-6 text-brumberg-blue" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h4 className="text-sm font-medium text-slate-500 mb-4">Status Übersicht</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center text-green-700">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                <span className="font-medium">Match</span>
              </div>
              <span className="font-bold text-slate-800">{data.summary.matchCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center text-amber-600">
                <AlertTriangle className="w-4 h-4 mr-2" />
                <span className="font-medium">Abweichung</span>
              </div>
              <span className="font-bold text-slate-800">{data.summary.deviationCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center text-red-600">
                <XCircle className="w-4 h-4 mr-2" />
                <span className="font-medium">No-Bid</span>
              </div>
              <span className="font-bold text-slate-800">{data.summary.noBidCount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center justify-center">
        <h4 className="text-sm font-medium text-slate-500 w-full text-left mb-2">Verteilung</h4>
        <div className="w-full h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={60}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};