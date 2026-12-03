import React from 'react';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { StudioInfo } from '../types/studio';
import { NoturnaMascot, NoturnaStampSeal } from './NoturnaMascot';

interface HeroSectionProps {
  studio: StudioInfo;
  onRequestQuote: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  studio,
  onRequestQuote,
}) => {
  return (
    <section
      id="topo"
      className="relative bg-[#E63223] text-white border-b-[3px] border-[#111111] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Coluna Esquerda: Tipografia Pôster + CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 bg-[#111111] text-[#D9FF00] px-3 py-1.5 border-2 border-[#111111] mb-6">
              <MapPin size={15} strokeWidth={2.5} aria-hidden="true" />
              <span className="font-tag text-xs font-bold uppercase">
                {studio.address}
              </span>
            </div>

            <h1
              className="font-display font-extrabold uppercase leading-[0.94] tracking-tight text-white mb-6"
              style={{
                fontSize: 'clamp(2.5rem, 5.4vw, 4.65rem)',
                textWrap: 'balance',
              }}
            >
              ESTÚDIO{' '}
              <span className="text-[#D9FF00] underline decoration-[#111111] decoration-4 underline-offset-4">
                NOTURNA
              </span>
            </h1>

            <p
              className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-[#F8F8F6] max-w-xl leading-snug mb-4"
              style={{ textWrap: 'balance' }}
            >
              “{studio.tagline}”
            </p>

            <p className="text-sm sm:text-base text-white/95 max-w-lg leading-relaxed mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>

            {/* Dois CTAs explícitos */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="brutal-press bg-[#D9FF00] text-[#111111] font-tag text-xs sm:text-sm font-bold uppercase px-6 py-3.5 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>SOLICITAR ORÇAMENTO</span>
                <ArrowDownRight size={17} strokeWidth={2.5} aria-hidden="true" />
              </button>

              <a
                href="#residentes"
                className="brutal-press bg-[#F8F8F6] text-[#111111] font-tag text-xs sm:text-sm font-bold uppercase px-6 py-3.5 whitespace-nowrap shrink-0"
              >
                VER RESIDENTES
              </a>
            </div>
          </div>

          {/* Coluna Direita: Cartaz com Mascote SVG & Selo Candelária */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative bg-[#F8F8F6] text-[#111111] brutal-box-lg p-6 sm:p-8 w-full max-w-md flex flex-col items-center">
              <div className="w-full flex items-center justify-between border-b-2 border-[#111111] pb-3 mb-4">
                <span className="font-tag text-xs font-bold uppercase">
                  LOREM IPSUM
                </span>
                <span className="font-mono-noturna text-xs font-bold">
                  CENTRO · RJ
                </span>
              </div>

              <div className="relative py-2 flex items-center justify-center">
                <NoturnaMascot size="hero" />
                <div className="hidden sm:block absolute -bottom-3 -right-4 rotate-12">
                  <NoturnaStampSeal className="w-24 h-24" />
                </div>
              </div>

              <div className="w-full mt-5 pt-4 border-t-2 border-[#111111] flex items-center justify-between gap-4 text-xs">
                <span className="font-tag font-bold uppercase text-[#009B3A]">
                  17 ARTISTAS RESIDENTES
                </span>
                <span className="font-mono-noturna font-bold text-[#111111]">
                  {studio.openingHours.split('·')[1]?.trim() || '11h às 20h'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Faixa tipográfica estilo cartaz lambe-lambe */}
      <div
        className="bg-[#111111] text-[#D9FF00] border-t-[3px] border-[#111111] py-2.5 overflow-hidden"
        aria-hidden="true"
      >
        <div className="animate-marquee font-tag text-xs font-bold uppercase tracking-widest">
          <span className="px-6">
            RUA CANDELÁRIA, 92 · CENTRO, RJ · TATUAGEM · BODY PIERCER · CABELOS - CORTE E COR · CERÂMICA · LOREM IPSUM ·
          </span>
          <span className="px-6">
            RUA CANDELÁRIA, 92 · CENTRO, RJ · TATUAGEM · BODY PIERCER · CABELOS - CORTE E COR · CERÂMICA · LOREM IPSUM ·
          </span>
        </div>
      </div>
    </section>
  );
};
