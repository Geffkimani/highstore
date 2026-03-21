'use client';

import { useState, useEffect } from 'react';
import { ShieldCheck, AlertCircle } from 'lucide-react';

export default function AgeVerification() {
  // Initialize as null to avoid SSR mismatch, then set in useEffect
  const [isVerified, setIsVerified] = useState<boolean>(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const verified = localStorage.getItem('age-verified');
    if (verified !== 'true') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowModal(true);
      setIsVerified(false);
    }
  }, []);

  const handleVerify = () => {
    localStorage.setItem('age-verified', 'true');
    setIsVerified(true);
    setShowModal(false);
  };

  const handleReject = () => {
    window.location.href = 'https://www.google.com';
  };

  if (isVerified || !showModal) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-zinc-950 flex items-center justify-center p-6 backdrop-blur-xl bg-opacity-95">
      <div className="max-w-md w-full bg-zinc-900 border border-emerald-500/30 rounded-[40px] p-8 md:p-12 text-center space-y-8 shadow-2xl shadow-emerald-500/10">
        <div className="inline-flex p-4 bg-emerald-500/10 rounded-full">
          <ShieldCheck className="w-12 h-12 text-emerald-500" />
        </div>
        
        <div className="space-y-3">
          <h2 className="text-3xl font-black tracking-tighter text-zinc-50 uppercase italic leading-none">
            Hold Up, <br />
            <span className="text-emerald-500 italic">Chef.</span>
          </h2>
          <p className="text-zinc-400 text-sm font-medium leading-relaxed">
            You must be at least 18 years old to enter HighStore. By entering, you agree to our terms of being awesome and legal.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <button
            onClick={handleVerify}
            className="w-full py-5 bg-emerald-500 text-black font-black text-lg rounded-2xl hover:bg-emerald-400 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]"
          >
            I AM 18+ YEARS OLD
          </button>
          <button
            onClick={handleReject}
            className="w-full py-4 bg-zinc-800 text-zinc-400 font-bold text-sm rounded-2xl hover:bg-zinc-700 transition-all"
          >
            I&apos;M NOT 18 YET
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-600 font-bold uppercase tracking-widest pt-4">
          <AlertCircle className="w-3 h-3" />
          <span>Legally Required Verification</span>
        </div>
      </div>
    </div>
  );
}
