'use client';

import { motion } from 'framer-motion';
import {
  MapPin, Zap, Target, Calendar, BarChart3, Bell, Check, FileText, Home,
  TrendingUp, Star, Clock, Plane,
} from 'lucide-react';

// Tiny phone frame
function MiniPhone({ children, accent = '#FFD600' }) {
  return (
    <div className="relative flex-shrink-0" style={{ width: 170 }}>
      <div
        className="relative rounded-[1.8rem] bg-gradient-to-b from-neutral-800 to-neutral-900 p-[5px]"
        style={{ boxShadow: `0 20px 50px -15px ${accent}44, 0 0 0 1px rgba(255,255,255,0.05)` }}
      >
        <div className="relative rounded-[1.55rem] overflow-hidden bg-[#070707] aspect-[9/19.5]">
          <div className="absolute top-1 left-1/2 -translate-x-1/2 z-30 h-3 w-12 rounded-full bg-black" />
          <div className="relative z-20 flex items-center justify-between px-3 pt-1.5 pb-0.5 text-[7px] font-semibold text-white">
            <span>9:41</span>
            <span>●●● 5G</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

// 1. Dashboard mini
function MiniDashboard() {
  return (
    <>
      <div className="relative z-20 px-2.5 pt-2 flex items-center gap-1.5">
        <div className="h-4 w-4 rounded-md bg-primary flex items-center justify-center">
          <Zap className="h-2 w-2 text-black" fill="currentColor" />
        </div>
        <p className="text-[7px] text-white font-bold">Rahul 👋</p>
        <Bell className="h-2.5 w-2.5 text-white ml-auto" />
      </div>
      <div className="relative z-20 mx-2 mt-1.5 rounded-lg bg-gradient-to-br from-primary to-amber-500 p-1.5 text-black">
        <p className="text-[6px] font-semibold opacity-80">Today's target</p>
        <p className="text-xs font-bold">₹50,000</p>
        <div className="mt-0.5 h-0.5 rounded-full bg-black/20 overflow-hidden">
          <div className="h-full w-[72%] bg-black rounded-full" />
        </div>
      </div>
      <div className="relative z-20 mx-2 mt-1 grid grid-cols-2 gap-1">
        {[{ l: 'Visits', v: 12 }, { l: 'Leads', v: 7 }].map((s, i) => (
          <div key={i} className="rounded-md bg-white/5 border border-white/5 p-1">
            <p className="text-[6px] text-neutral-500">{s.l}</p>
            <p className="text-[10px] font-bold text-white">{s.v}</p>
          </div>
        ))}
      </div>
      <div className="relative z-20 mx-2 mt-1.5 rounded-md bg-[#0a1410] overflow-hidden h-10 flex items-center justify-center">
        <svg viewBox="0 0 100 40" className="w-full h-full">
          <path d="M0,20 Q25,8 50,22 T100,15" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" />
          <circle cx="50" cy="21" r="2" fill="#FFD600">
            <animate attributeName="r" values="2;4;2" dur="1.8s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
      <div className="relative z-20 mx-2 mt-1.5">
        <div className="w-full rounded-md bg-primary text-black text-[8px] font-bold py-1.5 text-center">⚡ Check In</div>
      </div>
    </>
  );
}

// 2. Create Lead mini
function MiniLead() {
  return (
    <>
      <div className="relative z-20 px-2.5 pt-2">
        <p className="text-[8px] font-bold text-white">New Lead</p>
      </div>
      <div className="relative z-20 mx-2 mt-1.5 space-y-1">
        <div className="rounded-md bg-white/5 border border-white/5 p-1.5">
          <p className="text-[6px] text-neutral-500">Company</p>
          <p className="text-[8px] text-white font-semibold">Acme Corp</p>
        </div>
        <div className="rounded-md bg-white/5 border border-white/5 p-1.5">
          <p className="text-[6px] text-neutral-500">Contact</p>
          <p className="text-[8px] text-white">Priya Sharma</p>
        </div>
        <div className="rounded-md bg-white/5 border border-white/5 p-1.5">
          <p className="text-[6px] text-neutral-500">Score</p>
          <div className="flex items-center gap-0.5 mt-0.5">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} className={`h-2 w-2 ${i <= 4 ? 'text-primary' : 'text-neutral-700'}`} fill={i <= 4 ? 'currentColor' : 'none'} />
            ))}
            <span className="ml-auto text-[7px] text-primary font-bold">🔥 HOT</span>
          </div>
        </div>
        <div className="rounded-md bg-gradient-to-br from-primary/20 to-transparent border border-primary/20 p-1.5">
          <p className="text-[6px] text-primary">Deal value</p>
          <p className="text-sm text-white font-bold">₹2.4L</p>
        </div>
      </div>
      <div className="relative z-20 mx-2 mt-1.5">
        <div className="w-full rounded-md bg-primary text-black text-[8px] font-bold py-1.5 text-center">Save Lead</div>
      </div>
    </>
  );
}

