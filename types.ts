export interface JourneyStep {
  id: number;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'upcoming';
  estimatedTimeMin: number;
  iconType: 'check-in' | 'security' | 'gate' | 'coffee' | 'boarding';
}

export interface PointOfInterest {
  name: string;
  category: 'food' | 'restroom' | 'lounge' | 'shop';
  waitTimeMin: number; // 0 for restrooms/shops usually, actual time for food
  distanceMin: number; // Walking time
  isCrowded: boolean;
}

export interface FlightData {
  airline: string;
  flightNumber: string;
  destination: string;
  departureTime: string; // HH:MM
  gate: string;
  terminal: string;
  boardingTime: string; // HH:MM
  status: 'On Time' | 'Delayed' | 'Boarding' | 'Departed';
  steps: JourneyStep[];
  nearbyPOIs: PointOfInterest[];
  weatherAtDest: string;
  greeting: string;
}

export interface LanguageOption {
  code: string;
  name: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
];