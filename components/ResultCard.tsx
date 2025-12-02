import React from 'react';

interface ResultCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  copyContent?: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({ title, icon, children, className = "", copyContent }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (copyContent) {
      navigator.clipboard.writeText(copyContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={`bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-lg ${className}`}>
      <div className="bg-gray-800/50 px-6 py-4 border-b border-gray-700 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="text-orange-500">
            {icon}
          </div>
          <h3 className="text-lg font-bold text-white uppercase tracking-wide">{title}</h3>
        </div>
        {copyContent && (
          <button 
            onClick={handleCopy}
            className={`text-xs font-semibold px-3 py-1.5 rounded transition-all ${copied ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`}
          >
            {copied ? 'COPIADO!' : 'COPIAR'}
          </button>
        )}
      </div>
      <div className="p-6 text-gray-300 leading-relaxed">
        {children}
      </div>
    </div>
  );
};
