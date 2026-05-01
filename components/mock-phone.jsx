'use client';

import { motion } from 'framer-motion';
import { MapPin, Zap, Users, TrendingUp, Bell, Home, Target, FileText } from 'lucide-react';

export default function MockPhone({ className = '' }) {
  return (
    <div className={`relative mx-auto ${className}`} style={{ width: 300 }}>
      {/* Phone frame */}
      <div className="relative rounded-[2.8rem] bg-gradient-to-b from-neutral-800 to-neutral-900 p-2 shadow-[0_30px_80px_-20px_rgba(255,214,0,0.35),0_0_0_1px_rgba(255,255,255,0.05)]">
        {/* Inner screen */}
        <div className="relative rounded-[2.3rem] overflow-hidden bg-[#0a0a0a] aspect-[9/19.5]">
          {/* Dynamic island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 h-6 w-24 rounded-full bg-black" />

          {/* Status bar */}
          <div className="relative z-20 flex items-center justify-between px-5 pt-3 pb-1 text-[10px] font-semibold text-white">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span>●●●●</span>
              <span>5G</span>
              <span>🔋</span>
            </span>
          </div>

          {/* App header */}
          <div className="relative z-20 flex items-center justify-between px-4 pt-4">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="h-4 w-4 text-black" fill="currentColor" />
              </div>
              <div>
                <p className="text-[10px] text-neutral-400 leading-none">Good morning,</p>
                <p className="text-xs text-white font-semibold">Rahul 👋</p>
              </div>
            </div>
            <div className="relative">
              <Bell className="h-4 w-4 text-white" />
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary"
              />
            </div>
          </div>

          {/* Map card with animated pulse */}
          <div className="relative z-20 mx-3 mt-3 rounded-2xl overflow-hidden h-36 bg-[#0e1f1a]">
            {/* Map grid */}
            <svg viewBox="0 0 300 160" className="absolute inset-0 w-full h-full">
              <defs>
                <pattern id="mapgrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,214,0,0.08)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="300" height="160" fill="#0a1410" />
              <rect width="300" height="160" fill="url(#mapgrid)" />
              {/* Roads */}
              <path d="M0,60 Q80,40 150,80 T300,50" stroke="rgba(255,255,255,0.18)" strokeWidth="6" fill="none" strokeLinecap="round" />
              <path d="M0,120 Q100,100 180,130 T300,110" stroke="rgba(255,255,255,0.12)" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M70,0 Q90,80 80,160" stroke="rgba(255,255,255,0.1)" strokeWidth="3" fill="none" />
            </svg>
            {/* Pulse */}
            <motion.div
              animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ repeat: Infinity, duration: 2.2 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-primary/30"
            />
            <motion.div
              animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }}
              transition={{ repeat: Infinity, duration: 2.2, delay: 0.6 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-primary/40"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/60">
              <MapPin className="h-3 w-3 text-black" fill="currentColor" />
            </div>

            {/* Chip */}
            <div className="absolute top-2 left-2 px-2 py-1 rounded-md bg-black/60 backdrop-blur text-[9px] text-white flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" /> Live
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-black/60 backdrop-blur text-[9px] text-primary font-semibold">MG Road</div>
          </div>

          {/* Stat cards */}
          <div className="relative z-20 mx-3 mt-3 grid grid-cols-3 gap-2">
            {[
              { label: 'Visits', value: 12, icon: Users, color: 'text-primary' },
              { label: 'Leads', value: 7, icon: Target, color: 'text-emerald-400' },
              { label: 'Revenue', value: '₹24K', icon: TrendingUp, color: 'text-yellow-300' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-2"
              >
                <s.icon className={`h-3 w-3 ${s.color}`} />
                <p className="mt-1 text-[10px] text-neutral-400 leading-none">{s.label}</p>
                <p className="mt-0.5 text-sm font-bold text-white">{s.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Check-in button with animated sweep */}
          <div className="relative z-20 mx-3 mt-3">
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="relative w-full rounded-2xl bg-primary text-black font-bold text-sm py-3 shadow-lg shadow-primary/40 overflow-hidden"
            >
              <motion.span
                animate={{ x: ['-120%', '120%'] }}
                transition={{ repeat: Infinity, duration: 2.4, ease: 'linear' }}
                className="absolute inset-y-0 w-1/3 bg-white/30 blur-sm"
                style={{ transform: 'skewX(-20deg)' }}
              />
              <span className="relative">⚡ Check In Now</span>
            </motion.button>
          </div>

          {/* Activity list */}
          <div className="relative z-20 mx-3 mt-3 space-y-1.5">
            {[
              { t: 'Visit logged • Acme Corp', c: 'bg-emerald-400' },
              { t: 'Lead captured • Hot 🔥', c: 'bg-primary' },
            ].map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
                className="flex items-center gap-2 rounded-lg bg-white/[0.03] border border-white/[0.05] px-2 py-1.5"
              >
                <span className={`h-1.5 w-1.5 rounded-full ${a.c}`} />
                <p className="text-[10px] text-white/90 flex-1">{a.t}</p>
                <span className="text-[9px] text-neutral-500">now</span>
              </motion.div>
            ))}
          </div>

          {/* Bottom nav */}
          <div className="absolute bottom-0 inset-x-0 z-20 px-3 pb-4 pt-2">
            <div className="flex items-center justify-around rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/[0.08] py-2">
              {[Home, MapPin, Target, FileText].map((Icon, i) => (
                <Icon key={i} className={`h-4 w-4 ${i === 1 ? 'text-primary' : 'text-neutral-500'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Side buttons */}
      <div className="absolute left-[-3px] top-24 h-8 w-1 rounded-l bg-neutral-700" />
      <div className="absolute left-[-3px] top-36 h-12 w-1 rounded-l bg-neutral-700" />
      <div className="absolute right-[-3px] top-28 h-16 w-1 rounded-r bg-neutral-700" />
    </div>
  );
}
