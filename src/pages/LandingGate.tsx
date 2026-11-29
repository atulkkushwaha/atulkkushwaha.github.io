import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PROFILE, ROUTE_META } from '../data/content';
import { useRouteMeta } from '../hooks/useRouteMeta';
import { useUniversePreference, UniverseChoice } from '../hooks/useUniversePreference';
import { AKMonogram, CitySkylineSignal } from '../components/illustrations/HeroIllustrations';
import { DuoComicPreview } from '../components/illustrations/CartoonIllustrations';

export default function LandingGate() {
  useRouteMeta(ROUTE_META.gate);
  const navigate = useNavigate();
  const { lastChoice, saveChoice } = useUniversePreference();

  const handleChoose = (choice: UniverseChoice) => {
    saveChoice(choice);
    navigate(choice === 'hero' ? '/hero' : '/cartoons');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#060B18] text-slate-100 bg-hud-grid relative overflow-x-hidden">
      {/* Header */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AKMonogram className="w-10 h-10 shrink-0" />
          <div>
            <p className="font-hero-display text-xl sm:text-2xl font-bold tracking-wide text-white leading-none">
              {PROFILE.name}
            </p>
            <p className="text-xs sm:text-sm text-slate-300">{PROFILE.headline}</p>
          </div>
        </div>
        <a
          href={`mailto:${PROFILE.email}`}
          className="hidden sm:inline-flex items-center gap-2 text-xs font-hero-mono uppercase tracking-wider px-3 py-1.5 rounded-full border border-slate-700 text-slate-200 hover:border-sky-400 hover:text-sky-300 transition-colors"
        >
          {PROFILE.email}
        </a>
      </header>

      {/* Main Centered Gate */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <h1 className="font-hero-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            Which universe are you from?
          </h1>
          <p className="mt-3 text-base sm:text-xl text-slate-300">
            One engineer. Two ways to meet me.
          </p>
        </motion.div>

        {/* Two Universe Cards */}
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Card A: Superhero / Sci-fi */}
          <motion.article
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-2xl border-2 border-sky-500/40 bg-[#0D1528] p-5 sm:p-6 flex flex-col justify-between transition-shadow duration-300 hover:border-sky-400 hover:shadow-[0_0_40px_rgba(56,189,248,0.35)]"
          >
            {lastChoice === 'hero' && (
              <span className="absolute -top-3 right-5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-[#060B18] text-xs font-bold shadow">
                <Sparkles className="w-3.5 h-3.5" />
                You picked this last time
              </span>
            )}

            <div>
              <div className="overflow-hidden rounded-xl border border-sky-500/30 mb-5 group-hover:border-amber-400/60 transition-colors">
                <CitySkylineSignal className="w-full h-44 sm:h-48 object-cover" />
              </div>

              <span className="inline-block font-hero-mono text-xs uppercase tracking-widest text-sky-300 mb-1">
                Superhero movies
              </span>
              <h2 className="font-hero-display text-3xl sm:text-4xl font-extrabold text-white tracking-wide">
                Heroes and sci-fi, obviously.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                A hero&apos;s origin story, mission briefings and my engineering career as a blockbuster.
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleChoose('hero')}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-400 hover:bg-amber-400 text-[#060B18] font-hero-display text-xl font-extrabold uppercase tracking-wider py-3.5 px-6 transition-colors"
            >
              Assemble
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.article>

          {/* Card B: Classic Cartoons */}
          <motion.article
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            whileHover={{ scale: 1.02, rotate: -0.7 }}
            whileTap={{ scaleX: 1.04, scaleY: 0.96 }}
            className="group relative rounded-2xl border-4 border-[#141414] bg-[#FFD23F] text-[#141414] p-5 sm:p-6 flex flex-col justify-between shadow-comic hover:shadow-comic-lg transition-all"
          >
            {lastChoice === 'cartoons' && (
              <span className="absolute -top-4 right-5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF595E] text-white border-2 border-[#141414] text-xs font-cartoon-body font-bold shadow-comic-sm">
                <Sparkles className="w-3.5 h-3.5" />
                You picked this last time
              </span>
            )}

            <div>
              <div className="overflow-hidden rounded-xl mb-5">
                <DuoComicPreview className="w-full h-44 sm:h-48" />
              </div>

              <span className="inline-block font-cartoon-body font-bold text-xs uppercase tracking-widest bg-[#141414] text-[#FFD23F] px-2.5 py-0.5 rounded-md mb-2">
                Cartoons
              </span>
              <h2 className="font-cartoon-display text-3xl sm:text-4xl tracking-wider text-[#141414]">
                Cartoons all the way.
              </h2>
              <p className="mt-2 text-sm sm:text-base font-cartoon-body font-medium text-[#141414]/90 leading-relaxed">
                A slapstick chase through my career: one episode per mission, with speech bubbles and sound effects.
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleChoose('cartoons')}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF595E] hover:bg-[#1982C4] text-white border-3 border-[#141414] font-cartoon-display text-2xl tracking-wider py-3 px-6 shadow-comic-sm transition-colors"
            >
              Roll the episode
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.article>
        </div>
      </main>

      <footer className="py-5 text-center text-xs text-slate-400">
        {PROFILE.location} · Same engineer, two completely different universes.
      </footer>
    </div>
  );
}
