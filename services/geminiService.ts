import { GoogleGenAI, Type } from "@google/genai";
import { FlightData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFlightDetails = async (
  ticketNumber: string,
  language: string
): Promise<FlightData> => {
  const model = "gemini-2.5-flash";

  const prompt = `
    You are a Smart Airport Assistant. A traveler has scanned their ticket: "${ticketNumber}".
    Generate a realistic, detailed status update for this flight.
    
    Current simulated time: ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.
    
    If the ticket number looks fake or short, just invent a realistic flight (e.g., to Paris, Tokyo, New York) to demonstrate the app capabilities.
    
    Translate ALL user-facing strings (titles, descriptions, greetings, weather) into the language code: "${language}".
    
    The output must strictly follow the JSON schema.
    
    Specific requirements:
    1. Create 3-4 logical 'steps' for the user (e.g., Security Check, Go to Gate B12, Boarding).
    2. Provide 3-4 nearby Points of Interest (POIs) with realistic wait times (e.g., Starbucks: 12 min wait).
    3. Determine a realistic status (mostly 'On Time' or 'Boarding').
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          airline: { type: Type.STRING },
          flightNumber: { type: Type.STRING },
          destination: { type: Type.STRING },
          departureTime: { type: Type.STRING },
          gate: { type: Type.STRING },
          terminal: { type: Type.STRING },
          boardingTime: { type: Type.STRING },
          status: { type: Type.STRING, enum: ['On Time', 'Delayed', 'Boarding', 'Departed'] },
          weatherAtDest: { type: Type.STRING, description: "Short weather summary at destination e.g. 'Sunny 24°C'" },
          greeting: { type: Type.STRING, description: "A warm, short welcoming message in the requested language" },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.INTEGER },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                status: { type: Type.STRING, enum: ['completed', 'current', 'upcoming'] },
                estimatedTimeMin: { type: Type.INTEGER },
                iconType: { type: Type.STRING, enum: ['check-in', 'security', 'gate', 'coffee', 'boarding'] }
              },
              required: ['id', 'title', 'description', 'status', 'estimatedTimeMin', 'iconType']
            }
          },
          nearbyPOIs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                category: { type: Type.STRING, enum: ['food', 'restroom', 'lounge', 'shop'] },
                waitTimeMin: { type: Type.INTEGER },
                distanceMin: { type: Type.INTEGER },
                isCrowded: { type: Type.BOOLEAN }
              },
              required: ['name', 'category', 'waitTimeMin', 'distanceMin', 'isCrowded']
            }
          }
        },
        required: ['airline', 'flightNumber', 'destination', 'departureTime', 'gate', 'status', 'steps', 'nearbyPOIs', 'weatherAtDest', 'greeting']
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as FlightData;
};