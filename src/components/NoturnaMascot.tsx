import React from 'react';

interface NoturnaMascotProps {
  className?: string;
  size?: 'hero' | 'badge';
}

/**
 * Mascote oficial do Estúdio Noturna:
 * Morcego cartunesco irreverente em preto (#111111), vermelho (#E63223),
 * verde (#009B3A) e detalhes ácido (#D9FF00).
 */
export const NoturnaMascot: React.FC<NoturnaMascotProps> = ({
  className = '',
  size = 'hero',
}) => {
  const dimensions = size === 'hero' ? 'w-56 h-56 md:w-72 md:h-72' : 'w-14 h-14';

  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} ${className}`}
      role="img"
      aria-label="Mascote Morcego do Estúdio Noturna"
    >
      {/* Sombra dura neo-brutalista */}
      <g transform="translate(6, 6)" opacity="0.95">
        <path
          d="M130 62C112 62 104 42 92 26C86 52 80 72 68 82C46 64 20 72 10 96C26 98 38 112 38 134C56 122 76 128 88 148C104 166 116 178 130 184C144 178 156 166 172 148C184 128 204 122 222 134C222 112 234 98 250 96C240 72 214 64 192 82C180 72 174 52 168 26C156 42 148 62 130 62Z"
          fill="#111111"
        />
      </g>

      {/* Asas externas em verde bandeira com contorno grosso preto */}
      <path
        d="M84 90C54 62 20 68 8 98C26 102 36 116 36 138C56 124 76 132 88 152L96 116L84 90Z"
        fill="#009B3A"
        stroke="#111111"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M176 90C206 62 240 68 252 98C234 102 224 116 224 138C204 124 184 132 172 152L164 116L176 90Z"
        fill="#009B3A"
        stroke="#111111"
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* Nervuras das asas */}
      <path
        d="M78 106L30 100M82 122L44 126"
        stroke="#111111"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M182 106L230 100M178 122L216 126"
        stroke="#111111"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Orelhas pontudas */}
      <path
        d="M95 72L86 24L118 56Z"
        fill="#111111"
        stroke="#111111"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M165 72L174 24L142 56Z"
        fill="#111111"
        stroke="#111111"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M98 62L93 38L112 56Z" fill="#E63223" />
      <path d="M162 62L167 38L148 56Z" fill="#E63223" />

      {/* Corpo / cabeça principal */}
      <ellipse
        cx="130"
        cy="112"
        rx="48"
        ry="52"
        fill="#111111"
        stroke="#111111"
        strokeWidth="5"
      />

      {/* Peito gráfico em vermelho vibrante */}
      <path
        d="M100 128C100 112 114 102 130 102C146 102 160 112 160 128C160 150 144 162 130 162C116 162 100 150 100 128Z"
        fill="#E63223"
        stroke="#111111"
        strokeWidth="4"
      />

      {/* Agulha de tatuagem cruzada no peito (detalhe minimalista) */}
      <line
        x1="130"
        y1="112"
        x2="130"
        y2="152"
        stroke="#111111"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="130" cy="112" r="5" fill="#D9FF00" stroke="#111111" strokeWidth="3" />

      {/* Olhos irreverentes em amarelo ácido */}
      <ellipse
        cx="111"
        cy="86"
        rx="12"
        ry="10"
        transform="rotate(-12 111 86)"
        fill="#D9FF00"
        stroke="#111111"
        strokeWidth="3.5"
      />
      <ellipse
        cx="149"
        cy="86"
        rx="12"
        ry="10"
        transform="rotate(12 149 86)"
        fill="#D9FF00"
        stroke="#111111"
        strokeWidth="3.5"
      />
      <circle cx="113" cy="87" r="4" fill="#111111" />
      <circle cx="147" cy="87" r="4" fill="#111111" />

      {/* Sorriso com presinhas */}
      <path
        d="M110 101C118 109 142 109 150 101"
        stroke="#F8F8F6"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path d="M117 104L121 114L126 106Z" fill="#F8F8F6" />
      <path d="M143 104L139 114L134 106Z" fill="#F8F8F6" />

      {/* Pés / garras */}
      <path
        d="M112 164L106 180M118 166L116 182M148 164L154 180M142 166L144 182"
        stroke="#111111"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const NoturnaStampSeal: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 140 140"
    className={`w-28 h-28 ${className}`}
    role="img"
    aria-label="Selo Estúdio Noturna Candelária 92"
  >
    <circle
      cx="70"
      cy="70"
      r="64"
      fill="#D9FF00"
      stroke="#111111"
      strokeWidth="3.5"
    />
    <circle
      cx="70"
      cy="70"
      r="46"
      fill="none"
      stroke="#111111"
      strokeWidth="2"
      strokeDasharray="4 3"
    />
    <defs>
      <path
        id="sealCirclePath"
        d="M 70, 70 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
      />
    </defs>
    <text
      fill="#111111"
      fontSize="10.2"
      fontWeight="700"
      fontFamily="Space Grotesk, sans-serif"
      letterSpacing="2.4"
    >
      <textPath href="#sealCirclePath" startOffset="2%">
        ESTÚDIO NOTURNA • RUA CANDELÁRIA 92 • RJ •
      </textPath>
    </text>
    {/* Mini morcego central */}
    <path
      d="M70 57C63 57 59 50 56 44C54 53 51 60 47 64C39 58 31 61 28 69C34 70 38 75 38 82C45 78 52 80 57 86C62 91 66 94 70 96C74 94 78 91 83 86C88 80 95 78 102 82C102 75 106 70 112 69C109 61 101 58 93 64C89 60 86 53 84 44C81 50 77 57 70 57Z"
      fill="#E63223"
      stroke="#111111"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="64" cy="68" r="2.4" fill="#111111" />
    <circle cx="76" cy="68" r="2.4" fill="#111111" />
  </svg>
);
