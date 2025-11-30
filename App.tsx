import React, { useState } from 'react';
import { AppState, UtilityType, Provider, BillData } from './types';
import Header from './components/Header';
import { CategoryGrid, ProviderList } from './components/ProviderGrid';
import InputForm from './components/InputForm';
import BillDisplay from './components/BillDisplay';
import { fetchBillData } from './services/geminiService';
import { AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    view: 'HOME',
    selectedType: null,
    selectedProvider: null,
    billData: null,
    isLoading: false,
    error: null,
  });

  const handleSelectCategory = (type: UtilityType) => {
    setState(prev => ({ ...prev, view: 'PROVIDER_SELECT', selectedType: type, error: null }));
  };

  const handleSelectProvider = (provider: Provider) => {
    setState(prev => ({ ...prev, view: 'INPUT', selectedProvider: provider, error: null }));
  };

  const handleBack = () => {
    if (state.view === 'BILL') {
       // Reset completely if going back from bill
       setState({
          view: 'HOME',
          selectedType: null,
          selectedProvider: null,
          billData: null,
          isLoading: false,
          error: null
       });
       return;
    }
    
    if (state.view === 'INPUT') {
      setState(prev => ({ ...prev, view: 'PROVIDER_SELECT', selectedProvider: null, error: null }));
      return;
    }

    if (state.view === 'PROVIDER_SELECT') {
      setState(prev => ({ ...prev, view: 'HOME', selectedType: null, error: null }));
      return;
    }
  };

  const handleFetchBill = async (id: string) => {
    if (!state.selectedProvider) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const data = await fetchBillData(state.selectedProvider.name, id);
      setState(prev => ({ ...prev, isLoading: false, billData: data, view: 'BILL' }));
    } catch (err: any) {
      setState(prev => ({ ...prev, isLoading: false, error: err.message || "Something went wrong" }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
        onBack={handleBack} 
        showBack={state.view !== 'HOME'} 
        title={state.selectedProvider ? state.selectedProvider.shortName : 'PakBills'} 
      />

      <main className="flex-grow w-full">
        {state.error && (
          <div className="max-w-2xl mx-auto mt-4 px-4">
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              <p>{state.error}</p>
            </div>
          </div>
        )}

        {state.view === 'HOME' && (
          <CategoryGrid onSelect={handleSelectCategory} />
        )}

        {state.view === 'PROVIDER_SELECT' && state.selectedType && (
          <ProviderList type={state.selectedType} onSelect={handleSelectProvider} />
        )}

        {state.view === 'INPUT' && state.selectedProvider && (
          <InputForm 
            provider={state.selectedProvider} 
            onSubmit={handleFetchBill} 
            isLoading={state.isLoading} 
          />
        )}

        {state.view === 'BILL' && state.billData && (
          <div className="pt-6 px-4 pb-20">
             <BillDisplay data={state.billData} />
          </div>
        )}
      </main>
      
      {state.view !== 'BILL' && (
         <footer className="bg-white border-t border-gray-200 py-6 mt-auto no-print">
            <div className="max-w-4xl mx-auto px-4 text-center text-gray-500 text-sm">
               <p>&copy; {new Date().getFullYear()} PakBills. All rights reserved.</p>
               <p className="mt-1">Built with React & Amaan Ali</p>
            </div>
         </footer>
      )}
    </div>
  );
};

export default App;