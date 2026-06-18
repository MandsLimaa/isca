import React, { useState } from "react";
import { AcervoItem } from "../types";
import { TextureOverlay } from "./TextureOverlay";
import { Plus, X, Bookmark, ExternalLink } from "lucide-react";

interface AcervoViewProps {
  acervo: AcervoItem[];
  onAddItem: (item: Omit<AcervoItem, "id">) => void;
  onDeleteItem?: (id: string) => void;
}

export const AcervoView: React.FC<AcervoViewProps> = ({ acervo, onAddItem, onDeleteItem }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [category, setCategory] = useState<AcervoItem["category"]>("INSPIRAÇÃO VISUAL");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !note.trim()) return;

    onAddItem({
      title: title.trim(),
      note: note.trim(),
      category,
    });

    // Reset Form
    setTitle("");
    setNote("");
    setCategory("INSPIRAÇÃO VISUAL");
    setIsOpen(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6 fade-in-slide pb-24">
      {/* Header section matching Image 3 */}
      <div className="mb-8 mt-4">
        <h1 className="text-3xl md:text-4xl font-serif text-earth-cream tracking-tight">
          Meu Acervo
        </h1>
        <p className="text-earth-cream-muted text-sm mt-2 font-sans max-w-lg">
          Este é o seu mundo criativo — a fonte profunda e sensorial de onde brotam suas ideias.
        </p>
      </div>

      {/* Button to open Add form directly matching Image 3 positioning */}
      <div className="flex justify-end mb-8">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-earth-terracotta hover:bg-earth-terracotta-hover text-earth-cream flex items-center gap-2 px-5 py-3 rounded-md font-mono text-xs uppercase tracking-wider transition-all duration-300 transform active:scale-95 shadow-md font-semibold"
        >
          <Plus size={16} /> Adicionar ao acervo
        </button>
      </div>

      {/* Repertoire Cards Grid matching Image 3 structure */}
      <div className="space-y-6">
        {acervo.map((item) => (
          <div
            key={item.id}
            className="group relative bg-earth-card border border-earth-border hover:border-earth-moss/50 rounded-xl overflow-hidden shadow-lg transition-all duration-300 min-h-[220px] flex flex-col justify-between"
          >
            {/* Embedded texture in the background representing that item */}
            <div className="absolute inset-0 z-0">
              <TextureOverlay itemId={item.id} />
              <div className="absolute inset-0 bg-gradient-to-t from-earth-card via-earth-card/90 to-earth-card/50" />
            </div>

            {/* Core Card Info */}
            <div className="relative z-10 p-6 flex flex-col justify-between h-full flex-1">
              {/* Card Meta Row */}
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-mono tracking-[0.15em] bg-earth-moss/40 text-earth-cream-muted border border-earth-moss/40 px-2 py-1 rounded">
                  {item.category}
                </span>

                {/* Aesthetic interactive tools */}
                <div className="flex items-center gap-2">
                  <Bookmark size={15} className="text-earth-cream/40 hover:text-earth-terracotta transition-colors" />
                  {onDeleteItem && (
                    <button
                      onClick={() => onDeleteItem(item.id)}
                      className="text-[#99473b] hover:text-[#c45a4b] text-xs font-mono tracking-wider ml-2 bg-[#42211d]/50 px-2 py-0.5 rounded border border-[#6b2a22]"
                      title="Deletar este fragmento"
                    >
                      Remover
                    </button>
                  )}
                </div>
              </div>

              {/* Título & Nota */}
              <div className="mt-2 space-y-2">
                <h3 className="text-2xl font-serif text-earth-cream tracking-tight leading-snug group-hover:text-[#fffaef] transition-colors">
                  {item.title}
                </h3>
                <p className="text-earth-cream-muted font-sans text-sm md:text-sm leading-relaxed max-w-xl">
                  {item.note}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Form sliding modal or overlay to append item */}
      {isOpen && (
        <div className="fixed inset-0 bg-earth-dark/95 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-earth-card border border-earth-border rounded-xl max-w-md w-full p-6 shadow-2xl relative animate-[fadeInSlideAction_0.3s_cubic-bezier(0.16,1,0.3,1)_forwards]">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-earth-cream-muted hover:text-earth-cream transition-colors"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-serif text-earth-cream mb-4 tracking-tight">
              Capturar Novo Fragmento
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-earth-cream-muted mb-1">
                  Qual é o título?
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Cerâmica rústica do Cariri"
                  className="w-full bg-[#1b1b19] border border-earth-border focus:border-earth-terracotta text-earth-cream rounded p-3 text-sm focus:outline-none placeholder-earth-cream-muted/30"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-earth-cream-muted mb-1">
                  Categoria Criativa
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AcervoItem["category"])}
                  className="w-full bg-[#1b1b19] border border-earth-border focus:border-earth-terracotta text-earth-cream rounded p-3 text-sm focus:outline-none"
                >
                  <option value="INSPIRAÇÃO VISUAL">INSPIRAÇÃO VISUAL</option>
                  <option value="REFERÊNCIA DE ESTILO">REFERÊNCIA DE ESTILO</option>
                  <option value="ESTUDO DE CASO">ESTUDO DE CASO</option>
                  <option value="TEXTURA">TEXTURA</option>
                  <option value="SENSORIAL">SENSORIAL</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-earth-cream-muted mb-1">
                  Nota Curta
                </label>
                <textarea
                  required
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Seu breve pensamento, reflexão ou o porquê de essa referência ser inestimável."
                  className="w-full bg-[#1b1b19] border border-earth-border focus:border-earth-terracotta text-earth-cream rounded p-3 text-sm focus:outline-none resize-none placeholder-earth-cream-muted/30"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 border border-earth-border hover:bg-earth-gray text-earth-cream py-3 rounded text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-earth-terracotta hover:bg-earth-terracotta-hover text-earth-cream py-3 rounded text-xs font-mono uppercase tracking-wider transition-colors font-semibold shadow"
                >
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
