import React from 'react';
import { FlashItem, PortfolioPiece } from '../types/studio';

interface PortfolioArtworkProps {
  motif: PortfolioPiece['motif'];
  variant: number;
  title: string;
}

/**
 * Ilustrações autorais em SVG vetorial para a grade 3x2 do portfólio dos residentes.
 * Mantém a estética de risografia / flash sheet carioca sem depender de URLs externas.
 */
export const PortfolioArtworkSvg: React.FC<PortfolioArtworkProps> = ({
  motif,
  variant,
  title,
}) => {
  const accentColors = ['#E63223', '#009B3A', '#D9FF00'];
  const accent = accentColors[variant % accentColors.length];
  const rotateDeg = (variant % 3) * 8 - 8;

  return (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full bg-[#F8F8F6]"
      role="img"
      aria-label={title}
    >
      {/* Fundo sutil quadriculado de estêncil */}
      <defs>
        <pattern
          id={`grid-${motif}-${variant}`}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="#111111"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="200" height="200" fill={`url(#grid-${motif}-${variant})`} />

      <g transform={`translate(100,100) rotate(${rotateDeg}) translate(-100,-100)`}>
        {motif === 'cybertribal' && (
          <g stroke="#111111" strokeWidth="3.5" strokeLinejoin="round">
            <path
              d="M100 22C112 58 142 74 176 72C136 96 128 118 152 162C120 132 108 134 100 178C92 134 80 132 48 162C72 118 64 96 24 72C58 74 88 58 100 22Z"
              fill="#111111"
            />
            <path
              d="M100 44C108 74 128 84 150 86C124 102 120 116 132 142C112 122 104 124 100 154C96 124 88 122 68 142C80 116 76 102 50 86C72 84 92 74 100 44Z"
              fill={accent}
            />
            <circle cx="100" cy="96" r="10" fill="#F8F8F6" />
          </g>
        )}

        {motif === 'neotrad' && (
          <g stroke="#111111" strokeWidth="3.5" strokeLinejoin="round">
            {/* Adaga + Rosa / Pantera estilizada */}
            <path d="M100 22L116 112L100 174L84 112Z" fill="#F8F8F6" />
            <path d="M100 22L116 112L100 174Z" fill="#111111" />
            <rect x="74" y="106" width="52" height="12" rx="3" fill={accent} />
            <circle cx="100" cy="78" r="24" fill={accent} />
            <path
              d="M88 78C92 66 108 66 112 78C106 88 94 88 88 78Z"
              fill="#F8F8F6"
            />
            <circle cx="100" cy="78" r="5" fill="#111111" />
          </g>
        )}

        {motif === 'abstract' && (
          <g fill="none" stroke="#111111" strokeLinecap="round">
            <path
              d={`M34 ${60 + variant * 4} C76 26, 128 164, 166 78`}
              strokeWidth="4"
            />
            <path
              d={`M40 132 C84 44, 134 54, 158 ${144 - variant * 5}`}
              strokeWidth="2.5"
            />
            <path
              d="M66 36 C112 96, 86 146, 138 166"
              stroke={accent}
              strokeWidth="6"
            />
            <circle cx={68 + variant * 10} cy="72" r="8" fill="#111111" />
            <circle cx="136" cy="118" r="14" stroke="#111111" strokeWidth="2.5" />
          </g>
        )}

        {motif === 'ornamental' && (
          <g stroke="#111111" strokeWidth="3" fill="none">
            <circle cx="100" cy="100" r="54" fill={accent} fillOpacity="0.22" />
            <circle cx="100" cy="100" r="36" />
            <path
              d="M100 28L118 82L172 100L118 118L100 172L82 118L28 100L82 82Z"
              fill="#F8F8F6"
            />
            <path
              d="M100 48L110 90L152 100L110 110L100 152L90 110L48 100L90 90Z"
              fill="#111111"
            />
            <circle cx="100" cy="100" r="9" fill={accent} />
          </g>
        )}

        {motif === 'oldschool' && (
          <g stroke="#111111" strokeWidth="4" strokeLinejoin="round">
            <path
              d="M100 164C64 134 42 108 42 78C42 56 58 42 78 42C90 42 96 48 100 56C104 48 110 42 122 42C142 42 158 56 158 78C158 108 136 134 100 164Z"
              fill={accent}
            />
            <path
              d="M36 96H164L154 114H46Z"
              fill="#F8F8F6"
            />
            <line x1="66" y1="105" x2="134" y2="105" stroke="#111111" strokeWidth="3" />
            <path d="M92 32L100 18L108 32" fill="#D9FF00" />
          </g>
        )}

        {motif === 'surreal' && (
          <g stroke="#111111" strokeWidth="3.5" strokeLinejoin="round">
            <path
              d="M28 100C52 60 148 60 172 100C148 140 52 140 28 100Z"
              fill="#F8F8F6"
            />
            <circle cx="100" cy="100" r="24" fill={accent} />
            <circle cx="100" cy="100" r="10" fill="#111111" />
            <path d="M100 32V52M70 40L78 56M130 40L122 56M100 148V168" />
            <path
              d="M84 148C84 162 116 162 116 148"
              fill="none"
              strokeWidth="3"
            />
          </g>
        )}

        {motif === 'piercing' && (
          <g stroke="#111111" strokeWidth="3.5" strokeLinejoin="round">
            <circle cx="100" cy="105" r="44" fill="none" strokeWidth="8" />
            <circle cx="100" cy="105" r="44" fill="none" stroke={accent} strokeWidth="3" />
            <circle cx="72" cy="68" r="11" fill="#D9FF00" />
            <circle cx="128" cy="68" r="11" fill="#D9FF00" />
            <path d="M100 30L108 54L100 64L92 54Z" fill="#E63223" />
          </g>
        )}

        {motif === 'hair' && (
          <g stroke="#111111" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="72" cy="144" r="16" fill={accent} />
            <circle cx="128" cy="144" r="16" fill={accent} />
            <path d="M80 130L124 38L134 44L88 136Z" fill="#111111" />
            <path d="M120 130L76 38L66 44L112 136Z" fill="#F8F8F6" />
            <circle cx="100" cy="96" r="5" fill="#D9FF00" />
          </g>
        )}

        {motif === 'ceramics' && (
          <g stroke="#111111" strokeWidth="3.5" strokeLinejoin="round">
            <path
              d="M78 44H122L116 64C138 78 144 124 128 160H72C56 124 62 78 84 64Z"
              fill={accent}
            />
            <path d="M68 106H132M72 132H128" stroke="#111111" strokeWidth="3" />
            <ellipse cx="100" cy="44" rx="22" ry="6" fill="#D9FF00" />
          </g>
        )}
      </g>
    </svg>
  );
};

interface ResidentIllustrationProps {
  seed: string;
  name: string;
  discipline: string;
}

/**
 * Retrato gráfico em estilo risografia / lambe-lambe para artistas sem foto fotográfica,
 * mantendo coerência estética com o filtro duotone-noturna.
 */
export const ResidentIllustrationSvg: React.FC<ResidentIllustrationProps> = ({
  seed,
  name,
  discipline,
}) => {
  const hash = seed
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const variant = hash % 4;
  const initials = name.slice(0, 2).toUpperCase();

  return (
    <svg
      viewBox="0 0 300 400"
      className="w-full h-full bg-[#F8F8F6]"
      role="img"
      aria-label={`Ilustração editorial de ${name} — ${discipline}`}
    >
      <defs>
        <pattern
          id={`riso-${seed}`}
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="3" cy="3" r="1.4" fill="#111111" fillOpacity="0.18" />
        </pattern>
      </defs>
      <rect width="300" height="400" fill={`url(#riso-${seed})`} />

      {/* Formas geométricas de fundo estilo cartaz */}
      {variant === 0 && (
        <circle cx="150" cy="175" r="96" fill="#E63223" stroke="#111111" strokeWidth="4" />
      )}
      {variant === 1 && (
        <rect x="52" y="76" width="196" height="196" fill="#009B3A" stroke="#111111" strokeWidth="4" transform="rotate(-6 150 174)" />
      )}
      {variant === 2 && (
        <polygon points="150,58 254,264 46,264" fill="#D9FF00" stroke="#111111" strokeWidth="4" strokeLinejoin="round" />
      )}
      {variant === 3 && (
        <path d="M54 176C54 110 98 68 150 68C202 68 246 110 246 176C246 242 202 284 150 284C98 284 54 242 54 176Z" fill="#E63223" stroke="#111111" strokeWidth="4" />
      )}

      {/* Silhueta editorial brutalista */}
      <g stroke="#111111" strokeWidth="4.5" strokeLinejoin="round">
        <path
          d="M72 396C72 308 104 268 150 268C196 268 228 308 228 396Z"
          fill="#111111"
        />
        <circle cx="150" cy="178" r="54" fill="#F8F8F6" />
        {/* Olhos estilizados */}
        <circle cx="132" cy="172" r="6" fill="#111111" />
        <circle cx="168" cy="172" r="6" fill="#111111" />
        <path d="M134 198C142 206 158 206 166 198" fill="none" strokeLinecap="round" />
        {/* Cabelo / coroa gráfica */}
        {variant % 2 === 0 ? (
          <path d="M96 166C98 122 128 106 152 106C182 106 204 126 204 166C184 146 118 146 96 166Z" fill="#111111" />
        ) : (
          <path d="M94 170L116 114L150 132L184 114L206 170C184 148 116 148 94 170Z" fill="#111111" />
        )}
      </g>

      {/* Monograma tipográfico */}
      <rect x="24" y="324" width="72" height="44" fill="#D9FF00" stroke="#111111" strokeWidth="3.5" />
      <text
        x="60"
        y="354"
        textAnchor="middle"
        fontFamily="Syne, sans-serif"
        fontWeight="800"
        fontSize="22"
        fill="#111111"
      >
        {initials}
      </text>
    </svg>
  );
};

interface FlashArtworkProps {
  motif: FlashItem['motif'];
  title: string;
}

/**
 * Ilustrações vetoriais exclusivas para o Catálogo de Flashes disponíveis.
 */
export const FlashArtworkSvg: React.FC<FlashArtworkProps> = ({ motif, title }) => {
  return (
    <svg
      viewBox="0 0 240 190"
      className="w-full h-full bg-[#F8F8F6]"
      role="img"
      aria-label={title}
    >
      <defs>
        <pattern
          id={`dots-${motif}`}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill="#111111" fillOpacity="0.14" />
        </pattern>
      </defs>
      <rect width="240" height="190" fill={`url(#dots-${motif})`} />

      {motif === 'bat' && (
        <g stroke="#111111" strokeWidth="4" strokeLinejoin="round">
          <path
            d="M120 72C110 72 106 58 98 46C94 62 90 74 82 80C66 66 46 72 38 92C52 94 60 104 60 120C74 112 88 116 96 130C106 142 114 148 120 152C126 148 134 142 144 130C152 116 166 112 180 120C180 104 188 94 202 92C194 72 174 66 158 80C150 74 146 62 142 46C134 58 130 72 120 72Z"
            fill="#111111"
          />
          <circle cx="110" cy="88" r="5" fill="#D9FF00" />
          <circle cx="130" cy="88" r="5" fill="#D9FF00" />
          <path d="M108 108H132L120 128Z" fill="#E63223" />
        </g>
      )}

      {motif === 'dagger' && (
        <g stroke="#111111" strokeWidth="4" strokeLinejoin="round">
          <path d="M120 22L134 94L120 162L106 94Z" fill="#F8F8F6" />
          <path d="M120 22L134 94L120 162Z" fill="#111111" />
          <rect x="86" y="88" width="68" height="14" rx="4" fill="#009B3A" />
          <path
            d="M138 114C158 112 168 132 148 150C132 162 120 144 138 114Z"
            fill="#E63223"
          />
          <path d="M148 114L154 102" strokeLinecap="round" />
        </g>
      )}

      {motif === 'sun' && (
        <g stroke="#111111" strokeWidth="3.5" strokeLinejoin="round">
          <circle cx="120" cy="95" r="38" fill="#D9FF00" />
          <path d="M120 57A38 38 0 0 1 120 133Z" fill="#E63223" />
          <path
            d="M120 24V44M120 146V166M52 95H72M168 95H188M72 47L86 61M154 129L168 143M168 47L154 61M86 129L72 143"
            strokeLinecap="round"
          />
          <circle cx="106" cy="88" r="4" fill="#111111" />
          <circle cx="134" cy="88" r="4" fill="#111111" />
          <path d="M108 106C114 112 126 112 132 106" fill="none" strokeLinecap="round" />
        </g>
      )}

      {motif === 'spider' && (
        <g stroke="#111111" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="120" y1="12" x2="120" y2="54" strokeDasharray="4 4" />
          <ellipse cx="120" cy="86" rx="18" ry="24" fill="#111111" />
          <circle cx="120" cy="118" r="12" fill="#E63223" />
          <path d="M104 82L64 56L48 80M102 96L56 96L44 122M106 110L66 136L60 160" fill="none" />
          <path d="M136 82L176 56L192 80M138 96L184 96L196 122M134 110L174 136L180 160" fill="none" />
          <path d="M114 82L120 96L126 82Z" fill="#D9FF00" />
        </g>
      )}

      {motif === 'heart' && (
        <g stroke="#111111" strokeWidth="4" strokeLinejoin="round">
          <path
            d="M120 156C82 126 64 102 64 76C64 56 80 42 98 42C110 42 116 48 120 56C124 48 130 42 142 42C160 42 176 56 176 76C176 102 158 126 120 156Z"
            fill="#E63223"
          />
          <path d="M106 34L120 16L134 34" fill="#009B3A" />
          <path d="M74 92H166L158 110H82Z" fill="#D9FF00" />
          <line x1="94" y1="101" x2="146" y2="101" />
        </g>
      )}

      {motif === 'eye' && (
        <g stroke="#111111" strokeWidth="4" strokeLinejoin="round">
          <path
            d="M42 95C66 56 174 56 198 95C174 134 66 134 42 95Z"
            fill="#F8F8F6"
          />
          <circle cx="120" cy="95" r="24" fill="#009B3A" />
          <circle cx="120" cy="95" r="10" fill="#111111" />
          <circle cx="125" cy="90" r="3.5" fill="#D9FF00" stroke="none" />
          <path d="M120 34V52M90 42L96 58M150 42L144 58" strokeLinecap="round" />
          <path d="M120 138L128 158C128 164 112 164 112 158Z" fill="#E63223" />
        </g>
      )}
    </svg>
  );
};
