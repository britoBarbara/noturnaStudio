import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import { submitQuoteRequest } from '../services/studioApi';
import {
  GuestArtist,
  QuoteRequestPayload,
  QuoteResponsePayload,
  ResidentArtist,
} from '../types/studio';

export interface QuotePrefillState {
  artistId?: string;
  flashCode?: string;
  idea?: string;
  sizeCm?: string;
  nonce: number;
}

interface QuoteFormSectionProps {
  residents: ResidentArtist[];
  guests: GuestArtist[];
  whatsappNumber: string;
  prefill: QuotePrefillState | null;
}

const AVAILABILITY_OPTIONS = [
  'Terça a Sexta (Tarde)',
  'Terça a Sexta (Noite)',
  'Sábado (Dia todo)',
  'Horário flexível',
];

const UNDECIDED_ARTIST_ID = 'indefinido';

export const QuoteFormSection: React.FC<QuoteFormSectionProps> = ({
  residents,
  guests,
  whatsappNumber,
  prefill,
}) => {
  const [artistId, setArtistId] = useState<string>(UNDECIDED_ARTIST_ID);
  const [idea, setIdea] = useState<string>('');
  const [bodyPlacement, setBodyPlacement] = useState<string>('');
  const [sizeCm, setSizeCm] = useState<string>('');
  const [isCoverUpOrRework, setIsCoverUpOrRework] = useState<boolean>(false);
  const [availability, setAvailability] = useState<string[]>([
    'Terça a Sexta (Tarde)',
  ]);
  const [flashCode, setFlashCode] = useState<string>('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [quoteResult, setQuoteResult] = useState<QuoteResponsePayload | null>(
    null
  );

  // Sincroniza pré-preenchimento quando usuário vem de um Resident, Guest ou Flash
  useEffect(() => {
    if (!prefill) return;
    if (prefill.artistId) setArtistId(prefill.artistId);
    if (prefill.flashCode !== undefined) setFlashCode(prefill.flashCode);
    if (prefill.idea !== undefined) setIdea(prefill.idea);
    if (prefill.sizeCm !== undefined) setSizeCm(prefill.sizeCm);
    setErrors({});
    setQuoteResult(null);
  }, [prefill]);

  const selectedResident = useMemo(
    () => residents.find((r) => r.id === artistId) || null,
    [residents, artistId]
  );

  const selectedGuest = useMemo(
    () => guests.find((g) => g.id === artistId) || null,
    [guests, artistId]
  );

  const resolvedArtistLabel = useMemo(() => {
    if (artistId === UNDECIDED_ARTIST_ID) {
      return 'Não sei, me indiquem pelo estilo';
    }
    if (selectedResident) {
      return `${selectedResident.name} (${selectedResident.handle})`;
    }
    if (selectedGuest) {
      return `${selectedGuest.name} — Guest ${selectedGuest.dates}`;
    }
    return 'Não sei, me indiquem pelo estilo';
  }, [artistId, selectedResident, selectedGuest]);

  const toggleAvailability = (slot: string) => {
    setAvailability((prev) =>
      prev.includes(slot) ? prev.filter((item) => item !== slot) : [...prev, slot]
    );
  };

  const clearFlashTag = () => {
    setFlashCode('');
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!idea.trim() || idea.trim().length < 6) {
      nextErrors.idea =
        'Descreva brevemente sua ideia ou referência (mínimo de 6 caracteres).';
    }
    if (!bodyPlacement.trim()) {
      nextErrors.bodyPlacement = 'Informe o local do corpo (ex: antebraço, panturrilha).';
    }
    const numericSize = Number(sizeCm);
    if (!sizeCm.trim() || Number.isNaN(numericSize) || numericSize <= 0) {
      nextErrors.sizeCm = 'Informe um tamanho aproximado válido em centímetros.';
    }
    if (availability.length === 0) {
      nextErrors.availability = 'Selecione pelo menos uma faixa de disponibilidade.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const payload: QuoteRequestPayload = {
        artistId,
        artistLabel: resolvedArtistLabel,
        idea: idea.trim(),
        bodyPlacement: bodyPlacement.trim(),
        sizeCm: sizeCm.trim(),
        isCoverUpOrRework,
        availability,
        flashCode: flashCode || undefined,
        submittedAt: new Date().toISOString(),
      };

      const result = await submitQuoteRequest(payload, whatsappNumber);
      setQuoteResult(result);

      // Dispara link WhatsApp via âncora temporária segura (sem window.open/alert)
      const anchor = document.createElement('a');
      anchor.href = result.whatsappUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.click();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Erro ao processar sua solicitação. Tente novamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setArtistId(UNDECIDED_ARTIST_ID);
    setIdea('');
    setBodyPlacement('');
    setSizeCm('');
    setIsCoverUpOrRework(false);
    setAvailability(['Terça a Sexta (Tarde)']);
    setFlashCode('');
    setErrors({});
    setQuoteResult(null);
  };

  const minimumPriceText = selectedResident
    ? `R$ ${selectedResident.minPrice} (${selectedResident.name})`
    : 'R$ 350 (sessão mínima do coletivo)';

  return (
    <section
      id="orcamento"
      className="bg-[#111111] py-16 md:py-24 border-b-[3px] border-[#111111]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="font-tag text-xs font-bold uppercase text-[#D9FF00] mb-2">
            ATENDIMENTO DIRETO · WHATSAPP DO ESTÚDIO
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white mb-3"
            style={{ textWrap: 'balance' }}
          >
            TRIAGEM INTELIGENTE DE ORÇAMENTO
          </h2>
          <p className="text-sm sm:text-base text-[#F8F8F6]/80 max-w-xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Card interno em #F8F8F6 */}
        <div className="bg-[#F8F8F6] text-[#111111] border-[3px] border-[#D9FF00] shadow-[6px_6px_0px_#E63223] p-6 sm:p-9">
          {flashCode && (
            <div className="mb-6 bg-[#D9FF00] border-2 border-[#111111] px-4 py-3 flex items-center justify-between gap-3">
              <div className="text-xs sm:text-sm font-bold">
                <span className="font-tag uppercase">Flash selecionado: </span>
                <span className="font-mono-noturna">{flashCode}</span>
              </div>
              <button
                type="button"
                onClick={clearFlashTag}
                className="font-tag text-xs font-bold uppercase underline hover:text-[#E63223] cursor-pointer"
              >
                Remover
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* 1. Seleção de Artista */}
            <div>
              <label
                htmlFor="quote-artist"
                className="block font-tag text-xs font-bold uppercase mb-2"
              >
                1. Escolha o Artista
              </label>
              <select
                id="quote-artist"
                value={artistId}
                onChange={(e) => setArtistId(e.target.value)}
                className="w-full bg-white border-2 border-[#111111] px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#E63223]"
              >
                <option value={UNDECIDED_ARTIST_ID}>
                  Não sei, me indiquem pelo estilo
                </option>
                <optgroup label="Residentes Noturna">
                  {residents.map((artist) => (
                    <option key={artist.id} value={artist.id}>
                      {artist.name} ({artist.handle}) — {artist.discipline} ·
                      Mín. R$ {artist.minPrice}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Noturna Convida (Guests)">
                  {guests.map((guest) => (
                    <option key={guest.id} value={guest.id}>
                      {guest.name} — {guest.dates} ({guest.styles.join(' / ')})
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* 2. Ideia da Tattoo */}
            <div>
              <label
                htmlFor="quote-idea"
                className="block font-tag text-xs font-bold uppercase mb-2"
              >
                2. Ideia
              </label>
              <textarea
                id="quote-idea"
                rows={4}
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
                className="w-full bg-white border-2 border-[#111111] px-4 py-3 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#E63223]"
              />
              {errors.idea && (
                <p role="alert" className="mt-1.5 text-xs font-bold text-[#E63223]">
                  {errors.idea}
                </p>
              )}
            </div>

            {/* 3 e 4. Local do corpo + Tamanho em cm */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="quote-placement"
                  className="block font-tag text-xs font-bold uppercase mb-2"
                >
                  3. Local do corpo
                </label>
                <input
                  id="quote-placement"
                  type="text"
                  value={bodyPlacement}
                  onChange={(e) => setBodyPlacement(e.target.value)}
                  placeholder="Lorem ipsum dolor sit amet"
                  className="w-full bg-white border-2 border-[#111111] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63223]"
                />
                {errors.bodyPlacement && (
                  <p role="alert" className="mt-1.5 text-xs font-bold text-[#E63223]">
                    {errors.bodyPlacement}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-size"
                  className="block font-tag text-xs font-bold uppercase mb-2"
                >
                  4. Tamanho aproximado (cm)
                </label>
                <div className="relative flex items-center">
                  <input
                    id="quote-size"
                    type="number"
                    min={2}
                    max={120}
                    value={sizeCm}
                    onChange={(e) => setSizeCm(e.target.value)}
                    placeholder="14"
                    className="w-full bg-white border-2 border-[#111111] px-4 py-3 pr-14 text-sm font-mono-noturna focus:outline-none focus:ring-2 focus:ring-[#E63223]"
                  />
                  <span className="absolute right-4 font-mono-noturna text-xs font-bold text-[#111111]/60">
                    CM
                  </span>
                </div>
                {errors.sizeCm && (
                  <p role="alert" className="mt-1.5 text-xs font-bold text-[#E63223]">
                    {errors.sizeCm}
                  </p>
                )}
              </div>
            </div>

            {/* 5. Checkbox Cobertura / Reforma */}
            <div className="bg-white border-2 border-[#111111] p-4">
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isCoverUpOrRework}
                  onChange={(e) => setIsCoverUpOrRework(e.target.checked)}
                  className="mt-0.5 w-5 h-5 accent-[#E63223] border-2 border-[#111111] cursor-pointer"
                />
                <div>
                  <span className="block font-tag text-xs font-bold uppercase text-[#111111]">
                    É cobertura ou reforma?
                  </span>
                  <span className="block text-xs text-[#111111]/75 mt-0.5">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </span>
                </div>
              </label>
            </div>

            {/* 6. Disponibilidade de dias */}
            <div>
              <span className="block font-tag text-xs font-bold uppercase mb-2.5">
                5. Disponibilidade de dias e horários
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {AVAILABILITY_OPTIONS.map((slot) => {
                  const checked = availability.includes(slot);
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => toggleAvailability(slot)}
                      aria-pressed={checked}
                      className={`border-2 border-[#111111] px-3.5 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        checked
                          ? 'bg-[#009B3A] text-white'
                          : 'bg-white text-[#111111] hover:bg-[#D9FF00]'
                      }`}
                    >
                      <span>{slot}</span>
                      <span className="font-mono-noturna text-[11px]">
                        {checked ? '[X]' : '[ ]'}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.availability && (
                <p role="alert" className="mt-1.5 text-xs font-bold text-[#E63223]">
                  {errors.availability}
                </p>
              )}
            </div>

            {/* Aviso claro de valor mínimo */}
            <div className="bg-[#111111] text-[#F8F8F6] px-4 py-3.5 flex items-start gap-3">
              <AlertTriangle
                size={18}
                strokeWidth={2.5}
                className="text-[#D9FF00] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm leading-relaxed">
                <strong className="font-tag uppercase text-[#D9FF00]">
                  Aviso de valor mínimo:{' '}
                </strong>
                Lorem ipsum dolor sit amet — <span className="font-mono-noturna font-bold">{minimumPriceText}</span>{' '}
                consectetur adipiscing elit.
              </p>
            </div>

            {submitError && (
              <div
                role="alert"
                className="bg-[#E63223] text-white border-2 border-[#111111] p-3 text-xs font-bold"
              >
                {submitError}
              </div>
            )}

            {/* Submit CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="brutal-press flex-1 bg-[#E63223] text-white hover:bg-[#009B3A] font-tag text-xs sm:text-sm font-bold uppercase px-6 py-4 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare size={17} strokeWidth={2.5} aria-hidden="true" />
                <span>
                  {isSubmitting
                    ? 'PREPARANDO TRIAGEM...'
                    : 'GERAR RESUMO & ENVIAR NO WHATSAPP'}
                </span>
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="brutal-press bg-white text-[#111111] font-tag text-xs font-bold uppercase px-4 py-4 inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={15} strokeWidth={2.5} aria-hidden="true" />
                <span>LIMPAR</span>
              </button>
            </div>
          </form>

          {/* Confirmação pós-envio + Link direto WhatsApp */}
          {quoteResult && (
            <div
              role="status"
              className="mt-7 bg-[#D9FF00] border-2 border-[#111111] p-5 space-y-4"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  size={22}
                  strokeWidth={2.5}
                  className="text-[#009B3A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-lg font-extrabold uppercase text-[#111111]">
                    TRIAGEM REGISTRADA · PROTOCOLO {quoteResult.protocol}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#111111]/90 mt-1">
                    O JSON da sua solicitação foi validado e preparado para nossa
                    equipe. Se o WhatsApp não abriu automaticamente, clique no
                    botão abaixo:
                  </p>
                </div>
              </div>

              <a
                href={quoteResult.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-press bg-[#009B3A] text-white font-tag text-xs font-bold uppercase px-5 py-3 inline-flex items-center gap-2"
              >
                <span>ABRIR CONVERSA NO WHATSAPP</span>
                <ExternalLink size={15} strokeWidth={2.5} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
