export enum UtilityType {
  ELECTRICITY = 'Electricity',
  GAS = 'Gas',
  WATER = 'Water',
  INTERNET = 'Internet',
  VEHICLE = 'Vehicle/Challan',
}

export interface Provider {
  id: string;
  name: string;
  shortName: string;
  type: UtilityType;
  logoColor: string;
  inputLabel: string;
  placeholder: string;
}

export interface BillItem {
  description: string;
  amount: number;
}

export interface BillData {
  referenceNumber: string;
  consumerName: string;
  address: string;
  billingMonth: string;
  issueDate: string;
  dueDate: string;
  unitsConsumed: number;
  meterReadingPrevious: number;
  meterReadingCurrent: number;
  amountDue: number;
  amountAfterDueDate: number;
  providerName: string;
  status: 'PAID' | 'UNPAID';
  readingDate: string;
  taxes: BillItem[];
  // Extended fields for "Original" look
  tariffType?: string; // e.g., A-1a (01)
  connectionDate?: string;
  sanctionedLoad?: string; // e.g., 2.0 KW
  feederName?: string;
  division?: string;
  subDivision?: string;
  meterNo?: string;
  billType?: string; // e.g., DOMESTIC, COMMERCIAL
}

export interface AppState {
  view: 'HOME' | 'PROVIDER_SELECT' | 'INPUT' | 'BILL';
  selectedType: UtilityType | null;
  selectedProvider: Provider | null;
  billData: BillData | null;
  isLoading: boolean;
  error: string | null;
}