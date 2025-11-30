import React from 'react';
import { CATEGORIES, PROVIDERS } from '../constants';
import { UtilityType, Provider } from '../types';
import { ChevronRight } from 'lucide-react';

interface CategorySelectProps {
  onSelect: (type: UtilityType) => void;
}

export const CategoryGrid: React.FC<CategorySelectProps> = ({ onSelect }) => {
  return (
    <div className="p-4 sm:p-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Select Utility Type</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.type}
            onClick={() => onSelect(cat.type)}
            className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-emerald-200 transition-all duration-200 group"
          >
            <div className={`p-4 rounded-full ${cat.bg} mb-4 group-hover:scale-110 transition-transform`}>
              <cat.icon className={`w-8 h-8 ${cat.color}`} />
            </div>
            <span className="font-semibold text-gray-700">{cat.label}</span>
          </button>
        ))}
      </div>
      
      <div className="mt-12 p-6 bg-emerald-50 rounded-xl max-w-4xl mx-auto border border-emerald-100">
         <h3 className="text-lg font-semibold text-emerald-800 mb-2">How it works</h3>
         <ol className="list-decimal list-inside space-y-2 text-emerald-700 text-sm">
            <li>Select your utility type (Electricity, Gas, etc.)</li>
            <li>Choose your service provider (e.g., LESCO, SNGPL)</li>
            <li>Enter your Reference Number or Consumer ID</li>
            <li>View and Download your duplicate bill instantly</li>
         </ol>
      </div>
    </div>
  );
};

interface ProviderListProps {
  type: UtilityType;
  onSelect: (provider: Provider) => void;
}

export const ProviderList: React.FC<ProviderListProps> = ({ type, onSelect }) => {
  const filteredProviders = PROVIDERS.filter(p => p.type === type);

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto animate-fade-in">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Select Provider for {type}</h2>
      <div className="flex flex-col gap-3">
        {filteredProviders.map((provider) => (
          <button
            key={provider.id}
            onClick={() => onSelect(provider)}
            className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-emerald-300 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg ${provider.logoColor} flex items-center justify-center text-white font-bold text-sm shadow-sm`}>
                {provider.shortName.substring(0, 3)}
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">{provider.shortName}</p>
                <p className="text-sm text-gray-500">{provider.name}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        ))}
      </div>
      {filteredProviders.length === 0 && (
         <div className="text-center py-10 text-gray-500">
            No providers available for this category yet.
         </div>
      )}
    </div>
  );
};