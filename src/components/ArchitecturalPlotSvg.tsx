import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Imagem arquitetônica ilustrativa',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A3A2F] to-[#112A22] p-6 text-center text-[#F9F7F2] ${className}`}
      >
        <Building2 className="mb-2 h-8 w-8 text-[#C9A96E]" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide text-[#EFECE4]/90">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function ArchitecturalPlotSvg({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#112A22] ${className}`}
      aria-label="Planta topográfica ilustrativa do terreno de 1.250 m²"
    >
      <svg
        viewBox="0 0 600 450"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Implantação topográfica ilustrativa de lote residencial"
      >
        <defs>
          <pattern
            id="topoGrid"
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 30 0 L 0 0 0 30"
              fill="none"
              stroke="rgba(201,169,110,0.12)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        <rect width="600" height="450" fill="#112A22" />
        <rect width="600" height="450" fill="url(#topoGrid)" />

        {/* Curvas de nível topográficas */}
        <path
          d="M -20 95 Q 160 40 310 105 T 630 85"
          fill="none"
          stroke="rgba(239,236,228,0.14)"
          strokeWidth="1.2"
        />
        <path
          d="M -20 155 Q 170 95 330 165 T 630 140"
          fill="none"
          stroke="rgba(239,236,228,0.18)"
          strokeWidth="1.2"
        />
        <path
          d="M -20 225 Q 190 165 350 230 T 630 205"
          fill="none"
          stroke="rgba(239,236,228,0.22)"
          strokeWidth="1.2"
        />
        <path
          d="M -20 300 Q 200 245 360 305 T 630 275"
          fill="none"
          stroke="rgba(239,236,228,0.16)"
          strokeWidth="1.2"
        />

        {/* Área do Lote Demarcado */}
        <polygon
          points="155,95 445,115 470,340 135,320"
          fill="rgba(201,169,110,0.11)"
          stroke="#C9A96E"
          strokeWidth="2.2"
        />

        {/* Recuo Construtivo Sugerido */}
        <polygon
          points="185,125 415,142 435,305 168,290"
          fill="rgba(249,247,242,0.05)"
          stroke="#EFECE4"
          strokeDasharray="6 5"
          strokeWidth="1.2"
        />

        {/* Cotas ilustrativas */}
        <text
          x="300"
          y="92"
          textAnchor="middle"
          fill="#EFECE4"
          fontSize="12"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="1"
        >
          FRENTE 28,0 m (ILUSTRATIVO)
        </text>
        <text
          x="485"
          y="230"
          textAnchor="middle"
          fill="#EFECE4"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          transform="rotate(84 485 230)"
        >
          44,6 m
        </text>

        {/* Área Central */}
        <text
          x="302"
          y="214"
          textAnchor="middle"
          fill="#F9F7F2"
          fontSize="24"
          fontWeight="600"
          fontFamily="Cormorant Garamond, Georgia, serif"
        >
          1.250 m²
        </text>
        <text
          x="302"
          y="236"
          textAnchor="middle"
          fill="#C9A96E"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="1.5"
        >
          ESTUDO TOPOGRÁFICO DEMONSTRATIVO
        </text>

        {/* Rosa dos Ventos (Norte) */}
        <g transform="translate(76, 76)">
          <circle
            cx="0"
            cy="0"
            r="22"
            fill="none"
            stroke="rgba(201,169,110,0.45)"
            strokeWidth="1"
          />
          <polygon points="0,-16 5,0 0,-4 -5,0" fill="#C9A96E" />
          <polygon points="0,16 5,0 0,4 -5,0" fill="rgba(239,236,228,0.35)" />
          <text
            x="0"
            y="-26"
            textAnchor="middle"
            fill="#C9A96E"
            fontSize="10"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            N
          </text>
        </g>

        {/* Escala gráfica */}
        <g transform="translate(46, 395)">
          <line x1="0" y1="0" x2="90" y2="0" stroke="#EFECE4" strokeWidth="1.5" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke="#EFECE4" strokeWidth="1.5" />
          <line x1="45" y1="-4" x2="45" y2="4" stroke="#EFECE4" strokeWidth="1.2" />
          <line x1="90" y1="-5" x2="90" y2="5" stroke="#EFECE4" strokeWidth="1.5" />
          <text
            x="0"
            y="18"
            fill="rgba(239,236,228,0.75)"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            0 m
          </text>
          <text
            x="90"
            y="18"
            textAnchor="end"
            fill="rgba(239,236,228,0.75)"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            20 m
          </text>
        </g>
      </svg>
    </div>
  );
}
