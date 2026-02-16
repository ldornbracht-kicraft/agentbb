import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { StrategyAnalysis, OverallRating } from '../types';
import { CheckCircle2, AlertTriangle, XCircle, ShieldAlert, Target, FileText } from 'lucide-react';
import clsx from 'clsx';

interface StrategyDashboardProps {
  strategy: StrategyAnalysis;
}

export const StrategyDashboard: React.FC<StrategyDashboardProps> = ({ strategy }) => {
  const chartData = [
    { name: 'Match', value: strategy.matchCount, color: '#22c55e' },
    { name: 'Abweichung', value: strategy.deviationCount, color: '#f59e0b' },
    { name: 'No-Bid', value: strategy.noBidCount, color: '#ef4444' },
  ].filter(d => d.value > 0);

  const getRatingColor = (rating: OverallRating) => {
    switch (rating) {
      case OverallRating.GO: return 'bg-green-100 text-green-800 border-green-200';
      case OverallRating.CHECK: return 'bg-amber-100 text-amber-800 border-amber-200';
      case OverallRating.NO_GO: return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Top Row: Rating & Recommendation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overall Rating Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">Gesamt-Bewertung</h3>
            <div className={clsx("inline-flex items-center px-4 py-2 rounded-lg border-2 text-xl font-bold", getRatingColor(strategy.overallRating))}>
              {strategy.overallRating === OverallRating.GO && <CheckCircle2 className="w-6 h-6 mr-2" />}
              {strategy.overallRating === OverallRating.CHECK && <AlertTriangle className="w-6 h-6 mr-2" />}
              {strategy.overallRating === OverallRating.NO_GO && <XCircle className="w-6 h-6 mr-2" />}
              {strategy.overallRating}
            </div>
          </div>
          <div className="mt-6">
             <h4 className="text-sm font-medium text-slate-500 mb-2 flex items-center">
               <Target className="w-4 h-4 mr-1" /> Handlungsempfehlung
             </h4>
             <p className="text-slate-800 font-medium leading-relaxed">
               {strategy.recommendation}
             </p>
          </div>
        </div>

        {/* Stats & Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
          <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Status Übersicht</h3>
          <div className="flex items-center justify-between h-full">
            <div className="space-y-4 flex-1">
              <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg border border-green-100">
                <div className="flex items-center text-green-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 mr-2" /> Match
                </div>
                <span className="font-bold text-green-800">{strategy.matchCount}</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-amber-50 rounded-lg border border-amber-100">
                <div className="flex items-center text-amber-700 font-medium">
                  <AlertTriangle className="w-4 h-4 mr-2" /> Abweichung
                </div>
                <span className="font-bold text-amber-800">{strategy.deviationCount}</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-red-50 rounded-lg border border-red-100">
                <div className="flex items-center text-red-700 font-medium">
                  <XCircle className="w-4 h-4 mr-2" /> No-Bid
                </div>
                <span className="font-bold text-red-800">{strategy.noBidCount}</span>
              </div>
            </div>
            <div className="w-[140px] h-[140px] ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={55}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Risk Analysis */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4 flex items-center">
            <ShieldAlert className="w-4 h-4 mr-2" /> Risiko-Analyse (Red Flags)
          </h3>
          <div className="space-y-3">
            {strategy.risks && strategy.risks.length > 0 ? (
              strategy.risks.map((risk, idx) => (
                <div key={idx} className="flex items-start p-3 bg-red-50 text-red-800 rounded-lg text-sm border border-red-100">
                  <AlertTriangle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>{risk}</span>
                </div>
              ))
            ) : (
              <div className="flex items-center p-4 bg-green-50 text-green-800 rounded-lg text-sm border border-green-100">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Keine kritischen Risiken erkannt.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};