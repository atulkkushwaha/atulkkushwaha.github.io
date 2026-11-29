import React from 'react';

export function AKMonogram({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="40"
      height="40"
      className={className}
      role="img"
      aria-label="AK monogram emblem"
    >
      <polygon
        points="32,4 58,18 58,46 32,60 6,46 6,18"
        fill="#0D1528"
        stroke="#38BDF8"
        strokeWidth="3"
      />
      <polygon
        points="32,10 52,21 52,43 32,54 12,43 12,21"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeOpacity="0.8"
      />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fontFamily="Barlow Condensed, Impact, sans-serif"
        fontSize="24"
        fontWeight="800"
        fill="#FBBF24"
        letterSpacing="1"
      >
        AK
      </text>
    </svg>
  );
}

/** 100% original geometric Architect Sentinel emblem */
export function HeroEmblem({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      width="80"
      height="80"
      className={className}
      role="img"
      aria-label="Original Architect Sentinel geometric emblem"
    >
      <defs>
        <linearGradient id="emblemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="54" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="8 6" opacity="0.65" />
      <polygon
        points="60,12 102,36 92,88 60,108 28,88 18,36"
        fill="#0D1528"
        stroke="url(#emblemGrad)"
        strokeWidth="3.5"
      />
      {/* Original modular prism / lightning chevron */}
      <path d="M60 26 L84 68 L66 68 L74 92 L36 52 L54 52 Z" fill="url(#emblemGrad)" />
    </svg>
  );
}

