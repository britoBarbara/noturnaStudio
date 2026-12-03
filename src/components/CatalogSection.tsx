import React from 'react';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { FlashItem, StudioEvent } from '../types/studio';
import { FlashArtworkSvg } from './TattooArtworkSvg';

interface CatalogSectionProps {
  events: StudioEvent[];
  flashes: FlashItem[];
  onSelectFlash: (flash: FlashItem) => void;
  onScrollToQuote: () => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  events,
  flashes,
  onSelectFlash,
  onScrollToQuote,
}) => {
  const featuredEvent = events[0];

  return (
    <section
      id="catalogo"
      className="paper-texture py-16 md:py-24 border-b-[3px] border-[#111111]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Bloco 1: Evento Cultural em Destaque */}
        {featuredEvent && (
          <div className="bg-[#D9FF00] text-[#111111] brutal-box-lg p-6 sm:p-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 bg-[#111111] text-[#D9FF00] px-3 py-1">
                  <Sparkles size={14} strokeWidth={2.5} aria-hidden="true" />
                  <span className="font-tag text-xs font-bold uppercase">
                    EVENTO CULTURAL &amp; FLASH DAY
                  </span>
                </div>

                <h2
                  className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight leading-tight text-[#111111]"
                  style={{ textWrap: 'balance' }}
                >
                  {featuredEvent.title}
                </h2>

                <p className="text-sm sm:text-base text-[#111111]/90 leading-relaxed max-w-2xl">
                  {featuredEvent.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {featuredEvent.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="bg-[#F8F8F6] border-2 border-[#111111] px-3 py-2.5 text-xs font-bold text-[#111111]"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 bg-[#F8F8F6] border-2 border-[#111111] p-5 space-y-4">
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center gap-2.5">
                    <Calendar
                      size={16}
                      strokeWidth={2.5}
                      className="text-[#E63223] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-mono-noturna font-bold">
                      {featuredEvent.dateLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock
                      size={16}
                      strokeWidth={2.5}
                      className="text-[#009B3A] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-mono-noturna font-bold">
                      {featuredEvent.timeRange}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin
                      size={16}
                      strokeWidth={2.5}
                      className="text-[#111111] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-medium">{featuredEvent.location}</span>
                  </div>
                </div>

                <div className="pt-3 border-t-2 border-[#111111]">
                  <p className="font-tag text-xs font-bold uppercase text-[#009B3A] mb-3">
                    {featuredEvent.entryLabel}
                  </p>
                  <button
                    type="button"
                    onClick={onScrollToQuote}
                    className="brutal-press w-full bg-[#E63223] text-white font-tag text-xs font-bold uppercase px-4 py-3 cursor-pointer"
                  >
                    TIRAR DÚVIDAS DO EVENTO
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bloco 2: Catálogo de Flashes */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <p className="font-tag text-xs font-bold uppercase text-[#E63223] mb-2">
                DESENHOS ÚNICOS COM PREÇO FIXO
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#111111]"
                style={{ textWrap: 'balance' }}
              >
                CATÁLOGO DE FLASHES
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#111111]/80 max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {flashes.map((flash) => (
              <article
                key={flash.id}
                className="bg-[#F8F8F6] brutal-box flex flex-col overflow-hidden"
              >
                {/* Cabeçalho técnico do Flash */}
                <div className="px-4 py-2.5 bg-[#111111] text-white flex items-center justify-between gap-2">
                  <span className="font-mono-noturna text-xs font-bold text-[#D9FF00]">
                    {flash.code}
                  </span>
                  <span
                    className={`font-tag text-[11px] font-bold uppercase px-2 py-0.5 border border-[#111111] ${
                      flash.available
                        ? 'bg-[#009B3A] text-white'
                        : 'bg-[#F8F8F6] text-[#111111]'
                    }`}
                  >
                    {flash.available ? 'DISPONÍVEL' : 'RESERVADO'}
                  </span>
                </div>

                {/* Ilustração Vetorial do Flash */}
                <div className="aspect-[4/3] border-b-2 border-[#111111] relative">
                  <FlashArtworkSvg motif={flash.motif} title={flash.title} />
                  {!flash.available && (
                    <div className="absolute inset-0 bg-[#111111]/45 flex items-center justify-center">
                      <span className="bg-[#F8F8F6] text-[#111111] border-2 border-[#111111] font-display font-extrabold uppercase text-sm px-4 py-1.5 -rotate-6">
                        JÁ GARANTIDO
                      </span>
                    </div>
                  )}
                </div>

                {/* Detalhes + Preço Fixo + CTA */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-extrabold uppercase text-[#111111] mb-1">
                      {flash.title}
                    </h3>
                    <p className="font-tag text-xs font-bold uppercase text-[#111111]/70">
                      POR {flash.artistName} ·{' '}
                      <span className="font-mono-noturna">{flash.sizeCm} CM</span>
                    </p>
                  </div>

                  <div className="pt-3 border-t-2 border-[#111111]/15 flex items-center justify-between gap-3">
                    <div>
                      <span className="block font-tag text-[10px] font-bold uppercase text-[#111111]/60">
                        VALOR FIXO
                      </span>
                      <span className="font-mono-noturna text-lg font-bold text-[#111111]">
                        R$ {flash.price}
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={!flash.available}
                      onClick={() => onSelectFlash(flash)}
                      className={`brutal-press font-tag text-xs font-bold uppercase px-4 py-2.5 whitespace-nowrap shrink-0 ${
                        flash.available
                          ? 'bg-[#D9FF00] text-[#111111] hover:bg-[#E63223] hover:text-white cursor-pointer'
                          : 'bg-[#F8F8F6] text-[#111111]/45 cursor-not-allowed shadow-none'
                      }`}
                    >
                      {flash.available ? 'QUERO ESSE FLASH' : 'INDISPONÍVEL'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
