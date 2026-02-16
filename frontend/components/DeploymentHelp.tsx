import React from 'react';
import { X, Server, Key, Globe, ShieldAlert } from 'lucide-react';

interface DeploymentHelpProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeploymentHelp: React.FC<DeploymentHelpProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 flex items-center">
            <Globe className="w-6 h-6 mr-2 text-brumberg-blue" />
            Deployment & Hosting
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
            Diese Anwendung ist eine <strong>Single-Page-Application (SPA)</strong> ohne Backend-Server. Sie läuft vollständig im Browser und kann daher sehr einfach gehostet werden.
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900 flex items-center">
              <Server className="w-5 h-5 mr-2 text-slate-500" />
              Schritt 1: Hosting
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Laden Sie alle Dateien dieses Projekts herunter. Sie können diese Dateien auf jedem statischen Webserver hosten. Beliebte und kostenlose Anbieter sind:
            </p>
            <ul className="list-disc list-inside text-sm text-slate-600 ml-2 space-y-1">
              <li><strong>Netlify / Vercel:</strong> Einfach den Ordner per Drag & Drop hochladen.</li>
              <li><strong>GitHub Pages:</strong> Repository erstellen und Pages aktivieren.</li>
              <li><strong>Unternehmens-Server:</strong> Jeder Standard-Webserver (Apache, Nginx, IIS).</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900 flex items-center">
              <Key className="w-5 h-5 mr-2 text-slate-500" />
              Schritt 2: API Key Konfiguration
            </h3>
            <div className="bg-amber-50 border border-amber-100 rounded-lg p-4">
              <div className="flex items-start">
                <ShieldAlert className="w-5 h-5 text-amber-600 mr-2 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-800">
                  <p className="font-bold mb-1">Wichtig für den Live-Betrieb:</p>
                  <p className="mb-2">
                    Der Code erwartet den API-Key unter <code>process.env.API_KEY</code>. In einer statischen Browser-Umgebung existiert diese Variable standardmäßig nicht.
                  </p>
                  <p>
                    <strong>Lösung:</strong> Erstellen Sie vor dem Deployment eine Datei <code>config.js</code> oder fügen Sie folgendes Script in den <code>&lt;head&gt;</code> der <code>index.html</code> ein:
                  </p>
                  <pre className="bg-white p-2 rounded border border-amber-200 mt-2 font-mono text-xs overflow-x-auto">
&lt;script&gt;
  window.process = &#123;
    env: &#123;
      API_KEY: "IHR_ECHTER_GOOGLE_API_KEY"
    &#125;
  &#125;;
&lt;/script&gt;</pre>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">Sicherheitshinweis</h3>
            <p className="text-slate-600 text-sm">
              Da der API-Key im Browser-Code sichtbar ist, müssen Sie ihn in der <strong>Google Cloud Console</strong> einschränken:
            </p>
            <ul className="list-disc list-inside text-sm text-slate-600 ml-2">
              <li>Gehen Sie zu "APIs & Dienste" > "Anmeldedaten".</li>
              <li>Bearbeiten Sie Ihren API-Key.</li>
              <li>Setzen Sie unter "Anwendungseinschränkungen" die Option auf <strong>HTTP-Verweis-URLs (Websites)</strong>.</li>
              <li>Tragen Sie Ihre Domain ein (z.B. <code>https://mein-lv-tool.netlify.app/*</code>).</li>
            </ul>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-end">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-medium transition-colors"
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
};