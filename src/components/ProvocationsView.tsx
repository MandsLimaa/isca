import React from "react";
import { AcervoItem, IscaResult } from "../types";
import { TextureOverlay } from "./TextureOverlay";
import { HelpCircle, Sparkles, Compass, Lightbulb } from "lucide-react";

interface ProvocationsViewProps {
  currentIscaResult: IscaResult | null;
  history: IscaResult[];
  acervo: AcervoItem[];
  onNavigateToWell: () => void;
}

export const ProvocationsView: React.FC<ProvocationsViewProps> = ({
  currentIscaResult,
  history,
  acervo,
  onNavigateToWell,
}) => {
  // If we don't have a generated result, show a pristine editorial empty-state or fallback
  if (!currentIscaResult) {
    return (
      <div className="max-w-xl mx-auto p-4 md:p-6 fade-in-slide py-12 flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8">
        <div className="w-20 h-20 bg-earth-card border border-earth-border rounded-full flex items-center justify-center p-4">
          <Compass size={36} className="text-earth-terracotta animate-pulse" />
        </div>

        <div className="space-y-3">
          <h2 className="text-3xl font-serif text-earth-cream tracking-tight">
            Nenhuma isca lançada
          </h2>
          <p className="text-earth-cream-muted text-sm max-w-sm mx-auto leading-relaxed">
            Sua mente precisa de um atrito inicial. Arremesse um briefing ou dilema no Poço para gerar sua primeira provocação.
          </p>
        </div>

        <button
          onClick={onNavigateToWell}
          className="bg-earth-terracotta hover:bg-earth-terracotta-hover text-earth-cream flex items-center gap-2 px-6 py-3.5 rounded-lg font-mono text-xs uppercase tracking-widest font-semibold transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] border border-earth-terracotta/40 shadow-lg"
        >
          Ir para O Poço
        </button>

        {/* Historic provocations preview if any */}
        {history.length > 0 && (
          <div className="w-full pt-12 border-t border-earth-border">
            <h3 className="text-left font-mono text-xs uppercase tracking-widest text-earth-cream-muted mb-4">
              Histórico de Provocações ({history.length})
            </h3>
            <div className="space-y-4 text-left">
              {history.map((his, idx) => (
                <div
                  key={idx}
                  className="bg-earth-card border border-earth-border p-5 rounded-xl space-y-3 hover:border-earth-moss/50 transition-all duration-300"
                >
                  <p className="text-[10px] font-mono text-earth-terracotta uppercase tracking-wider">
                    {his.timestamp}
                  </p>
                  <h4 className="font-serif text-lg text-earth-cream leading-snug">
                    "{his.question}"
                  </h4>
                  <p className="text-[11px] font-mono text-earth-cream-muted/60 line-clamp-1 italic">
                    Briefing: {his.briefing}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Find exact acervo items that were selected by the AI
  const selectedFragments = acervo.filter((item) =>
    currentIscaResult.selectedFragmentIds.some(
      (id) => id.toLowerCase().replace(/[^a-z0-9]/g, "") === item.id.toLowerCase().replace(/[^a-z0-9]/g, "")
    )
  );

  // Fallback to active/any fragments if none could match exactly
  const fragmentsToShow =
    selectedFragments.length > 0
      ? selectedFragments
      : acervo.slice(0, Math.min(2, acervo.length));

  return (
    <div className="max-w-xl mx-auto p-4 md:p-6 fade-in-slide pb-24">
      {/* Dynamic Isca Presentation Block (Matches Image 2 styling closely) */}
      <div className="space-y-12 mt-6">
        
        {/* Fallback & API Key Information Elegant Banner */}
        {currentIscaResult.isFallback && (
          <div className="bg-[#1c1612] border border-earth-terracotta/40 p-5 rounded-xl space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-1 px-3 bg-earth-terracotta text-earth-dark text-[8px] font-mono uppercase tracking-widest font-black rounded-bl">
              Algoritmo Local
            </div>
            
            <p className="text-xs font-mono uppercase tracking-wider text-earth-terracotta font-semibold">
              Conexão Gemini em Fallback
            </p>
            
            <p className="text-xs text-[#ccc6b9] leading-relaxed font-sans">
              Algumas contas institucionais ou acadêmicas (como as vinculadas ao domínio <code className="bg-earth-dark px-1 py-0.5 rounded text-earth-terracotta font-mono font-bold text-[10px]">cesar.school</code>) possuem políticas e restrições administrativas da organização que limitam ou impedem a criação e uso de chaves do Gemini API externas, resultando em respostas de erro de autenticação ou permissão (como <code className="bg-earth-dark px-1 py-0.5 rounded text-earth-terracotta font-mono font-bold text-[10px]">PERMISSION_DENIED 403</code> ou <code className="bg-earth-dark px-1 py-0.5 rounded text-earth-terracotta font-mono font-bold text-[10px]">UNAUTHENTICATED 401</code>).
            </p>
            
            <div className="bg-earth-dark/60 border border-earth-border/40 p-4 rounded text-xs leading-relaxed font-sans text-earth-cream-muted">
              <strong className="text-earth-cream">Onde vincular sua chave gratuita do Gemini:</strong>
              <ol className="list-decimal pl-4 mt-2 space-y-2 font-sans text-[11px] text-[#bfb9ae]">
                <li>Abra as configurações do projeto clicando no menu <strong className="text-earth-cream">Settings / Secrets</strong> (ícone de engrenagem) disponível na própria barra superior ou lateral da interface do <strong className="text-earth-cream">Google AI Studio Build</strong>.</li>
                <li>Caso o assistente ou a plataforma pergunte pela variável <code className="text-earth-terracotta font-mono">GEMINI_API_KEY</code>, configure o valor correspondente à chave gratuita que você obteve no console do Gemini.</li>
                <li>Após preencher, a plataforma aplica a chave automaticamente ao container. Depois disso, basta clicar em "Lançar nova ISCA" para reativar o motor cognitivo principal da IA!</li>
              </ol>
            </div>
            
            <p className="text-[10px] font-mono text-earth-cream-muted/50 italic leading-snug">
              *Enquanto isso, fique à vontade para testar: o algoritmo poético local continuará escolhendo fragmentos do seu acervo para gerar tensões genuínas!
            </p>
          </div>
        )}

        {/* Briefing Box */}
        <div className="bg-earth-card border border-earth-border p-6 rounded-xl flex flex-col space-y-2">
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-earth-cream-muted">
            RESUMO DO BRIEFING
          </span>
          <p className="font-serif text-lg md:text-xl text-[#dfd9cc] italic font-light leading-relaxed">
            "{currentIscaResult.briefing}"
          </p>
        </div>

        {/* Selected Fragments Showcase */}
        {fragmentsToShow.map((frag, idx) => (
          <div key={frag.id} className="space-y-3">
            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-earth-border shadow-md">
              <TextureOverlay itemId={frag.id} />
              {/* Fade at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0c0c0b] via-[#0c0c0b]/40 to-transparent" />
            </div>
            
            <div className="flex justify-between items-baseline text-xs font-mono">
              <span className="text-earth-cream font-medium tracking-wide">
                {frag.title}
              </span>
              <span className="text-earth-cream-muted/50 tracking-wider">
                Frag. 0{idx + 1}
              </span>
            </div>
          </div>
        ))}

        {/* Explanation connection if returned */}
        {currentIscaResult.explanation && (
          <div className="py-2 border-t border-b border-earth-border/40 my-6 text-center">
            <p className="text-xs font-mono uppercase tracking-widest text-earth-moss-light mb-1">
              Fresta de Tensão
            </p>
            <p className="text-xs text-earth-cream-muted leading-relaxed font-sans max-w-md mx-auto italic">
              {currentIscaResult.explanation}
            </p>
          </div>
        )}

        {/* The BIG beautiful serif provocative question (Image 2 spotlight) */}
        <div className="py-8 pt-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl text-earth-cream font-serif leading-snug font-normal tracking-tight px-2">
            {currentIscaResult.question}
          </h2>

          {/* Subtitle / Signature phrase */}
          <div className="pt-6">
            <p className="text-earth-cream-muted font-serif text-sm italic tracking-wide opacity-80">
              A ideia é sua. ISCA só acende a luz.
            </p>
          </div>

          {/* Symmetrical vertical organic orange line separator at bottom of Image 2 */}
          <div className="flex justify-center pt-4">
            <div className="w-[1.5px] h-12 bg-earth-terracotta/90" />
          </div>
        </div>

        {/* Recalculate options */}
        <div className="pt-4 flex flex-col sm:flex-row gap-3">
          <button
            onClick={onNavigateToWell}
            className="flex-1 bg-earth-gray border border-earth-border hover:border-earth-terracotta/30 text-earth-cream text-xs py-3.5 rounded-lg font-mono uppercase tracking-widest transition-all duration-300"
          >
            Lançar nova ISCA
          </button>
        </div>
      </div>
    </div>
  );
};
