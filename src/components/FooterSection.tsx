import React, { useState } from 'react';
import { ChevronDown, ExternalLink, MapPin } from 'lucide-react';
import { FaqItem, StudioInfo } from '../types/studio';

interface FooterSectionProps {
  studio: StudioInfo;
  faqs: FaqItem[];
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  studio,
  faqs,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <footer
      id="espaco"
      className="paper-texture text-[#111111] pt-16 pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b-[3px] border-[#111111]">
          {/* Coluna Esquerda: Mapa Esquemático & Endereço */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-tag text-xs font-bold uppercase text-[#E63223] mb-2">
                O ESPAÇO · CENTRO HISTÓRICO
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight">
                CHEGUE NA CANDELÁRIA
              </h2>
            </div>

            {/* Mapa Esquemático SVG do Centro do Rio */}
            <div className="brutal-box bg-[#F8F8F6] overflow-hidden">
              <svg
                viewBox="0 0 560 250"
                className="w-full h-auto block bg-[#F8F8F6]"
                role="img"
                aria-label="Mapa esquemático da Rua Candelária, 92 próximo ao VLT e Metrô Uruguaiana"
              >
                {/* Quadras do Centro RJ */}
                <rect width="560" height="250" fill="#F8F8F6" />
                <rect x="40" y="30" width="130" height="72" fill="#E63223" fillOpacity="0.12" stroke="#111111" strokeWidth="2" />
                <rect x="200" y="30" width="150" height="72" fill="#009B3A" fillOpacity="0.12" stroke="#111111" strokeWidth="2" />
                <rect x="380" y="30" width="140" height="72" fill="#111111" fillOpacity="0.06" stroke="#111111" strokeWidth="2" />
                <rect x="40" y="138" width="130" height="82" fill="#111111" fillOpacity="0.06" stroke="#111111" strokeWidth="2" />
                <rect x="200" y="138" width="150" height="82" fill="#D9FF00" fillOpacity="0.45" stroke="#111111" strokeWidth="2" />
                <rect x="380" y="138" width="140" height="82" fill="#111111" fillOpacity="0.06" stroke="#111111" strokeWidth="2" />

                {/* Eixos Viários */}
                <text x="206" y="125" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="11" fill="#111111">
                  AV. PRESIDENTE VARGAS (VLT)
                </text>
                <text
                  x="185"
                  y="210"
                  transform="rotate(-90 185 210)"
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="700"
                  fontSize="10.5"
                  fill="#E63223"
                >
                  RUA DA CANDELÁRIA
                </text>

                {/* Metrô Uruguaiana */}
                <g transform="translate(55, 55)">
                  <rect width="100" height="26" fill="#111111" />
                  <text x="10" y="17" fontFamily="Space Mono, monospace" fontWeight="700" fontSize="10" fill="#F8F8F6">
                    METRÔ URUGUAIANA
                  </text>
                </g>

                {/* VLT Candelária */}
                <g transform="translate(395, 55)">
                  <rect width="110" height="26" fill="#009B3A" stroke="#111111" strokeWidth="2" />
                  <text x="11" y="17" fontFamily="Space Mono, monospace" fontWeight="700" fontSize="10" fill="#FFFFFF">
                    VLT CANDELÁRIA
                  </text>
                </g>

                {/* Pin Estúdio Noturna */}
                <g transform="translate(222, 154)">
                  <rect x="4" y="4" width="118" height="44" fill="#111111" />
                  <rect width="118" height="44" fill="#E63223" stroke="#111111" strokeWidth="2.5" />
                  <text x="10" y="19" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="12" fill="#D9FF00">
                    NOTURNA #92
                  </text>
                  <text x="10" y="34" fontFamily="Space Mono, monospace" fontWeight="700" fontSize="9.5" fill="#FFFFFF">
                    CANDELÁRIA, 92
                  </text>
                </g>
              </svg>

              <div className="p-5 bg-white border-t-2 border-[#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-display font-bold text-base flex items-center gap-2">
                    <MapPin size={16} strokeWidth={2.5} className="text-[#E63223]" aria-hidden="true" />
                    <span>{studio.address}</span>
                  </p>
                  <p className="text-xs text-[#111111]/75">
                    {studio.neighborhoodNote} · {studio.openingHours}
                  </p>
                </div>

                <a
                  href={studio.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-press bg-[#D9FF00] text-[#111111] font-tag text-xs font-bold uppercase px-4 py-2.5 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>ABRIR NO MAPA</span>
                  <ExternalLink size={14} strokeWidth={2.5} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Coluna Direita: FAQ em Accordion */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-tag text-xs font-bold uppercase text-[#009B3A] mb-2">
                DÚVIDAS FREQUENTES
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight">
                ANTES DE RISCAR
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="brutal-box bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#D9FF00]/40 transition-colors cursor-pointer"
                    >
                      <span className="font-display font-bold text-sm sm:text-base text-[#111111]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={19}
                        strokeWidth={2.5}
                        className={`shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#E63223]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${faq.id}`}
                        className="px-5 pb-4 pt-1 border-t-2 border-[#111111]/10 text-sm text-[#111111]/85 leading-relaxed"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Rodapé final */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-lg font-extrabold uppercase">
              ESTÚDIO NOTURNA
            </span>
            <span aria-hidden="true" className="text-[#111111]/40">
              ·
            </span>
            <span className="font-mono-noturna">
              {studio.instagram}
            </span>
            <span aria-hidden="true" className="text-[#111111]/40">
              ·
            </span>
            <span>Centro, Rio de Janeiro</span>
          </div>

          <p className="font-mono-noturna text-[#111111]/70">
            © {new Date().getFullYear()} Estúdio Noturna · Tatuagem Autoral
          </p>
        </div>
      </div>
    </footer>
  );
};
