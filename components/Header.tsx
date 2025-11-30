import React from 'react';
import { ArrowLeft, FileText } from 'lucide-react';

interface HeaderProps {
  onBack: () => void;
  showBack: boolean;
  title?: string;
}

const Header: React.FC<HeaderProps> = ({ onBack, showBack, title }) => {
  return (
    <header className="bg-emerald-800 text-white shadow-md sticky top-0 z-50 no-print">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack && (
            <button 
              onClick={onBack}
              className="p-2 hover:bg-emerald-700 rounded-full transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div className="flex items-center gap-2" onClick={() => !showBack && window.location.reload()}>
             <FileText className="w-5 h-5 text-emerald-300" />
             <h1 className="text-lg font-bold tracking-tight">{title || "PakBills Online"}</h1>
          </div>
        </div>
        {!showBack && <span className="text-xs font-medium text-emerald-200 bg-emerald-900 px-2 py-1 rounded">Official Service</span>}
      </div>
    </header>
  );
};

export default Header;