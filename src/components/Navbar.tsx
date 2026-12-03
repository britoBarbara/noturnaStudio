import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigateQuote: () => void;
}

const NAV_LINKS = [
  { href: '#residentes', label: 'RESIDENTES' },
  { href: '#convida', label: 'CONVIDA' },
  { href: '#catalogo', label: 'CATÁLOGO' },
  { href: '#espaco', label: 'O ESPAÇO' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigateQuote }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F8F6] border-b-[3px] border-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zona 1: Wordmark tipográfico único */}
        <a
          href="#topo"
          className="font-display text-2xl sm:text-3xl font-extrabold tracking-tighter uppercase text-[#111111] whitespace-nowrap shrink-0 hover:text-[#E63223] transition-colors"
        >
          NOTURNA
        </a>

        {/* Zona 2: Links de navegação em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-tag text-xs font-bold uppercase text-[#111111] whitespace-nowrap shrink-0 pb-0.5 border-b-2 border-transparent hover:border-[#E63223] hover:text-[#E63223] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação primária única + gatilho mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateQuote}
            className="brutal-press bg-[#D9FF00] text-[#111111] font-tag text-xs font-bold uppercase px-4 py-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            ORÇAR AGORA
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden brutal-press bg-[#F8F8F6] text-[#111111] p-2 cursor-pointer"
          >
            {mobileOpen ? <X size={20} strokeWidth={2.5} /> : <Menu size={20} strokeWidth={2.5} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <nav
          aria-label="Menu mobile"
          className="md:hidden bg-[#F8F8F6] border-t-2 border-[#111111] px-4 py-4 flex flex-col gap-3"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="font-tag text-sm font-bold uppercase text-[#111111] py-2 border-b border-[#111111]/20 hover:text-[#E63223]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
