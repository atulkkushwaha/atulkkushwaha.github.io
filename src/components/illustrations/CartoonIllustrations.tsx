import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 100% ORIGINAL slapstick duo:
 * - "Pip": a clever teal-capped mouse engineer carrying a bright yellow wrench
 * - "Clunk": a grumpy coral-orange monolith cat trying to catch Pip
 */
export function DuoComicPreview({ className = 'w-full h-48' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 220"
      width="480"
      height="220"
      className={className}
      role="img"
      aria-label="Original comic panel illustration of Pip the clever mouse engineer outsmarting Clunk the grumpy monolith cat"
    >
      <defs>
        <pattern id="comicDots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.8" fill="#141414" fillOpacity="0.12" />
        </pattern>
      </defs>

      {/* Comic panel frame */}
      <rect x="4" y="4" width="472" height="212" rx="14" fill="#FFFBEB" stroke="#141414" strokeWidth="5" />
      <rect x="8" y="8" width="464" height="204" rx="10" fill="url(#comicDots)" />

      {/* Action starburst behind chase */}
      <polygon
        points="240,24 258,56 294,46 276,78 312,96 274,108 286,142 250,126 232,158 220,124 184,136 200,104 166,86 204,76 196,42 228,58"
        fill="#FFD23F"
        stroke="#141414"
        strokeWidth="3.5"
      />

      {/* Floor line */}
      <line x1="20" y1="184" x2="460" y2="184" stroke="#141414" strokeWidth="4" strokeLinecap="round" />

      {/* CLUNK (Original grumpy monolith cat on left, chasing) */}
      <g transform="translate(62, 68)">
        {/* Tail */}
        <path d="M12 88 Q-12 72 -4 44" fill="none" stroke="#141414" strokeWidth="8" strokeLinecap="round" />
        <path d="M12 88 Q-12 72 -4 44" fill="none" stroke="#FF595E" strokeWidth="4" strokeLinecap="round" />
        {/* Boxy monolith body */}
        <rect x="14" y="34" width="76" height="72" rx="14" fill="#FF595E" stroke="#141414" strokeWidth="4" />
        {/* Pointy ears */}
        <polygon points="20,38 28,12 44,34" fill="#FF595E" stroke="#141414" strokeWidth="4" strokeLinejoin="round" />
        <polygon points="60,34 78,12 86,38" fill="#FF595E" stroke="#141414" strokeWidth="4" strokeLinejoin="round" />
        {/* Grumpy eyes */}
        <circle cx="40" cy="60" r="8" fill="#FFFFFF" stroke="#141414" strokeWidth="3" />
        <circle cx="66" cy="60" r="8" fill="#FFFFFF" stroke="#141414" strokeWidth="3" />
        <circle cx="43" cy="60" r="3.5" fill="#141414" />
        <circle cx="69" cy="60" r="3.5" fill="#141414" />
        <line x1="30" y1="48" x2="48" y2="54" stroke="#141414" strokeWidth="4" strokeLinecap="round" />
        <line x1="76" y1="48" x2="58" y2="54" stroke="#141414" strokeWidth="4" strokeLinecap="round" />
        {/* Nose & frown */}
        <polygon points="53,68 48,74 58,74" fill="#141414" />
        <path d="M42 86 Q53 78 64 86" fill="none" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" />
        {/* Chest label */}
        <rect x="26" y="92" width="52" height="14" rx="4" fill="#FFD23F" stroke="#141414" strokeWidth="2.5" />
        <text x="52" y="102" textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize="8" fill="#141414">
          MONOLITH
        </text>
      </g>

      {/* Speed lines */}
      <g stroke="#141414" strokeWidth="3" strokeLinecap="round">
        <line x1="196" y1="138" x2="246" y2="138" />
        <line x1="210" y1="152" x2="262" y2="152" />
        <line x1="186" y1="166" x2="232" y2="166" />
      </g>

      {/* PIP (Original clever mouse engineer on right, zooming ahead with wrench) */}
      <g transform="translate(310, 96)">
        {/* Big round ears */}
        <circle cx="24" cy="20" r="16" fill="#2EC4B6" stroke="#141414" strokeWidth="4" />
        <circle cx="24" cy="20" r="8" fill="#FFD23F" />
        <circle cx="62" cy="20" r="16" fill="#2EC4B6" stroke="#141414" strokeWidth="4" />
        <circle cx="62" cy="20" r="8" fill="#FFD23F" />
        {/* Head */}
        <ellipse cx="44" cy="46" rx="28" ry="24" fill="#2EC4B6" stroke="#141414" strokeWidth="4" />
        {/* Engineer cap */}
        <path d="M22 30 Q44 10 68 30 Z" fill="#1982C4" stroke="#141414" strokeWidth="3.5" />
        <line x1="60" y1="28" x2="80" y2="26" stroke="#141414" strokeWidth="4" strokeLinecap="round" />
        {/* Happy eyes & grin */}
        <circle cx="38" cy="44" r="5" fill="#FFFFFF" stroke="#141414" strokeWidth="2.5" />
        <circle cx="56" cy="44" r="5" fill="#FFFFFF" stroke="#141414" strokeWidth="2.5" />
        <circle cx="40" cy="44" r="2.2" fill="#141414" />
        <circle cx="58" cy="44" r="2.2" fill="#141414" />
        <circle cx="68" cy="52" r="4.5" fill="#FF595E" stroke="#141414" strokeWidth="2.5" />
        <path d="M36 58 Q48 66 60 58" fill="none" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
        {/* Wrench */}
        <path d="M74 62 L102 42" stroke="#141414" strokeWidth="8" strokeLinecap="round" />
        <path d="M74 62 L102 42" stroke="#FFD23F" strokeWidth="4" strokeLinecap="round" />
        {/* Skateboard */}
        <rect x="12" y="76" width="74" height="10" rx="5" fill="#FF595E" stroke="#141414" strokeWidth="3" />
        <circle cx="26" cy="88" r="6" fill="#FFD23F" stroke="#141414" strokeWidth="3" />
        <circle cx="72" cy="88" r="6" fill="#FFD23F" stroke="#141414" strokeWidth="3" />
      </g>

      {/* Sound effect pop */}
      <g transform="translate(200, 34) rotate(-8)">
        <rect x="0" y="0" width="96" height="34" rx="8" fill="#1982C4" stroke="#141414" strokeWidth="3.5" />
        <text x="48" y="24" textAnchor="middle" fontFamily="Bangers, Impact, sans-serif" fontSize="22" fill="#FFFFFF" letterSpacing="2">
          ZOOM!
        </text>
      </g>
    </svg>
  );
}

