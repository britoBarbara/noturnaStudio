import React, { useEffect, useState } from 'react';
import { ArrowDownRight, X } from 'lucide-react';
import { PortfolioPiece, ResidentArtist } from '../types/studio';
import { ResidentPortrait } from './ResidentPortrait';
import { PortfolioArtworkSvg } from './TattooArtworkSvg';

interface ArtistModalProps {
  artist: ResidentArtist | null;
  onClose: () => void;
  onBookArtist: (artist: ResidentArtist) => void;
}

export const ArtistModal: React.FC<ArtistModalProps> = ({
  artist,
  onClose,
  onBookArtist,
}) => {
  const [selectedPiece, setSelectedPiece] = useState<PortfolioPiece | null>(null);

  useEffect(() => {
    setSelectedPiece(null);
  }, [artist]);

  useEffect(() => {
    if (!artist) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [artist, onClose]);

  if (!artist) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#111111]/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="artist-modal-title"
      onClick={onClose}
    >
      <div
        className="relative bg-[#F8F8F6] brutal-box-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barra superior do modal */}
        <div className="sticky top-0 z-10 bg-[#E63223] text-white border-b-[3px] border-[#111111] px-5 py-4 flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-3 min-w-0">
            <h3
              id="artist-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight truncate"
            >
              {artist.name}
            </h3>
            <span className="font-mono-noturna text-xs sm:text-sm font-bold text-[#D9FF00] shrink-0">
              {artist.handle}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar portfólio"
            className="brutal-press bg-[#F8F8F6] text-[#111111] p-2 shrink-0 cursor-pointer"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* Conteúdo do modal */}
        <div className="p-5 sm:p-7 space-y-7">
          {/* Cabeçalho com retrato colorido e informações */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-4 border-2 border-[#111111] bg-[#111111] aspect-[3/4] overflow-hidden">
              <ResidentPortrait
                src={artist.portraitUrl}
                alt={`Foto de ${artist.name}`}
                artistName={artist.name}
                discipline={artist.discipline}
              />
            </div>

            <div className="sm:col-span-8 flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="font-tag text-xs font-bold uppercase text-[#009B3A]">
                    {artist.discipline}
                  </span>
                  <span aria-hidden="true" className="text-[#111111]/40">
                    ·
                  </span>
                  <span className="font-tag text-xs font-bold uppercase text-[#111111]">
                    {artist.status}
                  </span>
                </div>

                <p className="text-base text-[#111111] leading-relaxed mb-5">
                  {artist.bio}
                </p>

                <div className="inline-block bg-[#D9FF00] border-2 border-[#111111] px-4 py-2.5">
                  <span className="block font-tag text-[11px] font-bold uppercase text-[#111111]">
                    VALOR MÍNIMO DE SESSÃO
                  </span>
                  <span className="font-mono-noturna text-xl font-bold text-[#111111]">
                    R$ {artist.minPrice}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onBookArtist(artist)}
                  className="brutal-press bg-[#111111] text-[#D9FF00] hover:bg-[#009B3A] hover:text-white font-tag text-xs sm:text-sm font-bold uppercase px-6 py-3.5 inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>ORÇAR COM {artist.name}</span>
                  <ArrowDownRight size={17} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Grade 3x2 de Trabalhos */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b-2 border-[#111111]">
              <h4 className="font-display text-lg font-extrabold uppercase">
                TRABALHOS SELECIONADOS (3×2)
              </h4>
              <span className="font-mono-noturna text-xs text-[#111111]/75">
                {selectedPiece
                  ? `${selectedPiece.title} · ${selectedPiece.placement} · ${selectedPiece.sizeCm}`
                  : 'Clique em uma arte para ver detalhes'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {artist.portfolioPieces.map((piece) => {
                const isSelected = selectedPiece?.id === piece.id;
                return (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() => setSelectedPiece(piece)}
                    className={`text-left border-2 border-[#111111] transition-transform cursor-pointer overflow-hidden ${
                      isSelected
                        ? 'ring-2 ring-[#E63223] -translate-y-0.5'
                        : 'hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="aspect-square border-b-2 border-[#111111]">
                      <PortfolioArtworkSvg
                        motif={piece.motif}
                        variant={piece.variant}
                        title={piece.title}
                      />
                    </div>
                    <div className="p-2.5 bg-[#F8F8F6]">
                      <p className="font-tag text-xs font-bold uppercase truncate text-[#111111]">
                        {piece.title}
                      </p>
                      <p className="font-mono-noturna text-[11px] text-[#111111]/70">
                        {piece.placement} · {piece.sizeCm}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
