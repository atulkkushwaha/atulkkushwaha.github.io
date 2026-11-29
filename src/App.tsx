import React, { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const LandingGate = lazy(() => import('./pages/LandingGate'));
const HeroPortfolio = lazy(() => import('./pages/HeroPortfolio'));
const CartoonPortfolio = lazy(() => import('./pages/CartoonPortfolio'));

function RouteLoader() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#060B18] text-slate-100"
      role="status"
      aria-live="polite"
    >
      <div className="text-center space-y-3">
        <div className="w-10 h-10 mx-auto rounded-full border-4 border-sky-400 border-t-transparent animate-spin" />
        <p className="font-hero-mono text-sm tracking-widest uppercase text-sky-300">
          Loading Universe…
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route path="/" element={<LandingGate />} />
        <Route path="/hero" element={<HeroPortfolio />} />
        <Route path="/cartoons" element={<CartoonPortfolio />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
