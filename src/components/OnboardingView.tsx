import React, { useState } from "react";
import { ONBOARDING_CARDS } from "../data";
import { TextureOverlay } from "./TextureOverlay";

interface OnboardingViewProps {
  onComplete: () => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete }) => {
  const [currentPage, setCurrentPage] = useState(0);

  const nextCard = () => {
    if (currentPage < ONBOARDING_CARDS.length - 1) {
      setCurrentPage((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const currentCard = ONBOARDING_CARDS[currentPage];

  return (
    <div className="min-h-screen bg-earth-dark flex flex-col justify-between p-6 max-w-md mx-auto fade-in-slide">
      {/* App Header */}
      <header className="text-center pt-8">
        <h1 id="onboarding-logo" className="text-earth-cream font-serif text-3xl tracking-[0.3em]">
          ISCA
        </h1>
        <p className="text-earth-moss-light text-xs font-mono uppercase tracking-[0.15em] mt-1">
          REPOSITÓRIO MENTAL & INSIGHTS
        </p>
      </header>

      {/* Slide Content */}
      <main className="flex-1 flex flex-col justify-center my-8">
        <div className="bg-earth-card border border-earth-border rounded-xl  overflow-hidden transition-all duration-500 shadow-2xl flex flex-col h-[480px]">
          {/* Card Top Texture Preview */}
          <div className="h-48 w-full relative">
            {currentPage === 0 && <TextureOverlay itemId="editorial-dark" />}
            {currentPage === 1 && <TextureOverlay itemId="recife-nordeste" />}
            {currentPage === 2 && <TextureOverlay itemId="renda-renascenca" />}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-earth-card to-transparent" />
          </div>

          {/* Card Copy */}
          <div className="p-8 flex flex-col justify-between flex-1">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-earth-cream tracking-tight leading-tight">
                {currentCard.title}
              </h2>
              <p className="text-xl font-serif text-earth-terracotta mt-1 italic">
                {currentCard.subtitle}
              </p>
            </div>
            
            <p className="text-earth-cream-muted text-sm leading-relaxed font-sans">
              {currentCard.description}
            </p>
          </div>
        </div>
      </main>

      {/* Navigation Dot Indicators & Trigger Action */}
      <footer className="space-y-6 pb-6">
        <div className="flex justify-center items-center gap-2">
          {ONBOARDING_CARDS.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentPage ? "w-6 bg-earth-terracotta" : "w-2 bg-earth-gray"
              }`}
              aria-label={`Ir para o card ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={nextCard}
          className="w-full bg-earth-terracotta hover:bg-earth-terracotta-hover text-earth-cream py-4 rounded-lg font-mono uppercase tracking-[0.2em] text-xs font-semibold shadow-lg transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] border border-earth-terracotta/40"
        >
          {currentPage === ONBOARDING_CARDS.length - 1 ? "COMEÇAR" : "PRÓXIMO"}
        </button>
      </footer>
    </div>
  );
};
