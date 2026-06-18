import React, { useState, useEffect } from "react";
import { ScreenId, AcervoItem, IscaResult } from "./types";
import { INITIAL_ACERVO } from "./data";
import { OnboardingView } from "./components/OnboardingView";
import { PocoView } from "./components/PocoView";
import { ProvocationsView } from "./components/ProvocationsView";
import { AcervoView } from "./components/AcervoView";
import { ManifestoView } from "./components/ManifestoView";
import { 
  Compass, 
  Sparkles, 
  Bookmark, 
  BookOpen, 
  RotateCcw, 
  HelpCircle, 
  Menu, 
  Info 
} from "lucide-react";

export default function App() {
  const [screen, setScreen] = useState<ScreenId>("ONBOARDING");
  
  // Repertoire state loaded from localStorage, with 4 fallback initial items
  const [acervo, setAcervo] = useState<AcervoItem[]>(() => {
    const saved = localStorage.getItem("isca_acervo");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_ACERVO;
      }
    }
    return INITIAL_ACERVO;
  });

  // Latest ISCA result & full history
  const [latestIsca, setLatestIsca] = useState<IscaResult | null>(() => {
    const saved = localStorage.getItem("isca_latest");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [history, setHistory] = useState<IscaResult[]>(() => {
    const saved = localStorage.getItem("isca_history");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [loading, setLoading] = useState(false);

  // Check if onboarding completed previously
  useEffect(() => {
    const onboardingDone = localStorage.getItem("isca_onboarding_completed");
    if (onboardingDone === "true") {
      setScreen("THE_WELL");
    } else {
      setScreen("ONBOARDING");
    }
  }, []);

  // Persist Acervo changes
  useEffect(() => {
    localStorage.setItem("isca_acervo", JSON.stringify(acervo));
  }, [acervo]);

  // Persist latest results
  useEffect(() => {
    if (latestIsca) {
      localStorage.setItem("isca_latest", JSON.stringify(latestIsca));
    }
  }, [latestIsca]);

  // Persist full history
  useEffect(() => {
    localStorage.setItem("isca_history", JSON.stringify(history));
  }, [history]);

  // Handler to clear onboarding/data (re-start onboarding)
  const handleResetApp = () => {
    if (window.confirm("Deseja reiniciar a jornada da ISCA? Isso redefinirá suas configurações.")) {
      localStorage.removeItem("isca_onboarding_completed");
      localStorage.setItem("isca_acervo", JSON.stringify(INITIAL_ACERVO));
      localStorage.removeItem("isca_latest");
      localStorage.removeItem("isca_history");
      setAcervo(INITIAL_ACERVO);
      setLatestIsca(null);
      setHistory([]);
      setScreen("ONBOARDING");
    }
  };

  // Onboarding exit
  const handleOnboardingComplete = () => {
    localStorage.setItem("isca_onboarding_completed", "true");
    setScreen("THE_WELL");
  };

  // Add Item to Repertoire
  const handleAddAcervoItem = (newItem: Omit<AcervoItem, "id">) => {
    const fresh: AcervoItem = {
      ...newItem,
      id: "acervo-" + Date.now().toString(36),
    };
    setAcervo((prev) => [fresh, ...prev]);
  };

  // Delete Item from Repertoire
  const handleDeleteAcervoItem = (id: string) => {
    setAcervo((prev) => prev.filter((item) => item.id !== id));
  };

  // Main generator calling server-side proxy
  const handleGenerateIsca = async (briefingText: string) => {
    setLoading(true);
    try {
      const response = await fetch("/api/generate-isca", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          briefing: briefingText,
          acervo: acervo,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.details ? `${errorData.error} (${errorData.details})` : (errorData.error || "Houve uma falha na chamada com a API."));
      }

      const result = await response.json();
      
      const newIsca: IscaResult = {
        question: result.question || "Como este vazio pode guiar sua criação?",
        selectedFragmentIds: result.selectedFragmentIds || [],
        explanation: result.explanation || "",
        briefing: briefingText,
        timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        isFallback: result.isFallback,
        apiErrorReason: result.apiErrorReason,
      };

      setLatestIsca(newIsca);
      setHistory((prev) => [newIsca, ...prev]);
      setScreen("PROVOCATIONS");
    } catch (error) {
      console.error("Erro ao cruzar acervo e briefing:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Let onboarding render standalone
  if (screen === "ONBOARDING") {
    return <OnboardingView onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-earth-dark text-earth-cream flex flex-col justify-between select-none">
      {/* Editorial Navigation Header matching top-bar of Image 2 & 3 */}
      <header className="sticky top-0 z-40 bg-earth-dark/90 backdrop-blur-md border-b border-earth-border/60 py-4 px-6 flex justify-between items-center max-w-2xl mx-auto w-full">
        {/* Reset / Onboarding Back-pedal */}
        <button 
          onClick={handleResetApp}
          title="Reiniciar jornada ISCA"
          className="text-earth-cream-muted hover:text-earth-terracotta transition-colors p-2"
        >
          <RotateCcw size={18} />
        </button>

        {/* Brand Logo Header */}
        <h1 
          onClick={() => setScreen("THE_WELL")} 
          className="font-serif text-2xl tracking-[0.3em] text-earth-cream cursor-pointer hover:opacity-90 select-none"
        >
          ISCA <span className="text-[10px] text-earth-terracotta translate-y-[-1px] absolute font-sans font-light">®</span>
        </h1>

        {/* Floating helper / user info */}
        <button 
          onClick={() => setScreen("MANIFESTO")}
          title="Consultar filosofia"
          className="text-earth-cream-muted hover:text-earth-cream transition-colors p-2"
        >
          <Info size={18} />
        </button>
      </header>

      {/* Main Container Views Frame */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4">
        {screen === "THE_WELL" && (
          <PocoView 
            acervo={acervo}
            onGenerateIsca={handleGenerateIsca}
            loading={loading}
          />
        )}

        {screen === "PROVOCATIONS" && (
          <ProvocationsView 
            currentIscaResult={latestIsca}
            history={history}
            acervo={acervo}
            onNavigateToWell={() => setScreen("THE_WELL")}
          />
        )}

        {screen === "ACERVO" && (
          <AcervoView 
            acervo={acervo}
            onAddItem={handleAddAcervoItem}
            onDeleteItem={handleDeleteAcervoItem}
          />
        )}

        {screen === "MANIFESTO" && (
          <ManifestoView />
        )}
      </main>

      {/* Bottom Editorial Navigation Tab bar matching Image 2 & Image 3 perfectly */}
      <footer className="fixed bottom-0 inset-x-0 bg-[#0d0d0c]/95 border-t border-earth-border backdrop-blur-lg py-3 z-40">
        <div className="max-w-md mx-auto px-4 flex justify-around items-center">
          
          {/* Tab 1: The Well */}
          <button
            onClick={() => setScreen("THE_WELL")}
            className={`flex flex-col items-center gap-1 group transition-all duration-300 ${
              screen === "THE_WELL" ? "text-earth-cream scale-105" : "text-earth-cream-muted/60 hover:text-earth-cream-muted"
            }`}
          >
            <Compass size={20} className={screen === "THE_WELL" ? "text-earth-terracotta" : ""} />
            <span className="text-[10px] font-mono tracking-wider font-light">The Well</span>
          </button>

          {/* Tab 2: Provocations */}
          <button
            onClick={() => setScreen("PROVOCATIONS")}
            className={`flex flex-col items-center gap-1 group transition-all duration-300 ${
              screen === "PROVOCATIONS" ? "text-earth-cream scale-105" : "text-earth-cream-muted/60 hover:text-earth-cream-muted"
            }`}
          >
            <Sparkles size={20} className={screen === "PROVOCATIONS" ? "text-earth-terracotta animate-pulse" : ""} />
            <span className="text-[10px] font-mono tracking-wider font-light">Provocations</span>
          </button>

          {/* Tab 3: Acervo */}
          <button
            onClick={() => setScreen("ACERVO")}
            className={`flex flex-col items-center gap-1 group transition-all duration-300 ${
              screen === "ACERVO" ? "text-earth-cream scale-105" : "text-earth-cream-muted/60 hover:text-earth-cream-muted"
            }`}
          >
            <Bookmark size={20} className={screen === "ACERVO" ? "text-earth-terracotta" : ""} />
            <span className="text-[10px] font-mono tracking-wider font-light">Acervo</span>
          </button>

          {/* Tab 4: Manifesto */}
          <button
            onClick={() => setScreen("MANIFESTO")}
            className={`flex flex-col items-center gap-1 group transition-all duration-300 ${
              screen === "MANIFESTO" ? "text-earth-cream scale-105" : "text-earth-cream-muted/60 hover:text-earth-cream-muted"
            }`}
          >
            <BookOpen size={20} className={screen === "MANIFESTO" ? "text-earth-terracotta" : ""} />
            <span className="text-[10px] font-mono tracking-wider font-light">Manifesto</span>
          </button>

        </div>
      </footer>
    </div>
  );
}
