import React from 'react';
import { DiagramId } from '../types/quiz';

interface GeoDiagramProps {
  id: DiagramId;
}

export const GeoDiagram: React.FC<GeoDiagramProps> = ({ id }) => {
  switch (id) {
    case 'terminator':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="Earth day and night boundary diagram">
          <defs>
            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="earthDayNight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="47%" stopColor="#0284C7" />
              <stop offset="53%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>
          <rect width="640" height="230" rx="14" fill="#070D1F" />
          {/* Stars */}
          <circle cx="480" cy="34" r="1.5" fill="#E2E8F0" opacity="0.7" />
          <circle cx="560" cy="60" r="1.2" fill="#E2E8F0" opacity="0.5" />
          <circle cx="595" cy="140" r="1.8" fill="#E2E8F0" opacity="0.6" />
          <circle cx="510" cy="185" r="1.3" fill="#E2E8F0" opacity="0.5" />
          <circle cx="195" cy="30" r="1.2" fill="#E2E8F0" opacity="0.4" />
          {/* Sun */}
          <circle cx="70" cy="115" r="68" fill="url(#sunGlow)" />
          <circle cx="70" cy="115" r="28" fill="#FBBF24" />
          <text x="70" y="168" textAnchor="middle" fill="#FCD34D" fontSize="12" fontWeight="600">SUNLIGHT</text>
          {/* Light rays */}
          {[72, 95, 115, 135, 158].map((y, i) => (
            <g key={i} opacity="0.75">
              <line x1="125" y1={y} x2="255" y2={y} stroke="#FCD34D" strokeWidth="1.8" strokeDasharray="5 4" />
              <polygon points={`255,${y - 4} 264,${y} 255,${y + 4}`} fill="#FCD34D" />
            </g>
          ))}
          {/* Earth Globe */}
          <circle cx="380" cy="115" r="82" fill="url(#earthDayNight)" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="2" />
          {/* Stylized Day Continents */}
          <path d="M325,70 Q345,62 358,82 Q364,102 344,116 Q324,128 318,105 Z" fill="#34D399" opacity="0.7" />
          <path d="M334,132 Q354,130 360,152 Q348,170 330,164 Z" fill="#34D399" opacity="0.65" />
          {/* City lights on Night Side */}
          <circle cx="408" cy="84" r="2.1" fill="#FBBF24" />
          <circle cx="415" cy="88" r="1.5" fill="#FDE047" />
          <circle cx="426" cy="95" r="2" fill="#FBBF24" />
          <circle cx="418" cy="122" r="1.8" fill="#FDE047" />
          <circle cx="436" cy="130" r="2.2" fill="#FBBF24" />
          <circle cx="404" cy="148" r="1.6" fill="#FBBF24" />
          {/* Terminator twilight curve */}
          <path d="M380,33 Q394,115 380,197" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="4 3" />
          {/* Rotation arrow */}
          <path d="M340,206 Q380,218 420,206" fill="none" stroke="#38BDF8" strokeWidth="2" />
          <polygon points="418,202 428,204 420,211" fill="#38BDF8" />
          <text x="380" y="222" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="600">Rotation: West → East</text>
          {/* Labels */}
          <text x="335" y="54" textAnchor="middle" fill="#E0F2FE" fontSize="12" fontWeight="700">DAY</text>
          <text x="424" y="54" textAnchor="middle" fill="#94A3B8" fontSize="12" fontWeight="700">NIGHT</text>
          <line x1="388" y1="74" x2="490" y2="52" stroke="#FBBF24" strokeWidth="1.5" />
          <rect x="492" y="36" width="128" height="32" rx="8" fill="#1E293B" stroke="#F59E0B" />
          <text x="556" y="56" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">? Boundary Line</text>
        </svg>
      );

    case 'tilt':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="Earth axial tilt and June sunlight diagram">
          <rect width="640" height="230" rx="14" fill="#070D1F" />
          {/* Sun rays from left */}
          <circle cx="52" cy="115" r="42" fill="#F59E0B" opacity="0.25" />
          <circle cx="52" cy="115" r="24" fill="#FBBF24" />
          {[65, 90, 115, 140, 165].map((y, idx) => (
            <g key={idx}>
              <line x1="92" y1={y} x2="265" y2={y} stroke="#FDE047" strokeWidth="1.8" strokeDasharray="5 4" />
              <polygon points={`265,${y - 4} 274,${y} 265,${y + 4}`} fill="#FDE047" />
            </g>
          ))}
          <text x="155" y="45" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">JUNE SUNLIGHT</text>
          {/* Tilted Earth */}
          <g transform="translate(365, 115)">
            <circle r="76" fill="#0369A1" stroke="#38BDF8" strokeWidth="1.8" />
            {/* Shadow right side */}
            <path d="M0,-76 A76,76 0 0,1 0,76 Z" fill="#0F172A" opacity="0.6" />
            {/* Tilted axis 23.5 deg */}
            <g transform="rotate(-23.5)">
              <line x1="0" y1="-96" x2="0" y2="96" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="6 3" />
              {/* Equator */}
              <ellipse cx="0" cy="0" rx="76" ry="14" fill="none" stroke="#34D399" strokeWidth="2" />
              <text x="-38" y="-36" fill="#FDE68A" fontSize="11" fontWeight="700">NORTH</text>
              <text x="-38" y="-23" fill="#E0F2FE" fontSize="10">(Tilted Toward Sun)</text>
              <text x="-36" y="38" fill="#BAE6FD" fontSize="11" fontWeight="700">SOUTH</text>
              <text x="-36" y="51" fill="#94A3B8" fontSize="10">(Australia)</text>
            </g>
          </g>
          {/* Callouts */}
          <rect x="466" y="42" width="154" height="44" rx="8" fill="#1E293B" stroke="#F59E0B" />
          <text x="543" y="61" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">Northern Hemisphere</text>
          <text x="543" y="77" textAnchor="middle" fill="#F8FAFC" fontSize="11">Direct Heat = Summer</text>

          <rect x="466" y="138" width="154" height="44" rx="8" fill="#1E293B" stroke="#38BDF8" />
          <text x="543" y="157" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="700">Australia (South)</text>
          <text x="543" y="173" textAnchor="middle" fill="#F8FAFC" fontSize="11">Angled Rays = ? Season</text>
        </svg>
      );

    case 'hemispheres':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="Four hemispheres grid with Africa crossing both lines">
          <rect width="640" height="230" rx="14" fill="#070D1F" />
          {/* Globe circle */}
          <circle cx="320" cy="115" r="88" fill="#0C2447" stroke="#38BDF8" strokeWidth="2" />
          {/* Stylized Africa overlapping center intersection (0,0 is Gulf of Guinea just west of Gabon) */}
          <path
            d="M286,74 Q326,64 358,76 Q370,98 386,108 Q364,128 355,156 Q340,176 328,166 Q322,138 314,124 Q292,120 278,104 Q274,88 286,74 Z"
            fill="#10B981"
            fillOpacity="0.65"
            stroke="#6EE7B7"
            strokeWidth="1.5"
          />
          {/* Equator */}
          <line x1="210" y1="115" x2="430" y2="115" stroke="#F59E0B" strokeWidth="2.5" />
          <text x="150" y="119" textAnchor="middle" fill="#FCD34D" fontSize="11" fontWeight="700">EQUATOR (0°)</text>
          {/* Prime Meridian */}
          <line x1="320" y1="18" x2="320" y2="212" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="485" y="34" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="700">PRIME MERIDIAN (0°)</text>
          <line x1="320" y1="30" x2="410" y2="30" stroke="#7DD3FC" strokeWidth="1" strokeDasharray="3 3" />
          {/* Quadrant badges */}
          <rect x="242" y="54" width="60" height="22" rx="5" fill="#0F172A" fillOpacity="0.85" stroke="#475569" />
          <text x="272" y="69" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="700">N • W</text>

          <rect x="338" y="54" width="60" height="22" rx="5" fill="#0F172A" fillOpacity="0.85" stroke="#475569" />
          <text x="368" y="69" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="700">N • E</text>

          <rect x="242" y="148" width="60" height="22" rx="5" fill="#0F172A" fillOpacity="0.85" stroke="#475569" />
          <text x="272" y="163" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="700">S • W</text>

          <rect x="338" y="148" width="60" height="22" rx="5" fill="#0F172A" fillOpacity="0.85" stroke="#475569" />
          <text x="368" y="163" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="700">S • E</text>

          <text x="320" y="222" textAnchor="middle" fill="#94A3B8" fontSize="11">All 4 Quadrants Meet Near 0° N, 0° E</text>
        </svg>
      );

    case 'trench':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="Ocean depth comparison with Mount Everest inverted inside deep trench">
          <defs>
            <linearGradient id="oceanDepth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284C7" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#0C4A6E" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>
          <rect width="640" height="230" rx="14" fill="#070D1F" />
          {/* Sky strip */}
          <rect x="0" y="0" width="640" height="36" rx="0" fill="#0B1936" />
          {/* Ocean body */}
          <rect x="0" y="36" width="640" height="194" fill="url(#oceanDepth)" />
          {/* Sea level line */}
          <line x1="0" y1="36" x2="640" y2="36" stroke="#38BDF8" strokeWidth="2" />
          <text x="24" y="25" fill="#7DD3FC" fontSize="11" fontWeight="700">SEA LEVEL (0 m)</text>
          {/* Seabed & Deep Trench V-shape */}
          <path d="M0,108 L220,108 L305,212 L345,212 L430,108 L640,108 L640,230 L0,230 Z" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          {/* Inverted Everest silhouette inside trench */}
          <polygon points="274,212 325,68 376,212" fill="#475569" opacity="0.85" stroke="#CBD5E1" strokeWidth="1.2" />
          <polygon points="311,108 325,68 339,108" fill="#F8FAFC" opacity="0.85" />
          {/* Depth markers */}
          <line x1="325" y1="36" x2="325" y2="68" stroke="#FBBF24" strokeWidth="2" strokeDasharray="3 3" />
          <rect x="385" y="44" width="215" height="30" rx="7" fill="#0F172A" stroke="#F59E0B" />
          <text x="492" y="63" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">~2,086 m of water STILL above peak!</text>

          <rect x="35" y="138" width="175" height="44" rx="8" fill="#0F172A" stroke="#38BDF8" />
          <text x="122" y="157" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="700">Mt. Everest (Inverted)</text>
          <text x="122" y="173" textAnchor="middle" fill="#94A3B8" fontSize="11">Height: 8,849 m</text>

          <rect x="425" y="148" width="185" height="44" rx="8" fill="#0F172A" stroke="#34D399" />
          <text x="517" y="167" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">Challenger Deep (? Trench)</text>
          <text x="517" y="183" textAnchor="middle" fill="#E2E8F0" fontSize="11">Depth: ~10,935 m</text>
        </svg>
      );

    case 'rainshadow':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="Orographic lift and rain shadow diagram">
          <rect width="640" height="230" rx="14" fill="#070D1F" />
          {/* Ocean left */}
          <rect x="0" y="175" width="175" height="55" fill="#0369A1" />
          <text x="84" y="206" textAnchor="middle" fill="#BAE6FD" fontSize="12" fontWeight="700">OCEAN</text>
          {/* Mountain */}
          <polygon points="165,190 325,58 465,190" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
          <polygon points="295,83 325,58 350,83 335,78 320,86 308,79" fill="#E2E8F0" />
          {/* Lush green windward base */}
          <path d="M165,190 L260,112 L265,190 Z" fill="#10B981" opacity="0.4" />
          {/* Dry desert leeward */}
          <rect x="455" y="175" width="185" height="55" fill="#B45309" opacity="0.65" />
          <text x="548" y="206" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">DRY DESERT</text>
          {/* Moist rising wind arrows */}
          <path d="M60,154 Q165,148 242,84" fill="none" stroke="#38BDF8" strokeWidth="3" />
          <polygon points="236,80 249,78 244,90" fill="#38BDF8" />
          <text x="122" y="135" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="700">Moist Air Rises</text>
          {/* Rain clouds */}
          <g fill="#CBD5E1">
            <circle cx="242" cy="56" r="18" />
            <circle cx="264" cy="52" r="21" />
            <circle cx="285" cy="58" r="16" />
          </g>
          {/* Rain drops */}
          {[234, 248, 262, 276].map((x, idx) => (
            <line key={idx} x1={x} y1="78" x2={x - 5} y2="104" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 3" />
          ))}
          <text x="200" y="34" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">Windward: Heavy Rain</text>
          {/* Dry sinking air */}
          <path d="M358,74 Q425,115 510,152" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 4" />
          <polygon points="508,145 519,155 504,157" fill="#F59E0B" />
          <text x="488" y="96" textAnchor="middle" fill="#FCD34D" fontSize="11" fontWeight="700">Leeward: Dry Sinking Air</text>
          <rect x="445" y="114" width="150" height="26" rx="6" fill="#1E293B" stroke="#F59E0B" />
          <text x="520" y="131" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">"? Effect"</text>
        </svg>
      );

    case 'mountainchain':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="Longest continental mountain chain profile in western South America">
          <rect width="640" height="230" rx="14" fill="#070D1F" />
          {/* Mountain ridge skyline */}
          <path
            d="M20,185 L75,132 L120,152 L175,95 L220,138 L275,78 L322,126 L385,62 L438,118 L495,90 L555,148 L620,185 Z"
            fill="#1E293B"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <polygon points="367,82 385,62 404,84 392,79 384,86 376,78" fill="#F8FAFC" />
          <polygon points="260,94 275,78 292,96 280,91 271,96" fill="#E2E8F0" />
          {/* Span bar */}
          <line x1="40" y1="202" x2="600" y2="202" stroke="#F59E0B" strokeWidth="2.5" />
          <polygon points="44,197 32,202 44,207" fill="#F59E0B" />
          <polygon points="596,197 608,202 596,207" fill="#F59E0B" />
          <rect x="200" y="188" width="240" height="26" rx="7" fill="#0F172A" stroke="#F59E0B" />
          <text x="320" y="205" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">Length: ~7,000 km • 7 Countries</text>
          {/* Stats */}
          <rect x="32" y="22" width="185" height="46" rx="8" fill="#0F172A" stroke="#334155" />
          <text x="124" y="41" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="700">Region</text>
          <text x="124" y="58" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="600">Western South America</text>

          <rect x="435" y="22" width="175" height="46" rx="8" fill="#0F172A" stroke="#334155" />
          <text x="522" y="41" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">Tallest Peak (Aconcagua)</text>
          <text x="522" y="58" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="600">6,961 m above sea level</text>
        </svg>
      );

    case 'dateline':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="International Date Line crossing eastbound diagram">
          <rect width="640" height="230" rx="14" fill="#07132B" />
          {/* Grid lines */}
          <line x1="0" y1="115" x2="640" y2="115" stroke="#1E3A5F" strokeDasharray="5 5" />
          <text x="32" y="106" fill="#64748B" fontSize="10" fontWeight="600">EQUATOR 0°</text>
          {/* Asia landmass left */}
          <path d="M0,30 L125,40 L145,85 L105,130 L55,140 L0,165 Z" fill="#10B981" fillOpacity="0.35" stroke="#34D399" strokeWidth="1.5" />
          <text x="64" y="88" textAnchor="middle" fill="#A7F3D0" fontSize="13" fontWeight="700">ASIA</text>
          <text x="64" y="105" textAnchor="middle" fill="#6EE7B7" fontSize="11">(Tuesday)</text>
          {/* Americas landmass right */}
          <path d="M510,25 L640,20 L640,185 L565,165 L525,115 L495,70 Z" fill="#10B981" fillOpacity="0.35" stroke="#34D399" strokeWidth="1.5" />
          <text x="578" y="88" textAnchor="middle" fill="#A7F3D0" fontSize="13" fontWeight="700">AMERICAS</text>
          <text x="578" y="105" textAnchor="middle" fill="#FDE68A" fontSize="11">(Day: ?)</text>
          {/* 180° International Date Line zig-zag */}
          <path d="M320,12 L320,76 L342,96 L305,135 L320,165 L320,218" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 4" />
          <rect x="215" y="16" width="210" height="24" rx="6" fill="#0F172A" stroke="#F59E0B" />
          <text x="320" y="32" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">180° International Date Line</text>
          {/* Flight path East */}
          <path d="M135,72 Q320,52 505,72" fill="none" stroke="#38BDF8" strokeWidth="2.8" />
          <polygon points="500,66 514,73 499,78" fill="#38BDF8" />
          <rect x="242" y="176" width="156" height="32" rx="8" fill="#0F172A" stroke="#38BDF8" />
          <text x="320" y="196" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="700">Flying EAST across 180° →</text>
        </svg>
      );

    case 'oceanconveyor':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="Warm Atlantic ocean current warming Western Europe">
          <rect width="640" height="230" rx="14" fill="#07132B" />
          {/* North America left */}
          <path d="M0,18 L185,22 L175,78 L145,125 L105,170 L140,205 L0,210 Z" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <text x="86" y="72" textAnchor="middle" fill="#CBD5E1" fontSize="12" fontWeight="700">CANADA (53° N)</text>
          <text x="86" y="88" textAnchor="middle" fill="#7DD3FC" fontSize="11">Icy Winters</text>
          {/* Europe right */}
          <path d="M475,28 L640,18 L640,185 L520,175 L485,125 L465,78 Z" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <text x="556" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="12" fontWeight="700">LONDON (51° N)</text>
          <text x="556" y="105" textAnchor="middle" fill="#6EE7B7" fontSize="11">Mild Climate</text>
          {/* Latitude line */}
          <line x1="0" y1="80" x2="640" y2="80" stroke="#64748B" strokeDasharray="4 4" opacity="0.6" />
          {/* Warm current arrows */}
          <path d="M115,188 Q230,172 315,128 T468,78" fill="none" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
          <polygon points="462,71 478,74 468,87" fill="#F97316" />
          <path d="M125,176 Q235,160 310,118 T456,69" fill="none" stroke="#FDE047" strokeWidth="2" strokeDasharray="6 4" />
          <rect x="208" y="142" width="210" height="32" rx="8" fill="#0F172A" stroke="#F97316" />
          <text x="313" y="162" textAnchor="middle" fill="#FED7AA" fontSize="12" fontWeight="700">Warm Tropical Current (?)</text>
        </svg>
      );

    case 'strait':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="Narrow strait separating Europe and Asia in Istanbul">
          <rect width="640" height="230" rx="14" fill="#07132B" />
          {/* Europe side left */}
          <path d="M0,0 L280,0 L265,65 L285,120 L255,175 L270,230 L0,230 Z" fill="#1E3A2F" stroke="#34D399" strokeWidth="1.5" />
          {/* Asia side right */}
          <path d="M355,0 L640,0 L640,230 L345,230 L365,165 L340,115 L360,55 Z" fill="#2A3420" stroke="#A3E635" strokeWidth="1.5" />
          {/* Strait label */}
          <text x="315" y="42" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="700">BOSPHORUS</text>
          <text x="315" y="56" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="700">STRAIT</text>
          {/* Bridge connecting continents */}
          <line x1="258" y1="118" x2="368" y2="118" stroke="#FBBF24" strokeWidth="4" />
          <circle cx="313" cy="118" r="10" fill="#F59E0B" />
          <rect x="235" y="140" width="156" height="30" rx="8" fill="#0F172A" stroke="#F59E0B" />
          <text x="313" y="159" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">ISTANBUL (Country: ?)</text>
          <text x="132" y="116" textAnchor="middle" fill="#A7F3D0" fontSize="18" fontWeight="700">EUROPE</text>
          <text x="502" y="116" textAnchor="middle" fill="#D9F99D" fontSize="18" fontWeight="700">ASIA</text>
        </svg>
      );

    case 'salinity':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="Dead Sea cross section showing -430m elevation and floating swimmer">
          <rect width="640" height="230" rx="14" fill="#070D1F" />
          {/* Sea level reference */}
          <line x1="20" y1="38" x2="620" y2="38" stroke="#64748B" strokeDasharray="5 4" />
          <text x="90" y="30" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="600">GLOBAL SEA LEVEL (0 m)</text>
          {/* Rift valley slopes */}
          <path d="M0,25 L100,25 L170,115 L170,210 L470,210 L470,115 L540,25 L640,25 L640,230 L0,230 Z" fill="#451A03" stroke="#92400E" strokeWidth="1.5" />
          {/* Dense water */}
          <rect x="170" y="112" width="300" height="98" fill="#0284C7" fillOpacity="0.6" />
          {/* Elevation drop arrow */}
          <line x1="145" y1="38" x2="145" y2="112" stroke="#F59E0B" strokeWidth="2" />
          <text x="72" y="80" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">-430 m</text>
          <text x="72" y="96" textAnchor="middle" fill="#FCD34D" fontSize="10">Lowest Land</text>
          {/* Floating person silhouette */}
          <circle cx="290" cy="107" r="7" fill="#FDE68A" />
          <rect x="299" y="106" width="46" height="9" rx="4" fill="#F8FAFC" />
          <text x="320" y="92" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="700">Floating Effortlessly!</text>
          {/* Salt crystals / density dots */}
          {[205, 240, 275, 315, 355, 395, 435].map((x, i) => (
            <g key={i} fill="#E0F2FE" opacity="0.8">
              <rect x={x} y={146 + (i % 2) * 14} width="7" height="7" transform={`rotate(45 ${x + 3} ${150 + (i % 2) * 14})`} />
              <rect x={x + 12} y={180 - (i % 2) * 12} width="6" height="6" transform={`rotate(45 ${x + 15} ${183 - (i % 2) * 12})`} />
            </g>
          ))}
          <text x="320" y="198" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="700">DEAD SEA • NO OUTLET • HIGH EVAPORATION</text>
        </svg>
      );

    case 'biomes':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="World latitude biome bands highlighting northern coniferous forest">
          <rect width="640" height="230" rx="14" fill="#070D1F" />
          {/* Latitude Biome Bands from Equator to Pole */}
          {[
            { y: 174, h: 36, color: '#059669', label: '0° Equator • Tropical Rainforest', text: '#ECFDF5' },
            { y: 136, h: 34, color: '#D97706', label: '15°–30° • Savanna & Hot Deserts', text: '#FEF3C7' },
            { y: 98, h: 34, color: '#65A30D', label: '35°–50° • Temperate Forest & Grasslands', text: '#ECFCCB' },
            { y: 54, h: 40, color: '#0F766E', label: '55°–68° N • ? Largest Land Biome (Pine, Spruce, Fir)', text: '#FDE047', highlight: true },
            { y: 16, h: 34, color: '#475569', label: '70°+ N • Treeless Arctic Tundra & Ice', text: '#E2E8F0' },
          ].map((band, idx) => (
            <g key={idx}>
              <rect
                x="32"
                y={band.y}
                width="576"
                height={band.h}
                rx="8"
                fill={band.color}
                fillOpacity={band.highlight ? 0.55 : 0.3}
                stroke={band.highlight ? '#FBBF24' : '#334155'}
                strokeWidth={band.highlight ? 2.5 : 1}
              />
              <text x="320" y={band.y + band.h / 2 + 4} textAnchor="middle" fill={band.text} fontSize="12" fontWeight="700">
                {band.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'archipelago':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="Archipelago island chain between Indian and Pacific Oceans">
          <rect width="640" height="230" rx="14" fill="#07132B" />
          <text x="95" y="188" textAnchor="middle" fill="#7DD3FC" fontSize="12" fontWeight="700">INDIAN OCEAN</text>
          <text x="545" y="52" textAnchor="middle" fill="#7DD3FC" fontSize="12" fontWeight="700">PACIFIC OCEAN</text>
          {/* Stylized sprawling island cluster */}
          <path d="M115,65 Q148,80 175,112 Q165,126 142,115 Q110,95 115,65 Z" fill="#10B981" stroke="#6EE7B7" strokeWidth="1.5" />
          <path d="M192,135 Q255,142 308,148 Q305,160 250,156 Q190,152 192,135 Z" fill="#10B981" stroke="#6EE7B7" strokeWidth="1.5" />
          <path d="M235,62 Q278,52 294,88 Q272,118 242,106 Q226,88 235,62 Z" fill="#10B981" stroke="#6EE7B7" strokeWidth="1.5" />
          <path d="M322,72 Q355,66 362,92 Q346,112 332,98 Z" fill="#10B981" stroke="#6EE7B7" strokeWidth="1.5" />
          <path d="M405,94 Q465,102 515,128 Q490,144 435,126 Z" fill="#10B981" stroke="#6EE7B7" strokeWidth="1.5" />
          {/* Small island dots */}
          {[
            [328, 152], [352, 154], [374, 150], [388, 114], [392, 82], [206, 98], [438, 152],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#34D399" />
          ))}
          {/* Span bar */}
          <line x1="112" y1="32" x2="518" y2="32" stroke="#F59E0B" strokeWidth="2" />
          <rect x="200" y="18" width="230" height="26" rx="7" fill="#0F172A" stroke="#F59E0B" />
          <text x="315" y="35" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">17,000+ Islands • 5,000 km Wide</text>
          <text x="320" y="210" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontWeight="600">World’s Largest Archipelago Nation (?)</text>
        </svg>
      );

    case 'mapscale':
      return (
        <svg viewBox="0 0 640 230" className="w-full h-full" role="img" aria-label="Topographic map showing 6 cm distance between two camps at 1 to 500,000 scale">
          <rect width="640" height="230" rx="14" fill="#0A1526" />
          {/* Topographic contour lines */}
          <ellipse cx="145" cy="95" rx="72" ry="44" fill="none" stroke="#1E3A5F" strokeWidth="1.5" />
          <ellipse cx="145" cy="95" rx="46" ry="26" fill="none" stroke="#1E3A5F" strokeWidth="1.5" />
          <ellipse cx="485" cy="105" rx="78" ry="50" fill="none" stroke="#1E3A5F" strokeWidth="1.5" />
          <ellipse cx="485" cy="105" rx="48" ry="30" fill="none" stroke="#1E3A5F" strokeWidth="1.5" />
          {/* Camp A & Camp B */}
          <circle cx="145" cy="95" r="9" fill="#10B981" stroke="#ECFDF5" strokeWidth="2" />
          <text x="145" y="76" textAnchor="middle" fill="#A7F3D0" fontSize="12" fontWeight="700">Camp A</text>

          <circle cx="485" cy="95" r="9" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="2" />
          <text x="485" y="76" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">Camp B</text>

          {/* Ruler line */}
          <line x1="154" y1="95" x2="476" y2="95" stroke="#38BDF8" strokeWidth="3" strokeDasharray="7 5" />
          {/* Ruler ticks */}
          {[155, 208, 261, 315, 368, 422, 475].map((x, i) => (
            <line key={i} x1={x} y1="88" x2={x} y2="102" stroke="#7DD3FC" strokeWidth="2" />
          ))}
          <rect x="242" y="112" width="156" height="28" rx="7" fill="#0F172A" stroke="#38BDF8" />
          <text x="320" y="130" textAnchor="middle" fill="#BAE6FD" fontSize="12" fontWeight="700">Map Distance: 6 cm</text>

          {/* Scale Legend Box */}
          <rect x="130" y="162" width="380" height="46" rx="10" fill="#0F172A" stroke="#475569" />
          <text x="320" y="182" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">SCALE 1 : 500,000  (1 cm on map = 5 km on ground)</text>
          <text x="320" y="199" textAnchor="middle" fill="#94A3B8" fontSize="11">Real Distance Between Camps = ? km</text>
        </svg>
      );
  }
};
