import { useEffect, useState } from 'react';
import { ArtistModal } from './components/ArtistModal';
import { CatalogSection } from './components/CatalogSection';
import { FooterSection } from './components/FooterSection';
import { GuestsSection } from './components/GuestsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  QuoteFormSection,
  QuotePrefillState,
} from './components/QuoteFormSection';
import { ResidentsSection } from './components/ResidentsSection';
import { fetchStudioData } from './services/studioApi';
import {
  FlashItem,
  GuestArtist,
  ResidentArtist,
  StudioDataResponse,
} from './types/studio';

export default function App() {
  const [studioData, setStudioData] = useState<StudioDataResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [activeArtist, setActiveArtist] = useState<ResidentArtist | null>(null);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefillState | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await fetchStudioData();
        if (active) {
          setStudioData(data);
        }
      } catch (err) {
        if (active) {
          setLoadError(
            err instanceof Error
              ? err.message
              : 'Não foi possível carregar os dados do estúdio.'
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const scrollToQuoteForm = () => {
    const target = document.getElementById('orcamento');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookResident = (artist: ResidentArtist) => {
    setActiveArtist(null);
    setQuotePrefill({
      artistId: artist.id,
      flashCode: '',
      nonce: Date.now(),
    });
    setTimeout(scrollToQuoteForm, 80);
  };

  const handleReserveGuest = (guest: GuestArtist) => {
    setQuotePrefill({
      artistId: guest.id,
      flashCode: '',
      idea: `Interesse em horário com ${guest.name} (${guest.dates}). Minha ideia é: `,
      nonce: Date.now(),
    });
    scrollToQuoteForm();
  };

  const handleSelectFlash = (flash: FlashItem) => {
    const matchingResident = studioData?.residents.find(
      (r) => r.name.toUpperCase() === flash.artistName.toUpperCase()
    );

    setQuotePrefill({
      artistId: matchingResident?.id,
      flashCode: flash.code,
      idea: `Quero reservar o ${flash.code} (${flash.title}) por R$ ${flash.price}.`,
      sizeCm: String(flash.sizeCm),
      nonce: Date.now(),
    });
    scrollToQuoteForm();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#E63223] text-white flex items-center justify-center p-6">
        <div className="bg-[#F8F8F6] text-[#111111] brutal-box-lg px-8 py-6 text-center">
          <p className="font-display text-2xl font-extrabold uppercase">
            ESTÚDIO NOTURNA
          </p>
          <p className="font-mono-noturna text-xs mt-2">
            Carregando catálogo e agenda...
          </p>
        </div>
      </div>
    );
  }

  if (loadError || !studioData) {
    return (
      <div className="min-h-screen bg-[#F8F8F6] text-[#111111] flex items-center justify-center p-6">
        <div className="brutal-box-lg bg-white p-8 max-w-md text-center space-y-4">
          <h1 className="font-display text-2xl font-extrabold uppercase text-[#E63223]">
            Erro ao carregar o estúdio
          </h1>
          <p className="text-sm text-[#111111]/80">
            {loadError || 'Dados indisponíveis no momento.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="brutal-press bg-[#D9FF00] font-tag text-xs font-bold uppercase px-5 py-3 cursor-pointer"
          >
            TENTAR NOVAMENTE
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigateQuote={scrollToQuoteForm} />

      <main className="flex-1">
        <HeroSection
          studio={studioData.studio}
          onRequestQuote={scrollToQuoteForm}
        />

        <ResidentsSection
          residents={studioData.residents}
          onSelectArtist={setActiveArtist}
        />

        <GuestsSection
          guests={studioData.guests}
          onReserveGuest={handleReserveGuest}
        />

        <CatalogSection
          events={studioData.events}
          flashes={studioData.flashes}
          onSelectFlash={handleSelectFlash}
          onScrollToQuote={scrollToQuoteForm}
        />

        <QuoteFormSection
          residents={studioData.residents}
          guests={studioData.guests}
          whatsappNumber={studioData.studio.whatsapp}
          prefill={quotePrefill}
        />
      </main>

      <FooterSection
        studio={studioData.studio}
        faqs={studioData.faqs}
      />

      <ArtistModal
        artist={activeArtist}
        onClose={() => setActiveArtist(null)}
        onBookArtist={handleBookResident}
      />
    </div>
  );
}
