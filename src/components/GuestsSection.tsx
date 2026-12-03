import React from 'react';
import { Calendar, MapPin, ArrowDownRight } from 'lucide-react';
import { GuestArtist } from '../types/studio';

interface GuestsSectionProps {
  guests: GuestArtist[];
  onReserveGuest: (guest: GuestArtist) => void;
}

export const GuestsSection: React.FC<GuestsSectionProps> = ({
  guests,
  onReserveGuest,
}) => {
  return (
    <section
      id="convida"
      className="bg-[#009B3A] text-white py-16 md:py-24 border-b-[3px] border-[#111111]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-tag text-xs font-bold uppercase text-[#D9FF00] mb-2">
              TEMPORADA DE INTERCÂMBIO · LAMBE-LAMBE
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              NOTURNA CONVIDA
            </h2>
          </div>

          <p className="text-sm sm:text-base text-white/95 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Lista estilo cartaz de lambe-lambe */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {guests.map((guest, index) => (
            <article
              key={guest.id}
              className="bg-[#F8F8F6] text-[#111111] brutal-box-lg p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div>
                {/* Faixa superior do cartaz */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b-2 border-[#111111]">
                  <span className="font-mono-noturna text-xs font-bold uppercase bg-[#111111] text-[#D9FF00] px-2.5 py-1">
                    CARTAZ 0{index + 1}
                  </span>
                  <span className="font-mono-noturna text-xs font-bold text-[#E63223]">
                    {guest.spotsRemaining} VAGAS RESTANTES
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#111111] mb-2">
                  {guest.name}
                </h3>

                <p className="font-tag text-xs font-bold uppercase text-[#009B3A] mb-4">
                  {guest.styles.join(' / ')}
                </p>

                <p className="text-sm sm:text-base text-[#111111]/85 leading-relaxed mb-5">
                  {guest.highlightNote}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t-2 border-[#111111]/15 text-xs sm:text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar
                      size={16}
                      strokeWidth={2.5}
                      className="text-[#E63223] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-mono-noturna font-bold">
                      {guest.dates}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin
                      size={16}
                      strokeWidth={2.5}
                      className="text-[#009B3A] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-medium">Origem: {guest.originCity}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onReserveGuest(guest)}
                  className="brutal-press w-full sm:w-auto bg-[#D9FF00] text-[#111111] font-tag text-xs font-bold uppercase px-6 py-3.5 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>RESERVAR HORÁRIO</span>
                  <ArrowDownRight size={16} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