/** Clickable Pip Mascot for the Cartoon Hero section */
export function PipMascot({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.07, rotate: -3 }}
      whileTap={{ scale: 0.92, scaleY: 0.85, scaleX: 1.12 }}
      className="group relative inline-flex flex-col items-center focus-visible:outline-none"
      aria-label="Click Pip the mascot to trigger a slapstick chase animation"
    >
      <svg viewBox="0 0 140 140" width="128" height="128" className="drop-shadow-[5px_5px_0px_#141414]">
        <circle cx="38" cy="36" r="22" fill="#2EC4B6" stroke="#141414" strokeWidth="5" />
        <circle cx="38" cy="36" r="11" fill="#FFD23F" />
        <circle cx="102" cy="36" r="22" fill="#2EC4B6" stroke="#141414" strokeWidth="5" />
        <circle cx="102" cy="36" r="11" fill="#FFD23F" />
        <ellipse cx="70" cy="76" rx="44" ry="38" fill="#2EC4B6" stroke="#141414" strokeWidth="5" />
        <path d="M36 52 Q70 22 104 52 Z" fill="#1982C4" stroke="#141414" strokeWidth="4.5" />
        <line x1="94" y1="48" x2="122" y2="44" stroke="#141414" strokeWidth="5" strokeLinecap="round" />
        <circle cx="56" cy="72" r="8" fill="#FFFFFF" stroke="#141414" strokeWidth="3.5" />
        <circle cx="84" cy="72" r="8" fill="#FFFFFF" stroke="#141414" strokeWidth="3.5" />
        <circle cx="58" cy="72" r="3.5" fill="#141414" />
        <circle cx="86" cy="72" r="3.5" fill="#141414" />
        <circle cx="70" cy="84" r="6" fill="#FF595E" stroke="#141414" strokeWidth="3" />
        <path d="M52 96 Q70 110 88 96" fill="none" stroke="#141414" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className="mt-1 px-3 py-0.5 rounded-full bg-[#FFD23F] text-[#141414] font-cartoon-body font-bold text-xs border-2 border-[#141414] shadow-comic-sm group-hover:bg-[#FF595E] group-hover:text-white transition-colors">
        Click Pip for a chase!
      </span>
    </motion.button>
  );
}