/** Dark night city skyline with glowing sky signal, original emblem & HUD ring */
export function CitySkylineSignal({ className = 'w-full h-48' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 220"
      width="480"
      height="220"
      className={className}
      role="img"
      aria-label="Night city skyline with glowing sky signal, original hero emblem, and HUD ring"
    >
      <defs>
        <linearGradient id="nightSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#050A18" />
          <stop offset="65%" stopColor="#0E1D3D" />
          <stop offset="100%" stopColor="#16294F" />
        </linearGradient>
        <linearGradient id="signalBeam" x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="signalHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="480" height="220" rx="12" fill="url(#nightSky)" />

      {/* Stars */}
      <circle cx="48" cy="34" r="1.5" fill="#E2E8F0" opacity="0.7" />
      <circle cx="115" cy="24" r="1" fill="#38BDF8" opacity="0.8" />
      <circle cx="380" cy="38" r="1.5" fill="#FBBF24" opacity="0.75" />
      <circle cx="430" cy="62" r="1.2" fill="#E2E8F0" opacity="0.6" />
      <circle cx="72" cy="76" r="1" fill="#E2E8F0" opacity="0.5" />

      {/* Searchlight beam */}
      <polygon points="240,185 160,18 320,18" fill="url(#signalBeam)" />

      {/* HUD ring + original emblem in sky */}
      <circle cx="240" cy="78" r="46" fill="url(#signalHalo)" />
      <circle cx="240" cy="78" r="36" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="10 6" />
      <circle cx="240" cy="78" r="28" fill="#060B18" fillOpacity="0.8" stroke="#F59E0B" strokeWidth="2" />
      <path d="M240 58 L254 81 L243 81 L248 97 L226 74 L237 74 Z" fill="#FBBF24" />

      {/* HUD ticks */}
      <line x1="188" y1="78" x2="198" y2="78" stroke="#38BDF8" strokeWidth="2" />
      <line x1="282" y1="78" x2="292" y2="78" stroke="#38BDF8" strokeWidth="2" />

      {/* City skyline silhouettes */}
      <g fill="#070E1F" stroke="#1E3A5F" strokeWidth="1">
        <rect x="0" y="150" width="44" height="70" />
        <rect x="40" y="128" width="38" height="92" />
        <rect x="76" y="156" width="46" height="64" />
        <rect x="118" y="118" width="42" height="102" />
        <rect x="158" y="148" width="50" height="72" />
        <rect x="205" y="164" width="70" height="56" />
        <rect x="272" y="136" width="46" height="84" />
        <rect x="315" y="112" width="48" height="108" />
        <rect x="360" y="144" width="52" height="76" />
        <rect x="410" y="124" width="70" height="96" />
      </g>

      {/* Lit windows */}
      <g fill="#FBBF24" opacity="0.75">
        <rect x="50" y="140" width="6" height="6" />
        <rect x="62" y="154" width="6" height="6" />
        <rect x="128" y="132" width="6" height="6" />
        <rect x="142" y="146" width="6" height="6" />
        <rect x="328" y="126" width="6" height="6" />
        <rect x="342" y="140" width="6" height="6" />
        <rect x="424" y="138" width="6" height="6" />
      </g>
      <g fill="#38BDF8" opacity="0.7">
        <rect x="130" y="162" width="8" height="4" />
        <rect x="284" y="152" width="8" height="4" />
        <rect x="372" y="160" width="8" height="4" />
      </g>

      {/* Original cloaked architect silhouette on central rooftop */}
      <g fill="#040812" stroke="#38BDF8" strokeWidth="1.2">
        <circle cx="240" cy="144" r="5" />
        <path d="M234 150 L246 150 L252 174 L228 174 Z" />
      </g>
    </svg>
  );
}

/** Generic Micro-Frontend architecture blueprint SVG (no client details) */
export function MicroFrontendBlueprint({
  activeNode,
  onSelectNode,
}: {
  activeNode: string;
  onSelectNode: (id: string) => void;
}) {
  const isSelected = (id: string) => activeNode === id;

  return (
    <svg
      viewBox="0 0 820 380"
      width="820"
      height="380"
      className="w-full h-auto"
      role="img"
      aria-label="Micro-Frontend Architecture Blueprint showing Angular Host Shell, Module Federation Remotes, Spring Boot API Layer, and CI/CD Cloud Pipeline"
    >
      <defs>
        <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#38BDF8" />
        </marker>
        <marker id="arrowGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#FBBF24" />
        </marker>
      </defs>

      <rect width="820" height="380" rx="14" fill="#070D1D" stroke="#1E3A5F" strokeWidth="2" />

      {/* Blueprint grid */}
      <g stroke="#1E3A5F" strokeWidth="0.6" opacity="0.4">
        {[60, 120, 180, 240, 300].map((y) => (
          <line key={y} x1="0" y1={y} x2="820" y2={y} />
        ))}
        {[100, 200, 300, 400, 500, 600, 700].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="380" />
        ))}
      </g>

      {/* Node 1: Angular Host Shell */}
      <g
        onClick={() => onSelectNode('shell')}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label="Inspect Angular Host Shell"
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectNode('shell')}
      >
        <rect
          x="36"
          y="46"
          width="210"
          height="112"
          rx="10"
          fill={isSelected('shell') ? '#132B4F' : '#0D1528'}
          stroke={isSelected('shell') ? '#FBBF24' : '#38BDF8'}
          strokeWidth={isSelected('shell') ? '3' : '2'}
        />
        <text x="54" y="76" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#FBBF24">
          01 // HOST SHELL
        </text>
        <text x="54" y="102" fontFamily="Barlow Condensed, sans-serif" fontSize="22" fontWeight="700" fill="#F1F5F9">
          ANGULAR SHELL APP
        </text>
        <text x="54" y="126" fontFamily="Inter, sans-serif" fontSize="12" fill="#94A3B8">
          Auth · Routing · Shared UI Kit
        </text>
        <text x="54" y="144" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#38BDF8">
          Module Federation Runtime
        </text>
      </g>

      {/* Node 2: Independent Remotes */}
      <g
        onClick={() => onSelectNode('remotes')}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label="Inspect Independent Micro-Frontend Remotes"
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectNode('remotes')}
      >
        <rect
          x="306"
          y="30"
          width="228"
          height="148"
          rx="10"
          fill={isSelected('remotes') ? '#132B4F' : '#0D1528'}
          stroke={isSelected('remotes') ? '#FBBF24' : '#38BDF8'}
          strokeWidth={isSelected('remotes') ? '3' : '2'}
        />
        <text x="322" y="54" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#FBBF24">
          02 // FEDERATED REMOTES
        </text>
        <rect x="322" y="66" width="196" height="28" rx="6" fill="#060B18" stroke="#38BDF8" strokeWidth="1" />
        <text x="334" y="85" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#E2E8F0">
          Remote A · Core Workflows
        </text>
        <rect x="322" y="102" width="196" height="28" rx="6" fill="#060B18" stroke="#38BDF8" strokeWidth="1" />
        <text x="334" y="121" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#E2E8F0">
          Remote B · Portal &amp; Grids
        </text>
        <rect x="322" y="138" width="196" height="28" rx="6" fill="#060B18" stroke="#38BDF8" strokeWidth="1" />
        <text x="334" y="157" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#E2E8F0">
          Remote C · Insights Module
        </text>
      </g>

      {/* Node 3: Spring Boot API Layer */}
      <g
        onClick={() => onSelectNode('api')}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label="Inspect Spring Boot API Layer"
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectNode('api')}
      >
        <rect
          x="592"
          y="46"
          width="192"
          height="112"
          rx="10"
          fill={isSelected('api') ? '#132B4F' : '#0D1528'}
          stroke={isSelected('api') ? '#FBBF24' : '#38BDF8'}
          strokeWidth={isSelected('api') ? '3' : '2'}
        />
        <text x="610" y="76" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#FBBF24">
          03 // BACKEND MESH
        </text>
        <text x="610" y="102" fontFamily="Barlow Condensed, sans-serif" fontSize="22" fontWeight="700" fill="#F1F5F9">
          SPRING BOOT APIs
        </text>
        <text x="610" y="126" fontFamily="Inter, sans-serif" fontSize="12" fill="#94A3B8">
          REST Services · Gateway
        </text>
        <text x="610" y="144" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#38BDF8">
          SQL / NoSQL Adapters
        </text>
      </g>

      {/* Node 4: CI/CD & Cloud Pipeline */}
      <g
        onClick={() => onSelectNode('cicd')}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label="Inspect CI/CD and Cloud Pipeline"
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectNode('cicd')}
      >
        <rect
          x="130"
          y="238"
          width="560"
          height="102"
          rx="10"
          fill={isSelected('cicd') ? '#132B4F' : '#0D1528'}
          stroke={isSelected('cicd') ? '#FBBF24' : '#F59E0B'}
          strokeWidth={isSelected('cicd') ? '3' : '2'}
        />
        <text x="152" y="268" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#FBBF24">
          04 // AUTOMATED DELIVERY PIPELINE (INDEPENDENT DEPLOYS)
        </text>
        <text x="152" y="296" fontFamily="Barlow Condensed, sans-serif" fontSize="22" fontWeight="700" fill="#F1F5F9">
          GITLAB CI / JENKINS · DOCKER · GOOGLE CLOUD / AWS
        </text>
        <text x="152" y="322" fontFamily="Inter, sans-serif" fontSize="12" fill="#94A3B8">
          Build → Unit &amp; Contract Tests → Containerize → Independent Zero-Downtime Rollout
        </text>
      </g>

      {/* Connectors */}
      <line x1="246" y1="102" x2="302" y2="102" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />
      <line x1="534" y1="102" x2="588" y2="102" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />
      <line x1="160" y1="238" x2="160" y2="164" stroke="#FBBF24" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arrowGold)" />
      <line x1="420" y1="238" x2="420" y2="184" stroke="#FBBF24" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arrowGold)" />
      <line x1="660" y1="238" x2="660" y2="164" stroke="#FBBF24" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arrowGold)" />
    </svg>
  );
}
