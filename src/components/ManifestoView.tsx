import React from "react";
import { BookOpen, HelpCircle, Pocket, MapPin } from "lucide-react";

export const ManifestoView: React.FC = () => {
  return (
    <div className="max-w-xl mx-auto p-4 md:p-6 fade-in-slide pb-24">
      {/* Manifesto Cover style */}
      <div className="text-center space-y-3 mb-10 mt-6">
        <h1 className="text-4xl font-serif text-earth-cream tracking-widest uppercase">
          Manifesto
        </h1>
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-earth-terracotta">
          Pensamento Lento & Intuição
        </p>
      </div>

      <div className="space-y-8 text-[#ccc6b9] font-sans text-sm md:text-base leading-relaxed">
        <p className="first-letter:text-5xl first-letter:font-serif first-letter:text-earth-terracotta first-letter:mr-2 first-letter:float-left">
          Eis o problema da era digital: temos excesso de soluções prontas. A inteligência artificial virou uma máquina de oferecer caminhos diretos, de gerar listagens genéricas de ideias idênticas, eliminando o atrito necessário que gera a originalidade.
        </p>

        <p className="border-l-2 border-earth-terracotta pl-4 py-1 italic font-serif text-lg text-earth-cream">
          "ISCA não te dá a ideia, ela te provoca a ter."
        </p>

        <p>
          Este aplicativo é um repositório e um ativador mental. Seu propósito não é desenhar o seu logotipo, criar o seu slogan ou fornecer um parágrafo polido para o seu post. Seu propósito é colidir duas realidades distantes: o briefing urgente do seu cliente e as suas memórias criativas salvaguardadas.
        </p>

        <div className="bg-earth-card border border-earth-border rounded-xl p-6 space-y-4 my-8">
          <h3 className="font-serif text-lg text-earth-cream">Como funciona o ciclo?</h3>
          
          <div className="space-y-4 text-xs font-mono">
            <div className="flex gap-3">
              <span className="text-earth-terracotta font-bold text-sm">01.</span>
              <div>
                <p className="text-earth-cream uppercase tracking-wide">O Acervo</p>
                <p className="text-earth-cream-muted/80 mt-1 leading-normal font-sans text-xs">
                  Você guarda fragmentos do seu repertório pessoal — a luz de Recife, a renda renascença, a xilogravura. Referências puras do seu mundo real.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-earth-terracotta font-bold text-sm">02.</span>
              <div>
                <p className="text-earth-cream uppercase tracking-wide">O Poço</p>
                <p className="text-earth-cream-muted/80 mt-1 leading-normal font-sans text-xs">
                  Você joga um briefing bruto de cliente. No fundo do poço, um algoritmo de fresta (Gemini) analisa as conexões e forças.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-earth-terracotta font-bold text-sm">03.</span>
              <div>
                <p className="text-earth-cream uppercase tracking-wide">A Provocação</p>
                <p className="text-earth-cream-muted/80 mt-1 leading-normal font-sans text-xs">
                  Sem respostas prontas, você recebe apenas uma única e profunda pergunta aberta que conecta o briefing a suas referências.
                </p>
              </div>
            </div>
          </div>
        </div>

        <p>
          O design editorial dark, o creme suave de tipos, as texturas simulando argila trincada e a areia movediça celebram o analógico e as imperfeições.
        </p>

        <div className="text-center pt-8">
          <p className="text-xs font-mono text-earth-moss-light uppercase tracking-widest">
            ISCA — Anchored Inspiration
          </p>
          <p className="text-[10px] text-earth-cream-muted/40 font-mono mt-1">
            © 2026. Feito para pensadores lentos.
          </p>
        </div>
      </div>
    </div>
  );
};
