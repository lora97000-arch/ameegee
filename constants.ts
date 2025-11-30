import { Provider, UtilityType } from './types';
import { Zap, Flame, Droplets, Wifi, Car, FileText } from 'lucide-react';

export const PROVIDERS: Provider[] = [
  // Electricity
  { id: 'lesco', name: 'Lahore Electric Supply Company', shortName: 'LESCO', type: UtilityType.ELECTRICITY, logoColor: 'bg-orange-600', inputLabel: 'Reference Number (14 digits)', placeholder: '04 11223 3445566' },
  { id: 'gepco', name: 'Gujranwala Electric Power Company', shortName: 'GEPCO', type: UtilityType.ELECTRICITY, logoColor: 'bg-yellow-600', inputLabel: 'Reference Number (14 digits)', placeholder: '12 34567 8901234' },
  { id: 'ke', name: 'K-Electric', shortName: 'K-Electric', type: UtilityType.ELECTRICITY, logoColor: 'bg-blue-600', inputLabel: 'Account Number (13 digits)', placeholder: '0400012345678' },
  { id: 'iesco', name: 'Islamabad Electric Supply Company', shortName: 'IESCO', type: UtilityType.ELECTRICITY, logoColor: 'bg-green-600', inputLabel: 'Reference Number', placeholder: '01 12345 6789012' },
  { id: 'fesco', name: 'Faisalabad Electric Supply Company', shortName: 'FESCO', type: UtilityType.ELECTRICITY, logoColor: 'bg-indigo-600', inputLabel: 'Reference Number', placeholder: '13 12345 6789012' },
  
  // Gas
  { id: 'sngpl', name: 'Sui Northern Gas Pipelines Ltd', shortName: 'SNGPL', type: UtilityType.GAS, logoColor: 'bg-blue-500', inputLabel: 'Consumer Number', placeholder: '1234567890' },
  { id: 'ssgc', name: 'Sui Southern Gas Company', shortName: 'SSGC', type: UtilityType.GAS, logoColor: 'bg-blue-700', inputLabel: 'Consumer Number', placeholder: '9876543210' },

  // Water
  { id: 'wasa_lhr', name: 'WASA Lahore', shortName: 'WASA LHR', type: UtilityType.WATER, logoColor: 'bg-cyan-500', inputLabel: 'Account Number', placeholder: '123-456-789' },
  { id: 'kwsb', name: 'Karachi Water & Sewerage Board', shortName: 'KWSB', type: UtilityType.WATER, logoColor: 'bg-cyan-700', inputLabel: 'Consumer Number', placeholder: 'A-1234567' },

  // Internet
  { id: 'ptcl', name: 'Pakistan Telecommunication Company Ltd', shortName: 'PTCL', type: UtilityType.INTERNET, logoColor: 'bg-green-700', inputLabel: 'Phone Number / MDN', placeholder: '042 12345678' },
  { id: 'nayatel', name: 'Nayatel', shortName: 'Nayatel', type: UtilityType.INTERNET, logoColor: 'bg-red-600', inputLabel: 'User ID', placeholder: 'nt-12345' },

  // Vehicle / Challan
  { id: 'punjab_traffic', name: 'Punjab Traffic Police (E-Challan)', shortName: 'E-Challan Punjab', type: UtilityType.VEHICLE, logoColor: 'bg-blue-800', inputLabel: 'Chassis Number / Vehicle No', placeholder: 'LEA-12-1234' },
  { id: 'islamabad_safe_city', name: 'Islamabad Safe City Authority', shortName: 'ISL Safe City', type: UtilityType.VEHICLE, logoColor: 'bg-emerald-800', inputLabel: 'Registration Number', placeholder: 'ABC-123' },
  { id: 'excise_punjab', name: 'Excise & Taxation Punjab', shortName: 'Excise Punjab', type: UtilityType.VEHICLE, logoColor: 'bg-gray-700', inputLabel: 'Registration Number', placeholder: 'LED-09-1234' },
];

export const CATEGORIES = [
  { type: UtilityType.ELECTRICITY, icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-50', label: 'Electricity' },
  { type: UtilityType.GAS, icon: Flame, color: 'text-orange-600', bg: 'bg-orange-50', label: 'Gas' },
  { type: UtilityType.WATER, icon: Droplets, color: 'text-blue-600', bg: 'bg-blue-50', label: 'Water' },
  { type: UtilityType.INTERNET, icon: Wifi, color: 'text-green-600', bg: 'bg-green-50', label: 'Internet' },
  { type: UtilityType.VEHICLE, icon: Car, color: 'text-indigo-600', bg: 'bg-indigo-50', label: 'Vehicle / Challan' },
];