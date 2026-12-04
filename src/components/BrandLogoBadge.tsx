import React from 'react';
import { BrandCatalog } from '../types/store';

interface BrandLogoBadgeProps {
  brand: BrandCatalog;
}

export const BrandLogoBadge: React.FC<BrandLogoBadgeProps> = ({ brand }) => {
  switch (brand.logoType) {
    case 'cat':
      return (
        <div className="w-28 h-14 rounded-xl bg-neutral-950 flex items-center justify-center px-3 shadow-xs border border-neutral-800 shrink-0">
          <div className="relative flex flex-col items-center leading-none">
            <span className="font-black text-2xl tracking-tight text-[#FFCD11] font-sans">
              CAT
            </span>
            <svg viewBox="0 0 24 10" className="w-6 h-2.5 -mt-1">
              <polygon points="12,1 23,10 1,10" fill="#FFCD11" />
            </svg>
          </div>
        </div>
      );

    case 'timberland':
      return (
        <div className="w-32 h-14 rounded-xl bg-neutral-950 flex items-center justify-center gap-1.5 px-2.5 shadow-xs border border-neutral-800 shrink-0">
          <svg viewBox="0 0 32 32" className="w-5 h-5 text-[#F6B519] shrink-0" fill="currentColor">
            <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="M16 6c-3 2.5-5 5.2-5 8 0 1.4.8 2.6 2 3.2-1.5.5-2.5 1.8-2.5 3.3 0 1.9 1.6 3.5 3.5 3.5h1v3h2v-3h1c1.9 0 3.5-1.6 3.5-3.5 0-1.5-1-2.8-2.5-3.3 1.2-.6 2-1.8 2-3.2 0-2.8-2-5.5-5-8z" />
          </svg>
          <span className="font-extrabold text-[13px] tracking-tight text-[#F6B519] whitespace-nowrap">
            Timberland
          </span>
        </div>
      );

    case 'givenchy':
      return (
        <div className="w-28 h-14 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center px-2.5 shadow-xs shrink-0">
          <span className="font-serif font-bold text-[12px] tracking-[0.14em] text-slate-900 uppercase leading-none">
            GIVENCHY
          </span>
          <span className="text-[8px] tracking-[0.28em] text-slate-500 uppercase mt-1 leading-none">
            PARIS
          </span>
        </div>
      );

    case 'salomon':
      return (
        <div className="w-34 h-14 rounded-xl bg-white border border-slate-200 flex items-center justify-center gap-2 px-2.5 shadow-xs shrink-0">
          <div className="w-6 h-6 rounded-md bg-[#0077C8] text-white font-black text-sm flex items-center justify-center shrink-0">
            S
          </div>
          <span className="font-black text-[13px] tracking-wide text-slate-900 uppercase whitespace-nowrap">
            SALOMON
          </span>
        </div>
      );

    case 'acg':
      return (
        <div className="w-34 h-14 rounded-xl bg-neutral-950 flex items-center justify-center gap-2 px-2.5 shadow-xs border border-neutral-800 shrink-0">
          <div className="w-7 h-7 rounded-md bg-neutral-900 border border-neutral-700 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 28 24" className="w-5 h-5">
              <polygon points="14,2 26,22 2,22" fill="#E8DFCA" stroke="#FF6B2B" strokeWidth="1.8" />
              <text x="14" y="18" textAnchor="middle" fontSize="8" fontWeight="900" fill="#171717">
                CG
              </text>
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-[11px] tracking-wider text-white uppercase">
              NIKE ACG
            </span>
            <span className="text-[7px] tracking-widest text-neutral-400 uppercase mt-0.5">
              ALL CONDITIONS
            </span>
          </div>
        </div>
      );

    case 'oncloud':
      return (
        <div className="w-36 h-14 rounded-xl bg-neutral-950 flex items-center justify-center gap-2 px-2.5 shadow-xs border border-neutral-800 shrink-0">
          <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center shrink-0">
            <span className="font-black text-xs text-white leading-none">g</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-extrabold text-[12px] text-white whitespace-nowrap">
              On Cloud
            </span>
            <span className="text-[8px] font-bold tracking-[0.14em] text-neutral-400 uppercase mt-0.5">
              TRIPLE A
            </span>
          </div>
        </div>
      );

    case 'clk':
      return (
        <div className="w-34 h-14 rounded-xl bg-white border border-slate-200 flex items-center justify-center gap-2 px-3 shadow-xs shrink-0">
          <div className="w-7 h-7 rounded-full bg-orange-500 text-white font-black text-xs flex items-center justify-center shrink-0">
            CLK
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-[13px] tracking-tight text-slate-900 whitespace-nowrap">
              CLK Tech
            </span>
            <span className="text-[8px] font-bold tracking-wider text-orange-600 uppercase mt-0.5">
              VIVE EL FUTURO
            </span>
          </div>
        </div>
      );

    case 'bellaliss':
      return (
        <div className="w-36 h-14 rounded-xl bg-neutral-950 border border-amber-500/40 flex items-center justify-center gap-2 px-3 shadow-xs shrink-0">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-neutral-950 font-black text-xs flex items-center justify-center shrink-0">
            BL
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif italic font-extrabold text-[14px] tracking-tight text-white whitespace-nowrap">
              BellaLiss
            </span>
            <span className="text-[7px] font-bold tracking-[0.16em] text-amber-400 uppercase mt-0.5">
              PROFESSIONAL
            </span>
          </div>
        </div>
      );

    case 'barberia':
      return (
        <div className="w-38 h-14 rounded-xl bg-white border border-slate-200 flex items-center justify-center gap-2 px-3 shadow-xs shrink-0">
          <div className="w-7 h-7 rounded-lg bg-red-600 text-white font-black text-xs flex items-center justify-center shrink-0">
            W
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-[11px] tracking-wide text-slate-900 uppercase whitespace-nowrap">
              WMARK · KEMEI · VGR
            </span>
            <span className="text-[7px] font-bold tracking-[0.14em] text-red-600 uppercase mt-0.5">
              BARBER PRO & WAHL
            </span>
          </div>
        </div>
      );

    case 'wecome':
      return (
        <div className="w-38 h-14 rounded-xl bg-slate-950 border border-emerald-500/40 flex items-center justify-center gap-2 px-3 shadow-xs shrink-0">
          <div className="w-7 h-7 rounded-lg bg-emerald-500 text-white font-black text-xs flex items-center justify-center shrink-0">
            W
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-[12px] tracking-tight text-white whitespace-nowrap">
              WECOME · LED
            </span>
            <span className="text-[7px] font-bold tracking-[0.12em] text-emerald-400 uppercase mt-0.5">
              GADGETS & CABLES
            </span>
          </div>
        </div>
      );

    case 'audio':
      return (
        <div className="w-38 h-14 rounded-xl bg-neutral-950 border border-orange-500/40 flex items-center justify-center gap-2 px-3 shadow-xs shrink-0">
          <div className="w-7 h-7 rounded-lg bg-orange-500 text-white font-black text-xs flex items-center justify-center shrink-0">
            AP
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-[12px] tracking-tight text-white whitespace-nowrap">
              AUDIO PRO
            </span>
            <span className="text-[7px] font-bold tracking-[0.12em] text-orange-400 uppercase mt-0.5">
              JBL · MICRÓFONOS
            </span>
          </div>
        </div>
      );

    case 'smartwatch':
      return (
        <div className="w-38 h-14 rounded-xl bg-neutral-950 border border-sky-500/40 flex items-center justify-center gap-2 px-3 shadow-xs shrink-0">
          <div className="w-7 h-7 rounded-full bg-sky-500 text-white font-black text-xs flex items-center justify-center shrink-0">
            SW
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-extrabold text-[12px] tracking-tight text-white whitespace-nowrap">
              SmartWatch
            </span>
            <span className="text-[7px] font-bold tracking-[0.14em] text-sky-400 uppercase mt-0.5">
              AMOLED & COMBOS
            </span>
          </div>
        </div>
      );

    case 'hogar':
      return (
        <div className="w-38 h-14 rounded-xl bg-indigo-950 border border-indigo-400/40 flex items-center justify-center gap-2 px-3 shadow-xs shrink-0">
          <div className="w-7 h-7 rounded-lg bg-indigo-500 text-white font-black text-xs flex items-center justify-center shrink-0">
            HG
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-extrabold text-[12px] tracking-tight text-white whitespace-nowrap">
              Hogar & Deco
            </span>
            <span className="text-[7px] font-bold tracking-[0.12em] text-indigo-300 uppercase mt-0.5">
              PROYECTORES & LED
            </span>
          </div>
        </div>
      );

    case 'maquillaje':
      return (
        <div className="w-38 h-14 rounded-xl bg-rose-950 border border-rose-400/40 flex items-center justify-center gap-2 px-3 shadow-xs shrink-0">
          <div className="w-7 h-7 rounded-full bg-rose-500 text-white font-black text-xs flex items-center justify-center shrink-0">
            MK
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif italic font-extrabold text-[13px] tracking-tight text-white whitespace-nowrap">
              Makeup Pro
            </span>
            <span className="text-[7px] font-bold tracking-[0.14em] text-rose-300 uppercase mt-0.5">
              SKINCARE & MALETAS
            </span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-32 h-14 rounded-xl bg-slate-900 flex items-center justify-center gap-2 px-3 shadow-xs border border-slate-800 shrink-0">
          <span className="w-6 h-6 rounded-lg bg-emerald-500 text-white font-black text-xs flex items-center justify-center shrink-0 uppercase">
            {brand.name.slice(0, 2)}
          </span>
          <span className="font-extrabold text-xs text-white truncate max-w-[76px]">
            {brand.name}
          </span>
        </div>
      );
  }
};
