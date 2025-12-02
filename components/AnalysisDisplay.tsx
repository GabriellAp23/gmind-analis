import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import { ResultCard } from './ResultCard';
import { 
  FileText, 
  Search, 
  PenTool, 
  Zap, 
  Layers, 
  Lightbulb, 
  Activity, 
  ClipboardCheck,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface AnalysisDisplayProps {
  data: AnalysisResult;
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<keyof typeof data.variations>('short_30_45s');

  const variationLabels: Record<string, string> = {
    short_30_45s: "Curta (30-45s)",
    very_short_15s: "Flash (15s)",
    long_60_90s: "Longa (60-90s)",
    emotional: "Emocional",
    aggressive_ads: "Agressiva (Ads)",
    ugc_natural: "UGC Natural",
    tiktok_viral: "TikTok Viral",
    aida_framework: "AIDA",
    pas_framework: "PAS",
    user_review_style: "Review Usuário"
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      
      {/* 8. Resumo Profissional (Mostrando primeiro para impacto imediato) */}
      <ResultCard title="Resumo Estratégico" icon={<ClipboardCheck />} className="border-orange-500/30 ring-1 ring-orange-500/20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <span className="text-xs uppercase text-gray-500 font-bold tracking-wider">Objetivo</span>
              <p className="text-white font-medium">{data.summary.objective}</p>
            </div>
            <div>
              <span className="text-xs uppercase text-green-500 font-bold tracking-wider">Ponto Forte</span>
              <p className="text-white font-medium">{data.summary.strong_point}</p>
            </div>
          </div>
          <div className="space-y-4">
             <div>
              <span className="text-xs uppercase text-red-500 font-bold tracking-wider">Ponto Fraco</span>
              <p className="text-white font-medium">{data.summary.weak_point}</p>
            </div>
            <div>
              <span className="text-xs uppercase text-orange-500 font-bold tracking-wider">Recomendação Imediata</span>
              <p className="text-white font-medium">{data.summary.immediate_recommendation}</p>
            </div>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t border-gray-700">
           <span className="text-xs uppercase text-blue-400 font-bold tracking-wider">Oferta Otimizada</span>
           <p className="text-blue-100 font-medium mt-1 bg-blue-900/20 p-3 rounded-lg border border-blue-900/50">{data.summary.optimized_offer}</p>
        </div>
      </ResultCard>

      {/* 3. Copy Principal */}
      <ResultCard title="Copy Principal (Otimizada)" icon={<PenTool />} copyContent={data.main_copy} className="bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="whitespace-pre-wrap font-serif text-lg text-gray-200">
          {data.main_copy}
        </div>
      </ResultCard>

      {/* 4. Ganchos */}
      <ResultCard title="10 Ganchos Virais" icon={<Zap />}>
        <ul className="space-y-3">
          {data.hooks.map((hook, idx) => (
            <li key={idx} className="flex gap-3 bg-gray-800 p-3 rounded-lg border border-gray-700 hover:border-orange-500/50 transition-colors">
              <span className="text-orange-500 font-bold font-mono">{String(idx + 1).padStart(2, '0')}</span>
              <span className="text-gray-200 font-medium">{hook}</span>
            </li>
          ))}
        </ul>
      </ResultCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 2. Análise Profunda */}
        <ResultCard title="Análise Psicológica" icon={<Search />}>
          <div className="space-y-4 text-sm">
             {[
               { l: 'Técnicas de Venda', v: data.analysis.selling_techniques },
               { l: 'Storytelling', v: data.analysis.storytelling },
               { l: 'Gatilhos Mentais', v: data.analysis.mental_triggers },
               { l: 'Estrutura', v: data.analysis.structure_analysis },
               { l: 'Jornada Emocional', v: data.analysis.emotional_journey },
             ].map((item, i) => (
               <div key={i}>
                 <span className="text-orange-400 font-semibold block mb-1">{item.l}</span>
                 <p className="text-gray-400">{item.v}</p>
               </div>
             ))}
          </div>
        </ResultCard>

         {/* 7. Diagnóstico do Anúncio */}
         <ResultCard title="Diagnóstico de Performance" icon={<Activity />}>
          <div className="space-y-4 text-sm">
             <div>
               <span className="text-red-400 font-bold block mb-1">⚠️ Falhas Críticas</span>
               <ul className="list-disc list-inside text-gray-400">
                 {data.ad_diagnosis.flaws.slice(0, 3).map((f, i) => <li key={i}>{f}</li>)}
               </ul>
             </div>
             <div>
               <span className="text-green-400 font-bold block mb-1">🚀 Oportunidades de CTR/CPM</span>
               <p className="text-gray-400">{data.ad_diagnosis.ctr_cpm_optimization}</p>
             </div>
             <div>
               <span className="text-blue-400 font-bold block mb-1">🎯 CTAs Alternativos</span>
               <div className="flex flex-wrap gap-2 mt-1">
                 {data.ad_diagnosis.alternative_ctas.map((cta, i) => (
                   <span key={i} className="bg-blue-900/30 text-blue-300 px-2 py-1 rounded text-xs border border-blue-800">{cta}</span>
                 ))}
               </div>
             </div>
          </div>
        </ResultCard>
      </div>

      {/* 5. Variações */}
      <ResultCard title="Variações de Script" icon={<Layers />}>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/4 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0">
            {Object.keys(data.variations).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === key 
                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/20' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {variationLabels[key] || key}
              </button>
            ))}
          </div>
          <div className="md:w-3/4 bg-gray-950 p-6 rounded-lg border border-gray-800 min-h-[300px]">
             <div className="flex justify-between items-start mb-4">
                <h4 className="text-orange-400 font-bold uppercase text-sm tracking-widest">{variationLabels[activeTab]}</h4>
                <button 
                  onClick={() => navigator.clipboard.writeText(data.variations[activeTab])}
                  className="text-gray-500 hover:text-white transition-colors"
                >
                  <ClipboardCheck className="w-5 h-5" />
                </button>
             </div>
             <p className="whitespace-pre-wrap text-gray-300 font-serif leading-relaxed">{data.variations[activeTab]}</p>
          </div>
        </div>
      </ResultCard>

      {/* 6. Ideias de Vídeos */}
      <ResultCard title="Novas Ideias de Conteúdo" icon={<Lightbulb />}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.video_ideas.map((idea, idx) => (
            <div key={idx} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 hover:border-gray-600 transition-all">
              <h4 className="text-white font-bold mb-2 flex items-start gap-2">
                <span className="text-orange-500 text-xs mt-1">#{idx + 1}</span> 
                {idea.title}
              </h4>
              <p className="text-gray-400 text-sm">{idea.description}</p>
            </div>
          ))}
        </div>
      </ResultCard>

      {/* 1. Transcrição (Collapsible) */}
      <div className="border border-gray-800 rounded-xl overflow-hidden">
        <details className="group bg-gray-900">
          <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-800 transition-colors">
            <div className="flex items-center gap-3">
              <FileText className="text-gray-500 w-5 h-5" />
              <h3 className="text-gray-400 font-medium text-sm uppercase tracking-wide">Ver Transcrição Original</h3>
            </div>
            <span className="text-gray-500 group-open:rotate-180 transition-transform">
              <ChevronDown className="w-5 h-5" />
            </span>
          </summary>
          <div className="p-6 pt-0 border-t border-gray-800 bg-gray-950/50">
             <p className="whitespace-pre-wrap text-gray-500 text-sm leading-relaxed mt-4 font-mono">
               {data.transcription}
             </p>
          </div>
        </details>
      </div>

    </div>
  );
};
