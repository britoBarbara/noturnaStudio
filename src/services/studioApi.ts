import { MOCK_STUDIO_DATA } from '../data/mockStudioData';
import {
  QuoteRequestPayload,
  QuoteResponsePayload,
  StudioDataResponse,
} from '../types/studio';

/**
 * Camada de integração desacoplada pronta para Spring Boot REST API.
 * Para conectar ao backend real:
 * 1. Defina VITE_API_BASE_URL (ex: https://api.estudionoturna.com.br)
 * 2. Altere USE_MOCK para false ou use variável de ambiente.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const USE_MOCK = !API_BASE_URL;

export function buildWhatsAppQuoteUrl(
  whatsappNumber: string,
  payload: QuoteRequestPayload
): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  const lines = [
    '*SOLICITAÇÃO DE ORÇAMENTO — ESTÚDIO NOTURNA*',
    `• *Artista:* ${payload.artistLabel}`,
    payload.flashCode ? `• *Flash escolhido:* ${payload.flashCode}` : null,
    `• *Ideia:* ${payload.idea}`,
    `• *Local do corpo:* ${payload.bodyPlacement}`,
    `• *Tamanho aproximado:* ${payload.sizeCm} cm`,
    `• *Cobertura ou reforma:* ${payload.isCoverUpOrRework ? 'Sim' : 'Não'}`,
    `• *Disponibilidade:* ${payload.availability.join(', ')}`,
  ].filter(Boolean);

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Busca os dados consolidados do estúdio.
 * Endpoint Spring Boot alvo: GET /api/v1/studios/noturna
 */
export async function fetchStudioData(): Promise<StudioDataResponse> {
  if (USE_MOCK) {
    // Simula latência mínima de rede para preservar o fluxo assíncrono real
    await new Promise((resolve) => setTimeout(resolve, 120));
    return MOCK_STUDIO_DATA;
  }

  const response = await fetch(`${API_BASE_URL}/api/v1/studios/noturna`, {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Falha ao carregar dados do estúdio (HTTP ${response.status})`);
  }

  return (await response.json()) as StudioDataResponse;
}

/**
 * Envia a triagem de orçamento.
 * Endpoint Spring Boot alvo: POST /api/v1/quotes
 */
export async function submitQuoteRequest(
  payload: QuoteRequestPayload,
  whatsappNumber: string
): Promise<QuoteResponsePayload> {
  const whatsappUrl = buildWhatsAppQuoteUrl(whatsappNumber, payload);

  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 180));
    const protocol = `NT-${Math.floor(1000 + Math.random() * 9000)}`;

    // Log estruturado simulando o corpo JSON enviado ao Spring Boot controller
    console.log('POST /api/v1/quotes', JSON.stringify({ ...payload, protocol }, null, 2));

    return {
      protocol,
      status: 'RECEIVED',
      whatsappUrl,
      payload,
    };
  }

  const response = await fetch(`${API_BASE_URL}/api/v1/quotes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Falha ao enviar orçamento (HTTP ${response.status})`);
  }

  return (await response.json()) as QuoteResponsePayload;
}
