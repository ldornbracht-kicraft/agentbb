import React, { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { StrategyDashboard } from './components/StrategyDashboard';
import { ResultsTable } from './components/ResultsTable';
import { ProjectData } from './components/ProjectData';
import { ChatInterface } from './components/ChatInterface';
import { DeploymentHelp } from './components/DeploymentHelp';
import { analyzeLV } from './services/geminiService';
import { AnalysisResult } from './types';
import { Lightbulb, RefreshCw, HelpCircle, LayoutDashboard, ListChecks, MessageSquare, Building2 } from 'lucide-react';
import clsx from 'clsx';

const App: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [currentPdfBase64, setCurrentPdfBase64] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [activeTab, setActiveTab] = useState<number>(2); // Default to Dashboard (Tab 2)

  const handleFileSelect = async (base64: string, file: File) => {
    setIsProcessing(true);
    setError(null);
    setResult(null);
    setCurrentPdfBase64(base64);

    try {
      const analysis = await analyzeLV(base64, file.type);
      setResult(analysis);
      setActiveTab(2); // Switch to Dashboard on success
    } catch (err: any) {
      console.error(err);
      if (err.message && (err.message.includes("API Key") || err.message.includes("process is not defined"))) {
        setError("Konfigurationsfehler: API Key fehlt oder ist ungültig. Bitte prüfen Sie die Deployment-Hinweise.");
      } else {
        setError("Fehler bei der Analyse. Bitte versuchen Sie es erneut oder prüfen Sie das PDF.");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setCurrentPdfBase64(null);
    setError(null);
    setActiveTab(2);
  };

  const tabs = [
    { id: 1, label: 'Projekt-Stammdaten', icon: Building2 },
    { id: 2, label: 'Dashboard & Strategie', icon: LayoutDashboard },
    { id: 3, label: 'Positions-Details', icon: ListChecks },
    { id: 4, label: 'Q&A & Experten-Chat', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-brumberg-blue text-white shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-lg">
              <Lightbulb className="w-6 h-6 text-brumberg-blue" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">BRUMBERG</h1>
              <p className="text-xs text-blue-200 font-medium tracking-wider">LV-ANALYST & BID MANAGER</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowHelp(true)}
              className="flex items-center px-3 py-2 bg-blue-900/50 hover:bg-blue-800 rounded-lg text-sm transition-colors text-blue-100"
              title="Hilfe & Deployment"
            >
              <HelpCircle className="w-4 h-4 mr-2" />
              Info
            </button>
            {result && (
              <button 
                onClick={handleReset}
                className="flex items-center px-4 py-2 bg-blue-800 hover:bg-blue-700 rounded-lg text-sm transition-colors"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Neues LV
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center justify-between">
            <div className="flex items-center">
              <span className="font-medium mr-2">Fehler:</span> {error}
            </div>
            {error.includes("API Key") && (
              <button 
                onClick={() => setShowHelp(true)}
                className="text-sm underline hover:text-red-800"
              >
                Hilfe anzeigen
              </button>
            )}
          </div>
        )}

        {/* Initial State: Upload */}
        {!result && (
          <div className="max-w-2xl mx-auto mt-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Leistungsverzeichnis analysieren</h2>
              <p className="text-slate-600 text-lg">
                Laden Sie Ihr LV als PDF hoch. Unsere KI extrahiert Positionen, gleicht technische Daten ab und findet die passenden Brumberg-Produkte.
              </p>
            </div>
            <FileUpload onFileSelect={handleFileSelect} isProcessing={isProcessing} />
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-center">
              <div className="p-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brumberg-blue font-bold">1</div>
                <h3 className="font-semibold text-slate-800">Parsing</h3>
                <p className="text-sm text-slate-500 mt-2">Automatische Erkennung von Positionen, Mengen und technischen Parametern.</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brumberg-blue font-bold">2</div>
                <h3 className="font-semibold text-slate-800">Matching</h3>
                <p className="text-sm text-slate-500 mt-2">Intelligenter Abgleich mit dem Brumberg-Sortiment basierend auf Maßen und Lichttechnik.</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brumberg-blue font-bold">3</div>
                <h3 className="font-semibold text-slate-800">Entscheidung</h3>
                <p className="text-sm text-slate-500 mt-2">Klare Empfehlung: Match, Abweichung oder No-Bid für schnelle Angebotserstellung.</p>
              </div>
            </div>
          </div>
        )}

        {/* Results View with Tabs */}
        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={clsx(
                      "flex items-center px-4 py-3 rounded-t-lg font-medium text-sm transition-all duration-200",
                      activeTab === tab.id
                        ? "bg-white text-brumberg-blue border-b-2 border-brumberg-blue shadow-sm"
                        : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                    )}
                  >
                    <Icon className={clsx("w-4 h-4 mr-2", activeTab === tab.id ? "text-brumberg-blue" : "text-slate-400")} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
              {activeTab === 1 && <ProjectData data={result.projectData} />}
              {activeTab === 2 && <StrategyDashboard strategy={result.strategy} />}
              {activeTab === 3 && <ResultsTable data={result} />}
              {activeTab === 4 && currentPdfBase64 && <ChatInterface base64Pdf={currentPdfBase64} />}
            </div>
          </div>
        )}
      </main>

      {/* Deployment Help Modal */}
      <DeploymentHelp isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  );
};

export default App;