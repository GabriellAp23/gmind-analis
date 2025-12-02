import React, { useState, useRef } from 'react';
import { analyzeContent } from './services/geminiService';
import { AnalysisResult, InputMode } from './types';
import { AnalysisDisplay } from './components/AnalysisDisplay';

import { 
  Sparkles, 
  UploadCloud,
  PlayCircle,
  AlertCircle,
  FileVideo,
  FileAudio
} from 'lucide-react';

const App: React.FC = () => {
  const [fileInput, setFileInput] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = async () => {
    if (!fileInput) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeContent("", fileInput);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Ocorreu um erro ao analisar o vídeo.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileInput(e.target.files[0]);
    }
  };

  const clearFile = () => {
    setFileInput(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans">

      {/* FUNDO DE GRADIENTE GMind */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,_#6D28D9_0%,_transparent_60%)] opacity-20 pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">

        {/* HEADER ESTILO GMIND */}
        <header className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6D28D9]/20 border border-[#6D28D9]/40 text-[#A78BFA] text-xs font-bold tracking-widest uppercase mb-2">
            <Sparkles className="w-4 h-4" />
            AI Powered Analyzer
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight">
            <span className="text-[#A78BFA]">GMind</span>{" "}
            <span className="text-white">Copy Analyzer</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Analise vídeos e gere <span className="text-white font-semibold">copies profissionais</span> em segundos.
          </p>
        </header>

        {/* INPUT SECTION */}
        {!result && (
          <div className="max-w-3xl mx-auto bg-[#111113]/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-xl">

            <div className="text-center mb-5">
              <h2 className="text-xl font-semibold text-[#A78BFA]">
                Enviar Vídeo
              </h2>
              <p className="text-gray-400 text-sm">
                Apenas vídeos são permitidos (MP4, MOV, etc.)
              </p>
            </div>

            {/* Upload box */}
            <div className="border-2 border-dashed border-white/10 rounded-xl h-48 flex flex-col items-center justify-center relative hover:border-[#8B5CF6]/40 transition-colors bg-black/20">
              {!fileInput ? (
                <>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="video/*"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <UploadCloud className="w-12 h-12 text-gray-500 mb-3" />
                  <p className="text-gray-300 font-medium">Clique ou arraste seu vídeo</p>
                  <p className="text-gray-600 text-xs mt-1">MP4, MOV, etc. (máx. 100MB)</p>
                </>
              ) : (
                <div className="flex flex-col items-center">
                  {fileInput.type.startsWith('video')
                    ? <FileVideo className="w-10 h-10 text-[#A78BFA] mb-2" />
                    : <FileAudio className="w-10 h-10 text-[#A78BFA] mb-2" />}
                  <p className="text-white font-medium">{fileInput.name}</p>
                  <button
                    onClick={clearFile}
                    className="text-xs text-red-400 hover:text-red-300 mt-2 underline"
                  >
                    Remover
                  </button>
                </div>
              )}
            </div>

            {/* BOTÃO ANALISAR */}
            <div className="mt-6 flex justify-end items-center">
              {isLoading ? (
                <div className="flex items-center gap-3 text-[#A78BFA] font-bold animate-pulse">
                  <div className="w-5 h-5 border-2 border-[#A78BFA] border-t-transparent rounded-full animate-spin"></div>
                  PROCESSANDO...
                </div>
              ) : (
                <button
                  onClick={handleAnalyze}
                  disabled={!fileInput}
                  className="bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#6D28D9] hover:to-[#4F46E5] text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <PlayCircle className="w-5 h-5" />
                  Analisar Vídeo
                </button>
              )}
            </div>
          </div>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <div className="max-w-3xl mx-auto mt-6 bg-red-950/40 border border-red-900/50 p-4 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <p className="text-red-200 text-sm">{error}</p>
          </div>
        )}

        {/* RESULTS */}
        {result && (
          <div className="mt-12">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="w-2 h-8 bg-[#7C3AED] rounded-full"></span>
                Relatório de Inteligência
              </h2>

              <button
                onClick={() => { setResult(null); setFileInput(null); }}
                className="text-gray-400 hover:text-white text-sm font-medium underline"
              >
                Nova Análise
              </button>
            </div>

            <AnalysisDisplay data={result} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