/** Easter egg chase overlay triggered when clicking Pip */
export function ChaseSceneOverlay({ active, onComplete }: { active: boolean; onComplete: () => void }) {
  return (
    <AnimatePresence>
      {active && (
        <div
          className="fixed inset-x-0 bottom-8 z-50 pointer-events-none overflow-hidden h-36"
          aria-live="polite"
        >
          <motion.div
            initial={{ x: '-30vw' }}
            animate={{ x: '115vw' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
            onAnimationComplete={onComplete}
            className="flex items-end gap-16"
          >
            {/* Clunk chasing */}
            <div className="relative bg-[#FF595E] text-white font-cartoon-display tracking-wider text-xl px-4 py-2 rounded-xl border-4 border-[#141414] shadow-comic">
              CLUNK (LEGACY MONOLITH) — "HEY! COME BACK!"
            </div>
            {/* Sound effect */}
            <div className="bg-[#FFD23F] text-[#141414] font-cartoon-display text-2xl px-3 py-1 rounded-lg border-4 border-[#141414] -rotate-6">
              BONK! ZOOM!
            </div>
            {/* Pip escaping */}
            <div className="bg-[#2EC4B6] text-[#141414] font-cartoon-display tracking-wider text-xl px-4 py-2 rounded-xl border-4 border-[#141414] shadow-comic">
              PIP — "REFACTORED YA!"
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/** 4-panel storyboard doodle SVG of the Micro-Frontend architecture */
export function StoryboardArchitecture() {
  return (
    <svg
      viewBox="0 0 840 240"
      width="840"
      height="240"
      className="w-full h-auto"
      role="img"
      aria-label="4-panel comic storyboard explaining the Micro-Frontend migration: 1 Giant Monolith, 2 Angular Module Federation Shell and Remotes, 3 Spring Boot API Layer, 4 CI/CD Cloud Launch"
    >
      {/* Panel 1 */}
      <g transform="translate(10, 12)">
        <rect width="194" height="214" rx="12" fill="#FFFBEB" stroke="#141414" strokeWidth="4" />
        <rect x="10" y="10" width="76" height="24" rx="6" fill="#FF595E" stroke="#141414" strokeWidth="2.5" />
        <text x="48" y="27" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="15" fill="#FFFFFF" letterSpacing="1">
          SCENE 1
        </text>
        <rect x="44" y="54" width="106" height="90" rx="10" fill="#FF595E" stroke="#141414" strokeWidth="4" />
        <text x="97" y="96" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="22" fill="#FFFFFF" letterSpacing="1">
          GIANT
        </text>
        <text x="97" y="122" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="22" fill="#FFD23F" letterSpacing="1">
          MONOLITH!
        </text>
        <text x="97" y="176" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="13" fontWeight="700" fill="#141414">
          Slow builds &amp; tangled code!
        </text>
        <text x="97" y="196" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="16" fill="#FF595E">
          CRASH!
        </text>
      </g>

      {/* Panel 2 */}
      <g transform="translate(218, 12)">
        <rect width="194" height="214" rx="12" fill="#FFFBEB" stroke="#141414" strokeWidth="4" />
        <rect x="10" y="10" width="76" height="24" rx="6" fill="#1982C4" stroke="#141414" strokeWidth="2.5" />
        <text x="48" y="27" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="15" fill="#FFFFFF" letterSpacing="1">
          SCENE 2
        </text>
        <rect x="24" y="48" width="146" height="32" rx="8" fill="#1982C4" stroke="#141414" strokeWidth="3" />
        <text x="97" y="69" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="13" fontWeight="700" fill="#FFFFFF">
          Angular Host Shell
        </text>
        <rect x="18" y="96" width="72" height="44" rx="8" fill="#FFD23F" stroke="#141414" strokeWidth="3" />
        <text x="54" y="122" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#141414">
          Remote A
        </text>
        <rect x="104" y="96" width="72" height="44" rx="8" fill="#2EC4B6" stroke="#141414" strokeWidth="3" />
        <text x="140" y="122" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="12" fontWeight="700" fill="#141414">
          Remote B
        </text>
        <text x="97" y="176" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="13" fontWeight="700" fill="#141414">
          Module Federation split!
        </text>
        <text x="97" y="196" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="16" fill="#1982C4">
          SNIP! ZAP!
        </text>
      </g>

      {/* Panel 3 */}
      <g transform="translate(426, 12)">
        <rect width="194" height="214" rx="12" fill="#FFFBEB" stroke="#141414" strokeWidth="4" />
        <rect x="10" y="10" width="76" height="24" rx="6" fill="#2EC4B6" stroke="#141414" strokeWidth="2.5" />
        <text x="48" y="27" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="15" fill="#141414" letterSpacing="1">
          SCENE 3
        </text>
        <rect x="26" y="58" width="142" height="82" rx="14" fill="#2EC4B6" stroke="#141414" strokeWidth="4" />
        <text x="97" y="94" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="22" fill="#141414" letterSpacing="1">
          SPRING BOOT
        </text>
        <text x="97" y="120" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="14" fontWeight="700" fill="#FFFBEB">
          Clean REST APIs
        </text>
        <text x="97" y="176" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="13" fontWeight="700" fill="#141414">
          Fast, modular backend!
        </text>
        <text x="97" y="196" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="16" fill="#2EC4B6">
          WHOOSH!
        </text>
      </g>

      {/* Panel 4 */}
      <g transform="translate(634, 12)">
        <rect width="194" height="214" rx="12" fill="#FFFBEB" stroke="#141414" strokeWidth="4" />
        <rect x="10" y="10" width="76" height="24" rx="6" fill="#FFD23F" stroke="#141414" strokeWidth="2.5" />
        <text x="48" y="27" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="15" fill="#141414" letterSpacing="1">
          SCENE 4
        </text>
        <circle cx="97" cy="100" r="44" fill="#FFD23F" stroke="#141414" strokeWidth="4" />
        <text x="97" y="95" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="20" fill="#141414">
          CI/CD +
        </text>
        <text x="97" y="118" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="20" fill="#FF595E">
          CLOUD!
        </text>
        <text x="97" y="176" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="13" fontWeight="700" fill="#141414">
          Independent deployments!
        </text>
        <text x="97" y="196" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="16" fill="#FF595E">
          TA-DA!
        </text>
      </g>
    </svg>
  );
}