// 3. Live Tracking mini
function MiniTracking() {
  return (
    <>
      <div className="relative z-20 px-2.5 pt-2">
        <p className="text-[8px] font-bold text-white">Live Team</p>
      </div>
      <div className="relative z-20 mx-2 mt-1.5 rounded-md overflow-hidden h-20 bg-[#0a1410] relative">
        <svg viewBox="0 0 150 80" className="absolute inset-0 w-full h-full">
          <path d="M0,30 Q40,18 80,35 T150,25" stroke="rgba(255,255,255,0.25)" strokeWidth="2" fill="none" />
          <path d="M0,55 Q50,48 90,60 T150,55" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" />
          {[[30, 25, '#34d399'], [75, 42, '#FFD600'], [115, 55, '#60a5fa']].map(([x, y, c], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="3" fill={c}>
                <animate attributeName="r" values="3;6;3" dur="2s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.3;1" dur="2s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
              </circle>
              <circle cx={x} cy={y} r="1.5" fill={c} />
            </g>
          ))}
        </svg>
        <div className="absolute top-0.5 left-0.5 px-1 py-0.5 rounded bg-black/70 text-[6px] text-white flex items-center gap-0.5">
          <span className="h-0.5 w-0.5 rounded-full bg-green-400" /> LIVE
        </div>
      </div>
      <div className="relative z-20 mx-2 mt-1 space-y-0.5">
        {[{ n: 'Priya', d: '2.1km', c: 'bg-emerald-400' }, { n: 'Karan', d: '5.4km', c: 'bg-primary' }, { n: 'Neha', d: '8.7km', c: 'bg-blue-400' }].map((r, i) => (
          <div key={i} className="flex items-center gap-1 rounded bg-white/5 border border-white/5 px-1 py-0.5">
            <span className={`h-1 w-1 rounded-full ${r.c}`} />
            <p className="text-[7px] text-white flex-1">{r.n}</p>
            <span className="text-[6px] text-primary font-bold">{r.d}</span>
          </div>
        ))}
      </div>
    </>
  );
}

