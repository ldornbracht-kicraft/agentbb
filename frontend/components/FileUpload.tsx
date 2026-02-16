import React, { useCallback } from 'react';
import { Upload, FileText, Loader2 } from 'lucide-react';
import { fileToBase64 } from '../utils/fileHelpers';

interface FileUploadProps {
  onFileSelect: (base64: string, file: File) => void;
  isProcessing: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, isProcessing }) => {
  const handleDrop = useCallback(async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (isProcessing) return;
    
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      const base64 = await fileToBase64(file);
      onFileSelect(base64, file);
    } else {
      alert("Bitte laden Sie eine PDF-Datei hoch.");
    }
  }, [onFileSelect, isProcessing]);

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isProcessing) return;
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await fileToBase64(file);
      onFileSelect(base64, file);
    }
  };

  return (
    <div 
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className={`
        border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200
        ${isProcessing ? 'bg-slate-50 border-slate-300 cursor-wait' : 'bg-white border-brumberg-blue/30 hover:border-brumberg-blue hover:bg-blue-50/30 cursor-pointer'}
      `}
    >
      <div className="flex flex-col items-center justify-center space-y-4">
        {isProcessing ? (
          <>
            <div className="relative">
              <div className="absolute inset-0 bg-brumberg-blue/20 rounded-full animate-ping"></div>
              <div className="relative bg-white p-4 rounded-full shadow-sm">
                <Loader2 className="w-10 h-10 text-brumberg-blue animate-spin" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Analysiere LV...</h3>
              <p className="text-slate-500">Dies kann einen Moment dauern.</p>
            </div>
          </>
        ) : (
          <>
            <div className="bg-blue-50 p-4 rounded-full">
              <Upload className="w-10 h-10 text-brumberg-blue" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">LV hier ablegen</h3>
              <p className="text-slate-500 mt-1">oder klicken zum Auswählen (PDF)</p>
            </div>
            <label className="mt-4 px-6 py-2 bg-brumberg-blue text-white rounded-lg hover:bg-blue-900 transition-colors cursor-pointer shadow-sm">
              Datei wählen
              <input 
                type="file" 
                accept="application/pdf" 
                className="hidden" 
                onChange={handleFileInput}
              />
            </label>
          </>
        )}
      </div>
    </div>
  );
};