import React, { useState } from "react";
import { Sparkles, HelpCircle, ArrowRight } from "lucide-react";
import { AcervoItem, IscaResult } from "../types";

interface PocoViewProps {
  acervo: AcervoItem[];
  onGenerateIsca: (briefing: string) => Promise<void>;
  loading: boolean;
}

const PRESET_BRIEFINGS = [
  "Campanha para marca de joias artesanais inspirada no Sertão.",
  "Branding para marca de mel de abelhas nativas da caatinga brasileira.",
  "Identidade visual de uma cafeteria editorial em casarão histórico de Olinda.",
  "Embalagem de cosméticos orgânicos à base de argila e ervas rústicas brasileiras."
];

export const PocoView: React.FC<PocoViewProps> = ({ acervo, onGenerateIsca, loading }) => {
  const [briefing, setBriefing] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!briefing.trim()) return;
    setErrorMessage("");

    try {
      await onGenerateIsca(briefing.trim());
    } catch (err: any) {
      setErrorMessage(err.message || "Erro inesperado ao falar com o motor ISCA.");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4 md:p-6 fade-in-slide pb-24">
      {/* Editorial Title */}
      <div className="mb-8 mt-4">
        <h1 className="text-3xl md:text-4xl font-serif text-earth-cream tracking-tight">
          O Poço
        </h1>
        <p className="text-earth-cream-muted text-sm mt-2 font-sans">
          Arremesse o seu briefing no poço de silêncio da ISCA e deixe o atrito com o seu repertório acender a fresta.
        </p>
      </div>

      {loading ? (
        // High fidelity editorial slow thinking loading state
        <div className="bg-earth-card border border-earth-border rounded-xl p-10 flex flex-col justify-center items-center py-20 text-center space-y-6">
          <div className="w-16 h-16 relative">
            {/* Elegant rotating geometric lines */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-earth-terracotta/40 animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-2 rounded-full border border-earth-moss/50 animate-[spin_10s_linear_infinite_reverse]" />
            <div className="absolute inset-5 rounded-full bg-earth-terracotta/10 animate-ping duration-1000" />
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-xl text-earth-cream italic">
              "O pensamento lento requer paciência..."
            </h3>
            <p className="text-xs font-mono text-earth-cream-muted tracking-widest uppercase">
              cruzando briefings • tencionando fragmentos
            </p>
          </div>

          <div className="text-xs text-earth-moss-light max-w-xs leading-relaxed italic">
            Colidindo elementos do acervo para criar faíscas. Não estamos resolvendo seu briefing, estamos acendendo o fósforo.
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Main Briefing TextArea */}
          <div className="space-y-2">
            <label className="block text-xs font-mono uppercase tracking-widest text-earth-cream-muted">
              Briefing do Cliente ou Dilema Prático
            </label>
            <div className="relative">
              <textarea
                required
                rows={5}
                value={briefing}
                onChange={(e) => setBriefing(e.target.value)}
                placeholder="Exemplo: Preciso criar um conceito de restaurante de comida nordestina contemporâneo, fugindo de clichês rústicos tradicionais e trazendo elegância..."
                className="w-full bg-earth-card border border-earth-border focus:border-earth-terracotta hover:border-earth-border/80 text-earth-cream rounded-xl p-5 text-sm md:text-base focus:outline-none resize-none transition-all duration-300 placeholder-earth-cream-muted/30 focus:ring-1 focus:ring-earth-terracotta/30 shadow-inner"
              />
              <span className="absolute bottom-3 right-4 text-[10px] font-mono text-earth-cream-muted/40 italic">
                {briefing.length} caracteres
              </span>
            </div>
          </div>

          {/* Preset Buttons for easy testing */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-earth-cream-muted font-mono text-[10px] uppercase tracking-widest">
              <Sparkles size={11} className="text-earth-terracotta" />
              Ou preencha com um briefing de teste:
            </div>
            <div className="flex flex-wrap gap-2">
              {PRESET_BRIEFINGS.map((testBrief, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setBriefing(testBrief)}
                  className="bg-earth-gray border border-earth-border hover:border-earth-terracotta/40 text-earth-cream-muted hover:text-earth-cream text-xs px-3.5 py-2.5 rounded-lg transition-all duration-300 font-sans text-left leading-relaxed active:scale-[0.98]"
                >
                  "{testBrief}"
                </button>
              ))}
            </div>
          </div>

          {errorMessage && (
            <div className="bg-[#421d19]/60 border border-[#702b22] text-[#e37e71] p-4 rounded-xl text-xs space-y-1">
              <p className="font-semibold font-mono">Falha ao cruzar mundos:</p>
              <p>{errorMessage}</p>
            </div>
          )}

          {/* Submit Action */}
          <button
            type="submit"
            disabled={!briefing.trim() || acervo.length === 0}
            className={`w-full text-earth-cream py-4 rounded-xl font-mono uppercase tracking-[0.2em] text-xs font-semibold shadow-lg transition-all duration-300 flex items-center justify-center gap-2 border ${
              briefing.trim() && acervo.length > 0
                ? "bg-earth-terracotta hover:bg-earth-terracotta-hover border-earth-terracotta/40 cursor-pointer transform hover:scale-[1.01] active:scale-[0.99]"
                : "bg-earth-gray border-earth-border text-earth-cream-muted/40 cursor-not-allowed"
            }`}
          >
            {acervo.length === 0 ? "Adicione itens ao acervo primeiro" : "Gerar Isca Criativa"}
            <ArrowRight size={14} />
          </button>

          {acervo.length === 0 && (
            <p className="text-center font-serif text-earth-terracotta text-xs italic mt-2">
              A ISCA precisa de combustível. Vá em 'Acervo' e adicione ou certifique-se de ter fragmentos!
            </p>
          )}
        </form>
      )}
    </div>
  );
};
