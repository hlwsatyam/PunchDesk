'use client';

import { motion } from 'framer-motion';
import { MapPin, TrendingUp, Users, Target, Bell, Search, Zap, Home, BarChart3, Settings } from 'lucide-react';

export default function MockDashboard({ className = '' }) {
  const bars = [40, 65, 48, 82, 55, 90, 72];
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className={`relative ${className}`}>
      {/* Laptop / window frame */}
      <div className="relative rounded-2xl bg-gradient-to-b from-neutral-800 to-neutral-900 p-2 shadow-[0_40px_100px_-20px_rgba(255,214,0,0.3),0_0_0_1px_rgba(255,255,255,0.05)]">
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-3 py-2">
          <span className="h-3 w-3 rounded-full bg-red-500/90" />
          <span className="h-3 w-3 rounded-full bg-yellow-500/90" />
          <span className="h-3 w-3 rounded-full bg-green-500/90" />
          <div className="flex-1 flex justify-center">
            <div className="px-3 py-0.5 rounded-md bg-black/50 text-[10px] text-neutral-400 border border-white/5">app.punchdesk.tech/dashboard</div>
          </div>
        </div>

        {/* Dashboard screen */}
        <div className="rounded-xl overflow-hidden bg-[#070707] flex" style={{ minHeight: 420 }}>
          {/* Sidebar */}
          <div className="w-14 md:w-44 border-r border-white/[0.05] bg-black/40 p-3 flex flex-col gap-1">
            <div className="flex items-center gap-2 px-1 pb-3 mb-2 border-b border-white/[0.05]">
              <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                <Zap className="h-4 w-4 text-black" fill="currentColor" />
              </div>
              <span className="text-xs font-bold text-white hidden md:inline">PunchDesk</span>
            </div>
            {[
              { icon: Home, label: 'Dashboard', active: true },
              { icon: MapPin, label: 'Live Map' },
              { icon: Users, label: 'Team' },
              { icon: Target, label: 'Leads' },
              { icon: BarChart3, label: 'Reports' },
              { icon: Settings, label: 'Settings' },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-[11px] ${
                  item.active ? 'bg-primary/10 text-primary' : 'text-neutral-400'
                }`}
              >
                <item.icon className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="hidden md:inline">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Main */}
          <div className="flex-1 p-4 overflow-hidden">
            {/* Top bar */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-neutral-500">Monday, 15 June</p>
                <h3 className="text-sm md:text-base font-bold text-white">Field Operations ⚡</h3>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden md:flex items-center gap-2 px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-[10px] text-neutral-400">
                  <Search className="h-3 w-3" /> Search…
                </div>
                <div className="relative">
                  <Bell className="h-4 w-4 text-neutral-400" />
                  <span className="absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                </div>
                <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary to-amber-500" />
              </div>
            </div>

            {/* KPI row */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {[
                { label: 'Active reps', value: '124', delta: '+12%', icon: Users },
                { label: 'Visits today', value: '1,284', delta: '+34%', icon: MapPin },
                { label: 'Leads', value: '87', delta: '+21%', icon: Target },
                { label: 'Revenue', value: '₹2.4L', delta: '+18%', icon: TrendingUp },
              ].map((k, i) => (
                <motion.div
                  key={k.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2"
                >
                  <div className="flex items-center justify-between">
                    <k.icon className="h-3 w-3 text-primary" />
                    <span className="text-[9px] text-emerald-400 font-semibold">{k.delta}</span>
                  </div>
                  <p className="mt-1 text-[9px] text-neutral-500 leading-none">{k.label}</p>
                  <p className="mt-0.5 text-sm md:text-base font-bold text-white">{k.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Chart + Map row */}
            <div className="mt-3 grid grid-cols-5 gap-2">
              {/* Chart */}
              <div className="col-span-3 rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold text-white">Weekly visits</p>
                  <span className="text-[9px] text-neutral-500">Last 7 days</span>
                </div>
                <div className="mt-2 flex items-end gap-1.5 h-20">
                  {bars.map((b, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${b}%` }}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: 'easeOut' }}
                      className={`flex-1 rounded-t ${i === 5 ? 'bg-primary' : 'bg-primary/30'}`}
                    />
                  ))}
                </div>
                <div className="mt-1 flex gap-1.5">
                  {days.map((d, i) => (
                    <span key={i} className="flex-1 text-center text-[8px] text-neutral-500">{d}</span>
                  ))}
                </div>
              </div>

              {/* Mini map */}
              <div className="col-span-2 rounded-lg bg-[#0a1410] border border-white/[0.06] p-2 relative overflow-hidden">
                <p className="text-[10px] font-semibold text-white mb-1">Live team</p>
                <svg viewBox="0 0 200 130" className="w-full h-28">
                  <defs>
                    <pattern id="dashgrid" width="16" height="16" patternUnits="userSpaceOnUse">
                      <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(255,214,0,0.08)" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="200" height="130" fill="url(#dashgrid)" />
                  <path d="M0,50 Q60,30 120,60 T200,45" stroke="rgba(255,255,255,0.15)" strokeWidth="3" fill="none" />
                  <path d="M0,100 Q80,80 140,110 T200,95" stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none" />
                  {[[40,40],[100,70],[150,50],[70,95],[160,100]].map(([cx,cy],i)=>(
                    <g key={i}>
                      <circle cx={cx} cy={cy} r="3" fill="#FFD600">
                        <animate attributeName="r" values="3;7;3" dur="2s" begin={`${i*0.3}s`} repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;0.3;1" dur="2s" begin={`${i*0.3}s`} repeatCount="indefinite" />
                      </circle>
                      <circle cx={cx} cy={cy} r="2" fill="#FFD600" />
                    </g>
                  ))}
                </svg>
                <div className="absolute bottom-2 left-2 flex items-center gap-1 text-[9px] text-neutral-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" /> 5 reps on field
                </div>
              </div>
            </div>

            {/* Activity ticker */}
            <div className="mt-3 rounded-lg bg-white/[0.03] border border-white/[0.06] p-2">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold text-white">Recent activity</p>
                <span className="text-[9px] text-primary">View all</span>
              </div>
              <div className="mt-1.5 space-y-1">
                {[
                  { t: 'Priya checked in at Indiranagar Outlet', c: 'bg-emerald-400' },
                  { t: 'New hot lead captured — Acme Corp', c: 'bg-primary' },
                  { t: 'Daily report submitted by Karan', c: 'bg-blue-400' },
                ].map((a, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="flex items-center gap-2 text-[10px]"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${a.c}`} />
                    <p className="text-neutral-300 flex-1">{a.t}</p>
                    <span className="text-neutral-600">now</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
