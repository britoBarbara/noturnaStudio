import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ResidentArtist } from '../types/studio';
import { ResidentPortrait } from './ResidentPortrait';

interface ResidentsSectionProps {
  residents: ResidentArtist[];
  onSelectArtist: (artist: ResidentArtist) => void;
}

const STYLE_FILTERS = [
  'TODOS',
  'TATUAGEM',
  'BODY PIERCER',
  'CABELOS',
  'CERÂMICA',
] as const;

type StyleFilter = (typeof STYLE_FILTERS)[number];

export const ResidentsSection: React.FC<ResidentsSectionProps> = ({
  residents,
  onSelectArtist,
}) => {
  const [activeFilter, setActiveFilter] = useState<StyleFilter>('TODOS');

  const filteredResidents = useMemo(() => {
    if (activeFilter === 'TODOS') return residents;
    return residents.filter((artist) => {
      const disciplineUpper = artist.discipline.toUpperCase();
      const stylesMatch = artist.styles.some((style) =>
        style.toUpperCase().includes(activeFilter)
      );
      if (activeFilter === 'TATUAGEM') {
        return disciplineUpper.includes('TATUAG') || stylesMatch;
      }
      return disciplineUpper.includes(activeFilter) || stylesMatch;
    });
  }, [residents, activeFilter]);

  return (
    <section
      id="residentes"
      className="paper-texture py-16 md:py-24 border-b-[3px] border-[#111111]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da seção */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-tag text-xs font-bold uppercase text-[#E63223] mb-2">
              COLETIVO · {residents.length} RESIDENTES
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[#111111]"
              style={{ textWrap: 'balance' }}
            >
              DIRETÓRIO DE RESIDENTES
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#111111]/80 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Barra de filtros dinâmicos por especialidade */}
        <div
          role="group"
          aria-label="Filtrar residentes por especialidade"
          className="flex flex-wrap items-center gap-2.5 mb-10"
        >
          {STYLE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`brutal-press font-tag text-xs font-bold uppercase px-4 py-2.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#111111] text-[#D9FF00]'
                    : 'bg-[#F8F8F6] text-[#111111] hover:bg-[#D9FF00]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Grid de Residentes */}
        {filteredResidents.length === 0 ? (
          <div className="brutal-box bg-[#F8F8F6] p-8 text-center">
            <p className="font-display text-xl font-bold uppercase mb-2">
              Lorem ipsum dolor sit amet
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('TODOS')}
              className="brutal-press bg-[#D9FF00] font-tag text-xs font-bold uppercase px-4 py-2 mt-2 cursor-pointer"
            >
              MOSTRAR TODOS
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredResidents.map((artist) => {
              const isOpen = artist.status === 'Agenda Aberta';
              return (
                <article
                  key={artist.id}
                  className="group bg-[#F8F8F6] brutal-box flex flex-col overflow-hidden"
                >
                  {/* Moldura vermelha com foto duotone */}
                  <div className="bg-[#E63223] p-3 border-b-2 border-[#111111]">
                    <div className="relative aspect-[3/4] border-2 border-[#111111] duotone-noturna bg-[#111111]">
                      <ResidentPortrait
                        src={artist.portraitUrl}
                        alt={`${artist.name} — ${artist.discipline}`}
                        artistName={artist.name}
                        discipline={artist.discipline}
                      />

                      {/* Selo de status da agenda sobre a moldura */}
                      <div
                        className={`absolute top-3 left-3 z-10 px-2.5 py-1 border-2 border-[#111111] font-tag text-[11px] font-bold uppercase ${
                          isOpen
                            ? 'bg-[#D9FF00] text-[#111111]'
                            : 'bg-[#F8F8F6] text-[#111111]'
                        }`}
                      >
                        {artist.status}
                      </div>
                    </div>
                  </div>

                  {/* Corpo do Card */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-baseline justify-between gap-3 mb-1.5">
                        <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#111111]">
                          {artist.name}
                        </h3>
                        <span className="font-mono-noturna text-xs font-bold text-[#111111]/75">
                          {artist.handle}
                        </span>
                      </div>

                      {/* Especialidade sem pills */}
                      <p className="font-tag text-xs font-bold uppercase text-[#009B3A] mb-3">
                        {artist.discipline}
                      </p>

                      <p className="text-sm text-[#111111]/85 leading-relaxed line-clamp-3">
                        {artist.bio}
                      </p>
                    </div>

                    <div className="pt-3 border-t-2 border-[#111111]/15 flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-[11px] font-tag uppercase text-[#111111]/65">
                          MÍNIMO
                        </span>
                        <span className="font-mono-noturna text-sm font-bold text-[#111111]">
                          R$ {artist.minPrice}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectArtist(artist)}
                        className="brutal-press bg-[#111111] text-[#F8F8F6] hover:bg-[#E63223] font-tag text-xs font-bold uppercase px-4 py-2.5 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>VER PORTFÓLIO</span>
                        <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
