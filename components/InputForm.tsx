import React, { useState } from 'react';
import { Provider } from '../types';
import { Search, Loader2 } from 'lucide-react';

interface InputFormProps {
  provider: Provider;
  onSubmit: (id: string) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ provider, onSubmit, isLoading }) => {
  const [refId, setRefId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (refId.trim()) {
      onSubmit(refId);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 animate-fade-in">
      <div className="text-center mb-8">
        <div className={`w-16 h-16 mx-auto rounded-2xl ${provider.logoColor} flex items-center justify-center text-white font-bold text-xl mb-4 shadow-lg`}>
          {provider.shortName}
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Check Bill</h2>
        <p className="text-gray-500 mt-1">Enter your details for {provider.name}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="refId" className="block text-sm font-medium text-gray-700 mb-2">
            {provider.inputLabel}
          </label>
          <input
            id="refId"
            type="text"
            value={refId}
            onChange={(e) => setRefId(e.target.value)}
            placeholder={provider.placeholder}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none text-lg tracking-wide"
            required
            disabled={isLoading}
          />
          <p className="text-xs text-gray-400 mt-2">
            Please check your previous bill for the Reference No / Consumer ID.
          </p>
        </div>

        <button
          type="submit"
          disabled={isLoading || !refId.trim()}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Check Bill
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;