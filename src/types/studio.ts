export type AgendaStatus = 'Agenda Aberta' | 'Lista de Espera';

export interface PortfolioPiece {
  id: string;
  title: string;
  sizeCm: string;
  placement: string;
  motif:
    | 'cybertribal'
    | 'neotrad'
    | 'abstract'
    | 'ornamental'
    | 'oldschool'
    | 'surreal'
    | 'piercing'
    | 'hair'
    | 'ceramics';
  variant: number;
}

export interface ResidentArtist {
  id: string;
  name: string;
  discipline: string;
  handle: string;
  styles: string[];
  status: AgendaStatus;
  bio: string;
  minPrice: number;
  portraitUrl: string;
  portfolioUrls: string[];
  portfolioPieces: PortfolioPiece[];
}

export interface GuestArtist {
  id: string;
  name: string;
  handle: string;
  originCity: string;
  dates: string;
  styles: string[];
  highlightNote: string;
  spotsRemaining: number;
}

export interface FlashItem {
  id: string;
  code: string;
  title: string;
  artistName: string;
  sizeCm: number;
  price: number;
  available: boolean;
  motif: 'bat' | 'dagger' | 'sun' | 'spider' | 'heart' | 'eye';
}

export interface StudioEvent {
  id: string;
  title: string;
  dateLabel: string;
  timeRange: string;
  location: string;
  description: string;
  entryLabel: string;
  highlights: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StudioInfo {
  name: string;
  tagline: string;
  address: string;
  neighborhoodNote: string;
  openingHours: string;
  whatsapp: string;
  instagram: string;
  mapsUrl: string;
}

export interface StudioDataResponse {
  studio: StudioInfo;
  residents: ResidentArtist[];
  guests: GuestArtist[];
  flashes: FlashItem[];
  events: StudioEvent[];
  faqs: FaqItem[];
}

export interface QuoteRequestPayload {
  artistId: string;
  artistLabel: string;
  idea: string;
  bodyPlacement: string;
  sizeCm: string;
  isCoverUpOrRework: boolean;
  availability: string[];
  flashCode?: string;
  submittedAt: string;
}

export interface QuoteResponsePayload {
  protocol: string;
  status: 'RECEIVED';
  whatsappUrl: string;
  payload: QuoteRequestPayload;
}
