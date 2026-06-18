export interface AcervoItem {
  id: string;
  title: string;
  note: string;
  category: "INSPIRAÇÃO VISUAL" | "REFERÊNCIA DE ESTILO" | "ESTUDO DE CASO" | "TEXTURA" | "SENSORIAL";
  imageUrl?: string;
  bgColor?: string; // fallback color if image fails
}

export interface IscaResult {
  question: string;
  selectedFragmentIds: string[];
  explanation: string;
  briefing: string;
  timestamp: string;
  isFallback?: boolean;
  apiErrorReason?: string;
}

export type ScreenId = "ONBOARDING" | "THE_WELL" | "PROVOCATIONS" | "ACERVO" | "MANIFESTO";
