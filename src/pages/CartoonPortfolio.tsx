import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Award,
  Download,
  ExternalLink,
  Film,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  Star,
  Tv,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  FLAGSHIP_ARCHITECTURE,
  HIGHLIGHTS,
  PROFILE,
  ROUTE_META,
  SKILL_GROUPS,
  VALUE_PILLARS,
} from '../data/content';
import { useRouteMeta } from '../hooks/useRouteMeta';
import {
  ChaseSceneOverlay,
  PipMascot,
  StoryboardArchitecture,
} from '../components/illustrations/CartoonIllustrations';

export default function CartoonPortfolio() {
  useRouteMeta(ROUTE_META.cartoons);
  const prefersReducedMotion = useReducedMotion();

  const [showTitleCard, setShowTitleCard] = useState(!prefersReducedMotion);
  const [chaseActive, setChaseActive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setShowTitleCard(false);
      return;
    }
    if (!showTitleCard) return;
    const t = setTimeout(() => setShowTitleCard(false), 2600);
    return () => clearTimeout(t);
  }, [showTitleCard, prefersReducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showTitleCard) setShowTitleCard(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showTitleCard]);

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#141414] bg-film-grain font-cartoon-body selection:bg-[#FFD23F] selection:text-[#141414]">
      {/* Skippable "Now Playing" Circular Iris-In Title Card */}
      <AnimatePresence>
        {showTitleCard && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            animate={{ clipPath: 'circle(120% at 50% 50%)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFD23F] p-6 text-center bg-halftone-comic"
            role="dialog"
            aria-label="Cartoon Now Playing title card"
          >
            <div className="max-w-2xl rounded-3xl bg-[#FFFBEB] border-4 border-[#141414] p-8 sm:p-12 shadow-comic-lg space-y-4">
              <span className="inline-block px-4 py-1 rounded-full bg-[#FF595E] text-white border-3 border-[#141414] font-cartoon-display text-xl tracking-widest">
                NOW PLAYING!
              </span>
              <h1 className="font-cartoon-display text-5xl sm:text-7xl tracking-wider text-[#141414]">
                {PROFILE.name}
              </h1>
              <p className="font-bold text-lg sm:text-xl text-[#1982C4]">
                Starring Pip the Architect Mouse vs. Clunk the Legacy Monolith!
              </p>
              <button
                type="button"
                onClick={() => setShowTitleCard(false)}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#141414] text-[#FFD23F] font-cartoon-display text-xl tracking-wider hover:bg-[#1982C4] hover:text-white transition-colors"
              >
                Skip Title Card [ESC]
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Comic Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#FFD23F] border-b-4 border-[#141414]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-[#FF595E] text-white border-3 border-[#141414] shadow-comic-sm flex items-center justify-center font-cartoon-display text-2xl shrink-0">
              {PROFILE.monogram}
            </span>
            <span className="font-cartoon-display text-xl sm:text-2xl tracking-wider text-[#141414] truncate">
              {PROFILE.name}
            </span>
          </div>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 text-sm font-bold text-[#141414]">
            <a href="#meet-hero" className="hover:text-[#FF595E]">Hero</a>
            <a href="#power-ups" className="hover:text-[#FF595E]">Power-Ups</a>
            <a href="#character-sheet" className="hover:text-[#FF595E]">Skills</a>
            <a href="#episodes" className="hover:text-[#FF595E]">Episodes</a>
            <a href="#storyboard" className="hover:text-[#FF595E]">Storyboard</a>
            <a href="#credits" className="hover:text-[#FF595E]">Credits</a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PROFILE.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2EC4B6] hover:bg-[#1982C4] hover:text-white text-[#141414] border-2 border-[#141414] shadow-comic-sm font-bold text-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download resume (PDF)</span>
              <span className="sm:hidden">Resume</span>
            </a>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFBEB] hover:bg-[#FF595E] hover:text-white text-[#141414] border-2 border-[#141414] shadow-comic-sm font-bold text-xs transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Switch universe</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
        {/* 1. Meet the Hero */}
        <section
          id="meet-hero"
          className="rounded-3xl bg-[#FFFBEB] border-4 border-[#141414] shadow-comic-lg p-6 sm:p-10 bg-halftone-comic"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF595E] text-white border-2 border-[#141414] font-bold text-xs uppercase tracking-wider">
                <Tv className="w-3.5 h-3.5" />
                Season 14+ · Outsmarting Legacy Monoliths!
              </div>

              <h1 className="font-cartoon-display text-4xl sm:text-6xl tracking-wider text-[#141414] leading-none">
                {PROFILE.name}
              </h1>
              <p className="text-lg sm:text-xl font-bold text-[#1982C4]">{PROFILE.headline}</p>

              {/* Speech bubble greeting */}
              <div className="relative rounded-2xl bg-white border-3 border-[#141414] p-4 shadow-comic-sm">
                <p className="text-sm sm:text-base font-medium leading-relaxed text-[#141414]">
                  &ldquo;Howdy! I&apos;m Pip—and this is Atul&apos;s story! {PROFILE.executiveProfile}&rdquo;
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm font-bold pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#FF595E]" />
                  {PROFILE.location}
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 text-[#1982C4] hover:text-[#FF595E] underline"
                >
                  <Mail className="w-4 h-4" />
                  {PROFILE.email}
                </a>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {HIGHLIGHTS.map((h) => (
                  <span
                    key={h}
                    className="px-3 py-1 rounded-full bg-[#FFD23F] border-2 border-[#141414] text-xs font-bold"
                  >
                    ★ {h}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#1982C4]/15 border-3 border-[#141414]">
              <PipMascot onClick={() => setChaseActive(true)} />
              <p className="mt-3 text-center text-xs font-bold text-[#141414]/80">
                Original Mascot: Pip the Architect Mouse
              </p>
            </div>
          </div>
        </section>

        {/* 2. Power-Ups (6 Value Pillars) */}
        <section id="power-ups" aria-labelledby="power-ups-heading" className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-lg bg-[#FF595E] text-white border-3 border-[#141414] font-cartoon-display text-2xl -rotate-3">
              POW!
            </span>
            <h2 id="power-ups-heading" className="font-cartoon-display text-4xl sm:text-5xl tracking-wider text-[#141414]">
              Power-Ups
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUE_PILLARS.map((pillar) => (
              <motion.div
                key={pillar.id}
                whileHover={{ y: -6, rotate: -1 }}
                whileTap={{ scaleX: 1.04, scaleY: 0.95 }}
                className="relative rounded-2xl bg-white border-4 border-[#141414] shadow-comic p-5"
              >
                <span
                  style={{ backgroundColor: pillar.cartoonAccent }}
                  className="inline-block px-3 py-0.5 rounded-lg border-2 border-[#141414] font-cartoon-display text-lg tracking-wider text-[#141414] -rotate-3 mb-2"
                >
                  {pillar.cartoonSfx}
                </span>
                <h3 className="font-cartoon-display text-2xl tracking-wide text-[#141414]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#141414]/85 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3. Character Sheet (Grouped Skills) */}
        <section id="character-sheet" aria-labelledby="char-sheet-heading" className="space-y-6">
          <div className="flex items-center gap-3">
            <Star className="w-8 h-8 text-[#FF595E] fill-[#FFD23F]" />
            <h2 id="char-sheet-heading" className="font-cartoon-display text-4xl sm:text-5xl tracking-wider text-[#141414]">
              Character Sheet
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl bg-white border-4 border-[#141414] shadow-comic p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-cartoon-display text-2xl tracking-wide text-[#1982C4]">
                    {group.category}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFD23F] border-2 border-[#141414] text-xs font-bold">
                    LVL {group.powerLevel}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-xl bg-[#FFFBEB] border-2 border-[#141414] text-xs font-bold text-[#141414]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Episode Guide (9 Experience Entries) */}
        <section id="episodes" aria-labelledby="episodes-heading" className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <Film className="w-8 h-8 text-[#1982C4]" />
              <h2 id="episodes-heading" className="font-cartoon-display text-4xl sm:text-5xl tracking-wider text-[#141414]">
                Episode Guide
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#FFD23F] border-2 border-[#141414] text-xs font-bold">
              9 Action-Packed Episodes · Client Names Anonymized
            </span>
          </div>

          <ol className="space-y-5">
            {EXPERIENCE.map((exp) => (
              <li
                key={exp.id}
                className="rounded-2xl bg-white border-4 border-[#141414] shadow-comic p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-0.5 rounded-lg bg-[#FF595E] text-white border-2 border-[#141414] font-cartoon-display text-lg tracking-wider">
                      {exp.episodeNumber}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-lg bg-[#2EC4B6] text-[#141414] border-2 border-[#141414] text-xs font-bold">
                      {exp.employer}
                    </span>
                    <span className="text-xs font-bold text-[#141414]/70">{exp.period}</span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FFFBEB] border-2 border-[#141414]">
                    {exp.clientLabel}
                  </span>
                </div>

                <h3 className="font-cartoon-display text-2xl sm:text-3xl tracking-wide text-[#141414]">
                  &ldquo;{exp.episodeTitle}&rdquo;
                </h3>
                <p className="text-sm font-bold text-[#1982C4] mt-0.5">{exp.role}</p>

                <p className="mt-2 px-3 py-2 rounded-xl bg-[#FFD23F]/40 border-2 border-[#141414] text-sm font-bold italic">
                  Plot: {exp.episodePlot}
                </p>

                <p className="mt-2.5 text-sm sm:text-base text-[#141414]/90 leading-relaxed">
                  {exp.summary}
                </p>

                <div className="flex flex-wrap gap-2 mt-3">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-[#FFFBEB] border-2 border-[#141414] text-xs font-bold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. Behind the Scenes (Storyboard Doodle Architecture) */}
        <section id="storyboard" aria-labelledby="storyboard-heading" className="space-y-5">
          <div>
            <span className="inline-block px-3 py-0.5 rounded-lg bg-[#2EC4B6] border-2 border-[#141414] text-xs font-bold uppercase tracking-wider mb-1">
              Animator&apos;s Storyboard
            </span>
            <h2 id="storyboard-heading" className="font-cartoon-display text-4xl sm:text-5xl tracking-wider text-[#141414]">
              Behind the Scenes
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#141414]/85">
              How we turned a giant legacy monolith into snappy Micro-Frontends ({FLAGSHIP_ARCHITECTURE.subtitle}).
            </p>
          </div>

          <div className="rounded-3xl bg-[#FFD23F] border-4 border-[#141414] shadow-comic-lg p-4 sm:p-6">
            <StoryboardArchitecture />
          </div>
        </section>

        {/* 6 & 7. Trophy Shelf & School Days */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <section aria-labelledby="trophy-heading" className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 text-[#FF595E]" />
              <h2 id="trophy-heading" className="font-cartoon-display text-4xl tracking-wider text-[#141414]">
                Trophy Shelf
              </h2>
            </div>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="rounded-2xl bg-white border-3 border-[#141414] shadow-comic-sm px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <div>
                    <p className="font-bold text-sm sm:text-base text-[#141414]">{cert.title}</p>
                    <p className="text-xs font-medium text-[#141414]/70">{cert.issuer}</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFD23F] border-2 border-[#141414] text-xs font-bold shrink-0 w-fit">
                    {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="school-heading" className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-[#1982C4]" />
              <h2 id="school-heading" className="font-cartoon-display text-4xl tracking-wider text-[#141414]">
                School Days
              </h2>
            </div>
            <ul className="space-y-4">
              {EDUCATION.map((edu) => (
                <li
                  key={edu.degree}
                  className="rounded-2xl bg-[#2EC4B6]/25 border-4 border-[#141414] shadow-comic p-5 space-y-1"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-white border-2 border-[#141414] text-xs font-bold">
                    {edu.period}
                  </span>
                  <h3 className="font-cartoon-display text-2xl tracking-wide text-[#141414]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-bold text-[#141414]/85">{edu.institution}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* 8. Credits Roll (Contact) */}
        <section
          id="credits"
          aria-labelledby="credits-heading"
          className="rounded-3xl bg-[#141414] text-[#FFFBEB] border-4 border-[#141414] shadow-comic-lg p-8 sm:p-12 text-center space-y-5"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#FFD23F] text-[#141414] font-cartoon-display text-xl tracking-widest">
            TUNE IN NEXT SPRINT!
          </span>
          <h2 id="credits-heading" className="font-cartoon-display text-4xl sm:text-6xl tracking-wider text-[#FFD23F]">
            Credits Roll
          </h2>
          <div className="max-w-md mx-auto space-y-1 text-sm sm:text-base text-[#FFFBEB]/90">
            <p><strong>Directed &amp; Architected by:</strong> {PROFILE.name}</p>
            <p><strong>Produced in:</strong> {PROFILE.location}</p>
            <p><strong>Starring:</strong> Pip the Architect Mouse &amp; Clunk the Monolith</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF595E] hover:bg-[#FFD23F] hover:text-[#141414] text-white border-2 border-white font-cartoon-display text-2xl tracking-wider transition-colors"
            >
              <Mail className="w-5 h-5" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1982C4] hover:bg-[#2EC4B6] hover:text-[#141414] text-white border-2 border-white font-bold text-sm transition-colors"
            >
              LinkedIn <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFFBEB] hover:bg-[#FFD23F] text-[#141414] border-2 border-white font-bold text-sm transition-colors"
            >
              GitHub <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t-4 border-[#141414] bg-[#FFD23F] py-5 text-center text-xs font-bold text-[#141414]">
        {PROFILE.name} · {PROFILE.location} ·{' '}
        <Link to="/hero" className="underline hover:text-[#FF595E]">
          Switch to the Superhero Universe →
        </Link>
      </footer>

      <ChaseSceneOverlay active={chaseActive} onComplete={() => setChaseActive(false)} />
    </div>
  );
}
