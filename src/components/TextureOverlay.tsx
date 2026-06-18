import React from "react";

interface TextureOverlayProps {
  itemId: string;
  className?: string;
}

export const TextureOverlay: React.FC<TextureOverlayProps> = ({ itemId, className = "absolute inset-0 w-full h-full object-cover" }) => {
  // Normalize ID or select a style based on keywords
  const idValue = itemId.toLowerCase();

  if (idValue.includes("recife") || idValue.includes("luz")) {
    // Recife - luz e cor do Nordeste: Warm golden light casting colonial window reflections
    return (
      <div className={`${className} bg-[#1a140f] overflow-hidden relative flex items-center justify-center`}>
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#0a0a09]/80 mix-blend-multiply" />
        <svg viewBox="0 0 400 300" className="opacity-40 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Colonial window shadow cast */}
          <rect width="400" height="300" fill="#2d1a10" />
          <path d="M 50,0 L 150,0 L 350,300 L 250,300 Z" fill="#eb9c5e" opacity="0.3" filter="blur(8px)" />
          <path d="M 120,0 L 220,0 L 400,270 L 300,270 Z" fill="#7a3e26" opacity="0.25" filter="blur(4px)" />
          {/* Shadow window panes */}
          <line x1="0" y1="120" x2="400" y2="280" stroke="#000" strokeWidth="24" opacity="0.6" filter="blur(6px)" />
          <line x1="180" y1="0" x2="180" y2="300" stroke="#000" strokeWidth="32" opacity="0.5" filter="blur(8px)" />
        </svg>
      </div>
    );
  }

  if (idValue.includes("editorial") || idValue.includes("dark")) {
    // Estética Editorial Dark: Layout grid, fine serif type outline and extreme vertical margins
    return (
      <div className={`${className} bg-[#0c0c0b] overflow-hidden relative flex items-center justify-center`}>
        <svg viewBox="0 0 400 300" className="opacity-25 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#0d0d0c" />
          {/* Fine typographic grid lines */}
          <line x1="40" y1="0" x2="40" y2="300" stroke="#aba495" strokeWidth="0.5" opacity="0.3" />
          <line x1="360" y1="0" x2="360" y2="300" stroke="#aba495" strokeWidth="0.5" opacity="0.3" />
          <line x1="0" y1="40" x2="400" y2="40" stroke="#aba495" strokeWidth="0.5" opacity="0.3" />
          <line x1="0" y1="260" x2="400" y2="260" stroke="#aba495" strokeWidth="0.5" opacity="0.3" />
          {/* Classical geometric circle */}
          <circle cx="200" cy="150" r="80" stroke="#7a3e26" strokeWidth="1" strokeDasharray="3,3" fill="none" opacity="0.5" />
          {/* Typographic elements */}
          <text x="60" y="240" fontFamily="serif" fontSize="64" fill="#f5f0e6" opacity="0.1" fontWeight="italic">I S C A</text>
        </svg>
      </div>
    );
  }

  if (idValue.includes("renda") || idValue.includes("renascenca")) {
    // Renda Renascença: fine intricate mesh, spirals, concentric white/cream lace paths
    return (
      <div className={`${className} bg-[#121411] overflow-hidden relative`}>
        <svg viewBox="0 0 400 300" className="opacity-35 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Lace details */}
          <path d="M-50,350 C100,200 300,300 450,-50" fill="none" stroke="#f5f0e6" strokeWidth="2" strokeDasharray="1,6" opacity="0.4" />
          <path d="M-30,370 C120,220 280,280 430,-30" fill="none" stroke="#f5f0e6" strokeWidth="1" opacity="0.2" />
          
          {/* Interlocking webs */}
          <circle cx="100" cy="100" r="50" stroke="#f5f0e6" strokeWidth="0.75" fill="none" opacity="0.25" strokeDasharray="2,4" />
          <circle cx="100" cy="100" r="40" stroke="#f5f0e6" strokeWidth="0.5" fill="none" opacity="0.2" />
          <circle cx="280" cy="200" r="70" stroke="#aba495" strokeWidth="0.75" fill="none" opacity="0.25" strokeDasharray="3,3" />
          <circle cx="280" cy="200" r="55" stroke="#aba495" strokeWidth="0.5" fill="none" opacity="0.2" />
          
          {/* Radiating lines of lace */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * Math.PI) / 6;
            const x2 = 280 + Math.cos(angle) * 70;
            const y2 = 200 + Math.sin(angle) * 70;
            return (
              <line key={i} x1="280" y1="200" x2={x2} y2={y2} stroke="#aba495" strokeWidth="0.5" opacity="0.15" />
            );
          })}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI) / 4;
            const x2 = 100 + Math.cos(angle) * 50;
            const y2 = 100 + Math.sin(angle) * 50;
            return (
              <line key={i} x1="100" y1="100" x2={x2} y2={y2} stroke="#f5f0e6" strokeWidth="0.5" opacity="0.15" />
            );
          })}
        </svg>
      </div>
    );
  }

  if (idValue.includes("cordel") || idValue.includes("xilo")) {
    // Cartaz de Cordel: Wood engraving strokes and high-contrast rough lines
    return (
      <div className={`${className} bg-[#181613] overflow-hidden relative`}>
        <svg viewBox="0 0 400 300" className="opacity-30 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Carved background texture */}
          {Array.from({ length: 15 }).map((_, i) => (
            <path
              key={i}
              d={`M ${-20 + i * 30} 0 L ${10 + i * 30} 300`}
              stroke="#aba495"
              strokeWidth="1.5"
              strokeDasharray="5,15,2,8"
              fill="none"
              opacity="0.15"
            />
          ))}
          {/* Bold woodcut graphics */}
          <rect x="120" y="60" width="160" height="180" stroke="#f5f0e6" strokeWidth="3" fill="none" opacity="0.3" />
          <path d="M 140,80 L 260,80 L 260,220 L 140,220 Z" fill="#aba495" opacity="0.08" />
          <line x1="200" y1="60" x2="200" y2="240" stroke="#f5f0e6" strokeWidth="2" opacity="0.25" />
          <circle cx="200" cy="150" r="30" fill="none" stroke="#f5f0e6" strokeWidth="3" opacity="0.2" />
        </svg>
      </div>
    );
  }

  if (idValue.includes("terracota") || idValue.includes("argila") || idValue.includes("barro")) {
    // Terracota Queimada: Clay cracked earth lines with a terracotta cast
    return (
      <div className={`${className} bg-[#211612] overflow-hidden relative`}>
        <svg viewBox="0 0 400 300" className="opacity-45 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#2d160f" />
          {/* Cracked earth nodes */}
          <path d="M 0,150 L 80,130 L 120,60 L 200,80 L 250,50 L 310,120 L 400,100" fill="none" stroke="#7a3e26" strokeWidth="1.5" />
          <path d="M 80,130 L 150,170 L 160,250 L 110,300" fill="none" stroke="#7a3e26" strokeWidth="1" />
          <path d="M 120,60 L 160,0" fill="none" stroke="#7a3e26" strokeWidth="1" />
          <path d="M 200,80 L 210,160 L 300,190 L 310,120" fill="none" stroke="#7a3e26" strokeWidth="1.5" />
          <path d="M 210,160 L 150,170" fill="none" stroke="#7a3e26" strokeWidth="1" />
          <path d="M 300,190 L 350,260 L 400,250" fill="none" stroke="#7a3e26" strokeWidth="1" />
          <path d="M 310,120 L 380,130 L 400,60" fill="none" stroke="#7a3e26" strokeWidth="1" />
          <path d="M 150,170 L 210,160" fill="none" stroke="#7a3e26" strokeWidth="1" />
          <path d="M 210,160 L 240,240 L 160,250" fill="none" stroke="#7a3e26" strokeWidth="1.5" />
          <path d="M 240,240 L 300,190" fill="none" stroke="#7a3e26" strokeWidth="1" />
          <path d="M 250,50 L 310,0" fill="none" stroke="#7a3e26" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  // Default wave-like desert sand/ripple textures
  return (
    <div className={`${className} bg-[#141413] overflow-hidden relative`}>
      <svg viewBox="0 0 400 300" className="opacity-25 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <path d="M 0,50 Q 100,80 200,50 T 400,50" fill="none" stroke="#aba495" strokeWidth="1" opacity="0.3" />
        <path d="M 0,100 Q 120,130 220,95 T 400,110" fill="none" stroke="#aba495" strokeWidth="1.2" opacity="0.4" />
        <path d="M 0,150 Q 80,180 180,140 T 400,160" fill="none" stroke="#aba495" strokeWidth="1.5" opacity="0.5" />
        <path d="M 0,200 Q 130,230 230,195 T 400,210" fill="none" stroke="#aba495" strokeWidth="1.2" opacity="0.4" />
        <path d="M 0,250 Q 90,280 210,240 T 400,260" fill="none" stroke="#aba495" strokeWidth="1" opacity="0.3" />
      </svg>
    </div>
  );
};