// 4. Leave Calendar mini
function MiniLeave() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  return (
    <>
      <div className="relative z-20 px-2.5 pt-2">
        <p className="text-[8px] font-bold text-white">Leave & Holidays</p>
      </div>
      <div className="relative z-20 mx-2 mt-1.5 rounded-md bg-white/[0.03] border border-white/5 p-1.5">
        <p className="text-[7px] text-white font-semibold mb-1">June 2025</p>
        <div className="grid grid-cols-7 gap-0.5 text-[5px] text-neutral-500 mb-0.5">
          {'SMTWTFS'.split('').map((d, i) => <span key={i} className="text-center">{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-0.5">
          {days.map(d => {
            const isToday = d === 15;
            const isLeave = [6, 7, 22].includes(d);
            const isHoliday = [11].includes(d);
            return (
              <div key={d} className={`aspect-square rounded text-[5px] font-bold flex items-center justify-center
                ${isToday ? 'bg-primary text-black' :
                  isHoliday ? 'bg-rose-500/30 text-rose-400' :
                    isLeave ? 'bg-primary/20 text-primary' : 'text-neutral-500 bg-white/[0.02]'}`}>
                {d}
              </div>
            );
          })}
        </div>
      </div>
      <div className="relative z-20 mx-2 mt-1.5 rounded-md bg-gradient-to-br from-primary/15 to-transparent border border-primary/20 p-1.5 flex items-center gap-1">
        <Plane className="h-2.5 w-2.5 text-primary" />
        <div className="flex-1">
          <p className="text-[6px] font-semibold text-white">Next: Eid 🌙</p>
          <p className="text-[5px] text-neutral-400">Jun 26 (Thu)</p>
        </div>
        <span className="text-[6px] text-primary font-bold">11d</span>
      </div>
    </>
  );
}

// 5. Sales mini
function MiniSales() {
  const bars = [35, 55, 42, 70, 48, 85, 62];
  return (
    <>
      <div className="relative z-20 px-2.5 pt-2">
        <p className="text-[8px] font-bold text-white">Sales Report</p>
      </div>
      <div className="relative z-20 mx-2 mt-1.5 rounded-md bg-gradient-to-br from-primary/20 to-transparent border border-primary/20 p-1.5">
        <p className="text-[6px] text-neutral-400">This month</p>
        <div className="flex items-baseline gap-1">
          <p className="text-sm font-bold text-white">₹12.4L</p>
          <span className="text-[6px] text-emerald-400 font-bold">+34% ↑</span>
        </div>
        <div className="mt-1 flex items-end gap-0.5 h-8">
          {bars.map((b, i) => (
            <div key={i} className={`flex-1 rounded-t ${i === 5 ? 'bg-primary' : 'bg-primary/30'}`} style={{ height: `${b}%` }} />
          ))}
        </div>
      </div>
      <div className="relative z-20 mx-2 mt-1.5 space-y-0.5">
        <p className="text-[6px] text-neutral-500 uppercase font-bold">Top reps</p>
        {[{ n: 'Priya S.', v: '₹3.2L', p: 96 }, { n: 'Karan M.', v: '₹2.8L', p: 84 }].map((t, i) => (
          <div key={i} className="rounded bg-white/5 border border-white/5 p-1">
            <div className="flex justify-between">
              <p className="text-[6px] text-white">{t.n}</p>
              <p className="text-[6px] text-primary font-bold">{t.v}</p>
            </div>
            <div className="mt-0.5 h-0.5 rounded-full bg-white/5 overflow-hidden">
              <div className="h-full bg-primary" style={{ width: `${t.p}%` }} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// 6. Notifications mini
function MiniNotifs() {
  const items = [
    { i: Target, t: 'Hot lead', s: 'Acme Corp', c: 'text-primary', bg: 'bg-primary/15' },
    { i: Check, t: 'Deal closed', s: 'Priya won', c: 'text-emerald-400', bg: 'bg-emerald-400/15' },
    { i: MapPin, t: 'Checked in', s: 'Karan @ Indiranagar', c: 'text-blue-400', bg: 'bg-blue-400/15' },
    { i: Clock, t: 'Late arrival', s: 'Amit · 10:14', c: 'text-orange-400', bg: 'bg-orange-400/15' },
  ];
  return (
    <>
      <div className="relative z-20 px-2.5 pt-2 flex items-center justify-between">
        <p className="text-[8px] font-bold text-white">Notifications</p>
        <span className="text-[5px] px-1 rounded-full bg-primary text-black font-bold">3 new</span>
      </div>
      <div className="relative z-20 mx-2 mt-1.5 space-y-0.5">
        {items.map((n, i) => (
          <div key={i} className="flex items-start gap-1 rounded bg-white/5 border border-white/5 p-1">
            <div className={`h-3.5 w-3.5 rounded ${n.bg} flex items-center justify-center flex-shrink-0`}>
              <n.i className={`h-2 w-2 ${n.c}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[6px] font-semibold text-white truncate">{n.t}</p>
              <p className="text-[5px] text-neutral-500 truncate">{n.s}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// 7. Expenses mini
function MiniExpenses() {
  return (
    <>
      <div className="relative z-20 px-2.5 pt-2">
        <p className="text-[8px] font-bold text-white">Expenses</p>
      </div>
      <div className="relative z-20 mx-2 mt-1.5 rounded-md bg-gradient-to-br from-primary to-amber-500 p-1.5 text-black">
        <p className="text-[6px] font-semibold opacity-80">This month</p>
        <p className="text-sm font-bold">₹11,130</p>
        <div className="mt-1 h-0.5 rounded-full bg-black/20 overflow-hidden">
          <div className="h-full w-[55%] bg-black rounded-full" />
        </div>
      </div>
      <div className="relative z-20 mx-2 mt-1.5 space-y-0.5">
        {[
          { t: 'Fuel — 28L', v: '₹2,450', ic: '⛽' },
          { t: 'Client lunch', v: '₹3,200', ic: '🍽️' },
          { t: 'Uber', v: '₹680', ic: '🚕' },
        ].map((it, i) => (
          <div key={i} className="flex items-center gap-1 rounded bg-white/5 border border-white/5 p-1">
            <div className="h-4 w-4 rounded bg-white/5 flex items-center justify-center text-[7px]">{it.ic}</div>
            <p className="text-[6px] text-white flex-1 truncate">{it.t}</p>
            <span className="text-[6px] text-primary font-bold">{it.v}</span>
          </div>
        ))}
      </div>
      <div className="relative z-20 mx-2 mt-1.5">
        <div className="w-full rounded-md bg-primary text-black text-[7px] font-bold py-1 text-center">📷 Scan Bill</div>
      </div>
    </>
  );
}

// 8. Tasks mini
function MiniTasks() {
  const tasks = [
    { t: 'Visit Acme — 2 PM', done: true },
    { t: 'Follow up Globex', done: false },
    { t: 'Submit daily report', done: false },
    { t: 'Upload fuel receipt', done: false },
  ];
  return (
    <>
      <div className="relative z-20 px-2.5 pt-2 flex items-center justify-between">
        <p className="text-[8px] font-bold text-white">Today</p>
        <span className="text-[6px] text-primary font-bold">1/4</span>
      </div>
      <div className="relative z-20 mx-2 mt-1 rounded bg-white/5 border border-white/5 p-1">
        <div className="flex justify-between text-[6px] text-neutral-400"><span>Progress</span><span className="text-primary font-bold">25%</span></div>
        <div className="mt-0.5 h-0.5 rounded-full bg-white/5 overflow-hidden"><div className="h-full w-[25%] bg-primary rounded-full" /></div>
      </div>
      <div className="relative z-20 mx-2 mt-1.5 space-y-0.5">
        {tasks.map((t, i) => (
          <div key={i} className="flex items-center gap-1 rounded bg-white/5 border border-white/5 p-1">
            <div className={`h-2.5 w-2.5 rounded flex items-center justify-center flex-shrink-0 ${t.done ? 'bg-primary' : 'border border-white/20'}`}>
              {t.done && <Check className="h-1.5 w-1.5 text-black" strokeWidth={3} />}
            </div>
            <p className={`text-[6px] ${t.done ? 'text-neutral-500 line-through' : 'text-white'}`}>{t.t}</p>
          </div>
        ))}
      </div>
      <div className="relative z-20 mx-2 mt-1.5 rounded bg-gradient-to-br from-primary/15 to-transparent border border-primary/20 p-1 flex items-center gap-1">
        <div className="h-4 w-4 rounded bg-primary/20 flex items-center justify-center text-[8px]">🎯</div>
        <div>
          <p className="text-[6px] font-bold text-white">Streak: 12 days</p>
          <p className="text-[5px] text-neutral-400">3 more for bonus</p>
        </div>
      </div>
    </>
  );
}

const cards = [
  { label: 'Dashboard', icon: Home, Comp: MiniDashboard, tag: 'Daily target' },
  { label: 'Create Lead', icon: Target, Comp: MiniLead, tag: 'Capture in seconds' },
  { label: 'Live Tracking', icon: MapPin, Comp: MiniTracking, tag: 'Real-time GPS' },
  { label: 'Leave & Holidays', icon: Calendar, Comp: MiniLeave, tag: 'Visual calendar' },
  { label: 'Sales Report', icon: BarChart3, Comp: MiniSales, tag: 'Revenue insights' },
  { label: 'Notifications', icon: Bell, Comp: MiniNotifs, tag: 'Smart alerts' },
  { label: 'Expenses', icon: FileText, Comp: MiniExpenses, tag: 'Scan & submit' },
  { label: 'Today\'s Tasks', icon: Check, Comp: MiniTasks, tag: 'Streaks & bonus' },
];

export default function PhoneMarquee() {
  // Duplicate array for seamless loop
  const items = [...cards, ...cards];

  return (
    <section className="relative py-20 md:py-24 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[900px] rounded-full bg-primary/8 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium mb-5">
            <Zap className="h-3.5 w-3.5 text-primary" fill="currentColor" />
            <span>Every feature, in your pocket</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Swipe through <span className="text-gradient-yellow">the whole app</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            8 beautiful screens. One powerful field-team platform.
          </p>
        </motion.div>
      </div>

      {/* Edge fade masks */}
      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 bg-gradient-to-l from-background via-background/80 to-transparent" />

        {/* Marquee track */}
        <div className="marquee-wrap group">
          <div className="marquee-track flex gap-5 py-4">
            {items.map((c, i) => (
              <div key={i} className="flex-shrink-0 w-[200px]">
                <div className="glass rounded-2xl p-4 hover:border-primary/40 transition-all hover:-translate-y-1">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-7 w-7 rounded-lg bg-primary/15 border border-primary/20 flex items-center justify-center">
                      <c.icon className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate">{c.label}</p>
                      <p className="text-[10px] text-muted-foreground truncate">{c.tag}</p>
                    </div>
                  </div>
                  <MiniPhone>
                    <c.Comp />
                  </MiniPhone>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Second row - reverse direction */}
        <div className="marquee-wrap group mt-4">
          <div className="marquee-track-reverse flex gap-5 py-4">
            {items.map((c, i) => {
              const Comp = cards[(cards.length - 1 - (i % cards.length))].Comp;
              const label = cards[(cards.length - 1 - (i % cards.length))].label;
              const tag = cards[(cards.length - 1 - (i % cards.length))].tag;
              const Icon = cards[(cards.length - 1 - (i % cards.length))].icon;
              return (
                <div key={i} className="flex-shrink-0 w-[200px]">
                  <div className="glass rounded-2xl p-4 hover:border-primary/40 transition-all hover:-translate-y-1">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-7 w-7 rounded-lg bg-primary/15 border border-primary/20 flex items-center justify-center">
                        <Icon className="h-3.5 w-3.5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white truncate">{label}</p>
                        <p className="text-[10px] text-muted-foreground truncate">{tag}</p>
                      </div>
                    </div>
                    <MiniPhone>
                      <Comp />
                    </MiniPhone>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .marquee-wrap {
          overflow: hidden;
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
        }
        .marquee-track {
          width: max-content;
          animation: scroll-left 50s linear infinite;
        }
        .marquee-track-reverse {
          width: max-content;
          animation: scroll-right 60s linear infinite;
        }
        .group:hover .marquee-track,
        .group:hover .marquee-track-reverse {
          animation-play-state: paused;
        }
        @keyframes scroll-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
