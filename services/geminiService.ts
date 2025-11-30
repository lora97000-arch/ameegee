import { GoogleGenAI, Type } from "@google/genai";
import { BillData } from "../types";

const getClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API Key not found");
    }
    return new GoogleGenAI({ apiKey });
}

export const fetchBillData = async (providerName: string, referenceNumber: string): Promise<BillData> => {
  const ai = getClient();
  
  const prompt = `
    Generate a highly realistic JSON object representing an official Pakistani utility bill for provider "${providerName}" 
    with reference/consumer number "${referenceNumber}".
    
    The output must strictly mimic the data found on official government bills (like WAPDA, SNGPL, or Traffic Challans).
    
    Requirements:
    - Date: Current relevant billing month.
    - Units: Realistic for a standard Pakistani household (e.g., 200-500 units for electricity).
    - Status: Randomly PAID or UNPAID.
    - Currency: PKR.
    - Include specific technical fields: "tariffType" (e.g. A-1a), "sanctionedLoad" (e.g. 2kW), "feederName", "division".
    - If it's a Vehicle/Challan provider, adapt fields: "consumerName" -> Owner Name, "address" -> Vehicle details, "unitsConsumed" -> Violation Type.
    
    Return ONLY the JSON matching the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            referenceNumber: { type: Type.STRING },
            consumerName: { type: Type.STRING },
            address: { type: Type.STRING },
            billingMonth: { type: Type.STRING },
            issueDate: { type: Type.STRING },
            dueDate: { type: Type.STRING },
            unitsConsumed: { type: Type.NUMBER },
            meterReadingPrevious: { type: Type.NUMBER },
            meterReadingCurrent: { type: Type.NUMBER },
            amountDue: { type: Type.NUMBER },
            amountAfterDueDate: { type: Type.NUMBER },
            providerName: { type: Type.STRING },
            status: { type: Type.STRING, enum: ["PAID", "UNPAID"] },
            readingDate: { type: Type.STRING },
            tariffType: { type: Type.STRING, description: "e.g. A-1a(01)" },
            sanctionedLoad: { type: Type.STRING, description: "e.g. 3.0 KW" },
            feederName: { type: Type.STRING },
            division: { type: Type.STRING },
            subDivision: { type: Type.STRING },
            meterNo: { type: Type.STRING },
            taxes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  description: { type: Type.STRING },
                  amount: { type: Type.NUMBER }
                }
              }
            }
          },
          required: [
            "referenceNumber", "consumerName", "address", "billingMonth", 
            "issueDate", "dueDate", "amountDue", "amountAfterDueDate", 
            "providerName", "status", "taxes"
          ]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No data received from AI");
    
    return JSON.parse(text) as BillData;

  } catch (error) {
    console.error("Error fetching bill data:", error);
    throw new Error("Failed to retrieve bill details. Please check the reference number and try again.");
  }
};