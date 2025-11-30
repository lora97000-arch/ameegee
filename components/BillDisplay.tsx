import React from 'react';
import { BillData } from '../types';
import { Download, Printer } from 'lucide-react';

interface BillDisplayProps {
  data: BillData;
}

const BillDisplay: React.FC<BillDisplayProps> = ({ data }) => {
  const handlePrint = () => {
    window.print();
  };

  const isVehicle = data.providerName.toLowerCase().includes('traffic') || data.providerName.toLowerCase().includes('excise');

  return (
    <div className="max-w-4xl mx-auto pb-12 animate-fade-in">
      
      {/* Action Bar - Hidden when printing */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6 no-print px-4">
        <button 
          onClick={handlePrint}
          className="flex-1 bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg shadow hover:bg-emerald-800 transition-all flex items-center justify-center gap-2"
        >
          <Printer className="w-5 h-5" />
          Print Bill / Save as PDF
        </button>
      </div>

      {/* Bill Container - A4 Paper Simulation */}
      <div className="bg-white text-black text-sm font-sans p-4 sm:p-8 mx-auto shadow-2xl print:shadow-none print:w-full print:p-0 print:mx-0 max-w-[210mm] min-h-[297mm] relative">
        
        {/* -- OFFICIAL HEADER -- */}
        <div className="border-b-2 border-black pb-4 mb-4 flex justify-between items-start">
           <div className="flex flex-col">
              <h1 className="text-2xl font-extrabold uppercase tracking-tight">{data.providerName}</h1>
              <p className="text-xs font-bold uppercase mt-1">Government of Pakistan</p>
              {!isVehicle && <p className="text-xs mt-1">Bill for: {data.billingMonth}</p>}
           </div>
           <div className="text-right">
              <div className="border-2 border-black px-2 py-1 inline-block mb-1">
                 <p className="text-xs font-bold uppercase">Online Generated</p>
              </div>
              <p className="text-xs">Generated: {new Date().toLocaleDateString()}</p>
           </div>
        </div>

        {/* -- REFERENCE STRIP -- */}
        <div className="bg-gray-100 border border-black p-2 mb-4 flex justify-between items-center">
           <div>
              <span className="text-xs font-bold uppercase block text-gray-500">{isVehicle ? "Registration No" : "Reference No"}</span>
              <span className="text-xl font-mono font-bold tracking-widest">{data.referenceNumber}</span>
           </div>
           <div className="h-8 w-px bg-black mx-4"></div>
           <div>
              <span className="text-xs font-bold uppercase block text-gray-500">Consumer ID</span>
              <span className="text-lg font-bold">{data.meterNo || "N/A"}</span>
           </div>
           <div className="h-8 w-px bg-black mx-4"></div>
           <div>
               <span className="text-xs font-bold uppercase block text-gray-500">Due Date</span>
               <span className="text-lg font-bold text-red-600">{data.dueDate}</span>
           </div>
        </div>

        {/* -- MAIN GRID -- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
           
           {/* Consumer Details */}
           <div className="border border-black p-0">
              <div className="bg-gray-800 text-white text-xs font-bold px-2 py-1 uppercase">Consumer Information</div>
              <div className="p-3 space-y-2">
                 <div className="grid grid-cols-3">
                    <span className="text-xs font-bold">Name:</span>
                    <span className="col-span-2 text-xs border-b border-dotted border-gray-400">{data.consumerName}</span>
                 </div>
                 <div className="grid grid-cols-3">
                    <span className="text-xs font-bold">Address:</span>
                    <span className="col-span-2 text-xs border-b border-dotted border-gray-400">{data.address}</span>
                 </div>
                 {!isVehicle && (
                 <>
                    <div className="grid grid-cols-3">
                        <span className="text-xs font-bold">Tariff:</span>
                        <span className="col-span-2 text-xs">{data.tariffType || "A-1a(01)"}</span>
                    </div>
                    <div className="grid grid-cols-3">
                        <span className="text-xs font-bold">Load:</span>
                        <span className="col-span-2 text-xs">{data.sanctionedLoad || "2.0 KW"}</span>
                    </div>
                    <div className="grid grid-cols-3">
                        <span className="text-xs font-bold">Division:</span>
                        <span className="col-span-2 text-xs">{data.division || "CITY"}</span>
                    </div>
                 </>
                 )}
              </div>
           </div>

           {/* Reading Details / Violation Details */}
           <div className="border border-black p-0">
              <div className="bg-gray-800 text-white text-xs font-bold px-2 py-1 uppercase">{isVehicle ? "Violation Details" : "Reading Details"}</div>
              <div className="p-3">
                {isVehicle ? (
                    <div className="space-y-2">
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                            <span className="text-xs font-bold">Violation Type</span>
                            <span className="text-xs text-red-600 font-bold">Traffic Signal Violation</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                            <span className="text-xs font-bold">Location</span>
                            <span className="text-xs">{data.address}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                            <span className="text-xs font-bold">Status</span>
                            <span className="text-xs font-bold">{data.status}</span>
                        </div>
                    </div>
                ) : (
                    <table className="w-full text-center text-xs">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="border border-gray-300 py-1">Month</th>
                                <th className="border border-gray-300 py-1">Prev</th>
                                <th className="border border-gray-300 py-1">Curr</th>
                                <th className="border border-gray-300 py-1">Units</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="border border-gray-300 py-2">{data.billingMonth}</td>
                                <td className="border border-gray-300 py-2">{data.meterReadingPrevious}</td>
                                <td className="border border-gray-300 py-2">{data.meterReadingCurrent}</td>
                                <td className="border border-gray-300 py-2 font-bold">{data.unitsConsumed}</td>
                            </tr>
                        </tbody>
                    </table>
                )}
                 {!isVehicle && (
                     <div className="mt-3 flex justify-between items-center bg-gray-50 p-2 rounded border border-gray-200">
                        <span className="text-xs font-bold">Reading Date:</span>
                        <span className="text-xs">{data.readingDate}</span>
                     </div>
                 )}
              </div>
           </div>
        </div>

        {/* -- CHARGES BREAKDOWN -- */}
        <div className="flex flex-col md:flex-row gap-4">
            {/* Charges Table */}
            <div className="flex-grow border border-black">
               <div className="bg-gray-800 text-white text-xs font-bold px-2 py-1 uppercase flex justify-between">
                   <span>Description of Charges</span>
                   <span>Amount (PKR)</span>
               </div>
               <div className="p-0">
                  <table className="w-full text-xs">
                     <tbody>
                        {data.taxes.map((tax, idx) => (
                           <tr key={idx} className="border-b border-gray-200">
                              <td className="py-1 px-2 border-r border-gray-200">{tax.description}</td>
                              <td className="py-1 px-2 text-right">{tax.amount.toLocaleString()}</td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>

            {/* Total Box */}
            <div className="w-full md:w-64 flex flex-col gap-4">
                <div className="border border-black p-4 text-center bg-gray-50">
                    <p className="text-xs font-bold uppercase mb-1">Payable Within Due Date</p>
                    <p className="text-2xl font-extrabold text-black">{data.amountDue.toLocaleString()}</p>
                </div>
                
                {!isVehicle && (
                    <div className="border border-black p-4 text-center bg-gray-50">
                        <p className="text-xs font-bold uppercase mb-1">Payable After Due Date</p>
                        <p className="text-xl font-bold text-black">{data.amountAfterDueDate.toLocaleString()}</p>
                        <p className="text-[10px] mt-1 text-gray-500">(Includes Late Fee)</p>
                    </div>
                )}

                <div className="border-2 border-dashed border-gray-400 p-4 text-center mt-auto">
                    <p className="text-xs text-gray-400 mb-2">Bank Stamp Area</p>
                    <div className="h-16"></div>
                </div>
            </div>
        </div>

        {/* -- FOOTER -- */}
        <div className="mt-8 border-t-2 border-black pt-2 text-[10px] text-center text-gray-600">
            <p className="mb-1">This is a system generated bill and does not require a signature.</p>
            <p>Errors & Omissions Excepted (E&OE). Please verify with official provider records.</p>
            <div className="mt-2 font-mono">
                {data.referenceNumber} | {data.providerName} | {data.dueDate}
            </div>
        </div>
        
      </div>
    </div>
  );
};

export default BillDisplay;