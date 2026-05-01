'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Zap, Users, TrendingUp, Bell, Home, Target, FileText,
  UserPlus, Phone, Mail, Building2, ChevronRight, Calendar, Plane,
  Check, Clock, BarChart3, ArrowUpRight, Search, Plus, Star,
} from 'lucide-react';

// Reusable phone frame
function PhoneFrame({ children, glow = true }) {
  return (
    <div className="relative mx-auto" style={{ width: 280 }}>
      <div className={`relative rounded-[2.5rem] bg-gradient-to-b from-neutral-800 to-neutral-900 p-[7px] shadow-[0_30px_80px_-20px_rgba(255,214,0,0.35),0_0_0_1px_rgba(255,255,255,0.05)] ${glow ? '' : ''}`}>
        <div className="relative rounded-[2.1rem] overflow-hidden bg-[#070707] aspect-[9/19.5]">
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 z-30 h-5 w-20 rounded-full bg-black" />
          <div className="relative z-20 flex items-center justify-between px-5 pt-2.5 pb-1 text-[9px] font-semibold text-white">
            <span>9:41</span>
            <span className="flex items-center gap-1"><span>●●●●</span><span>5G</span><span>🔋</span></span>
          </div>
          {children}
        </div>
      </div>
      <div className="absolute left-[-3px] top-20 h-8 w-1 rounded-l bg-neutral-700" />
      <div className="absolute left-[-3px] top-32 h-10 w-1 rounded-l bg-neutral-700" />
      <div className="absolute right-[-3px] top-24 h-14 w-1 rounded-r bg-neutral-700" />
    </div>
  );
}

function BottomNav({ active }) {
  const icons = [Home, MapPin, Target, BarChart3, FileText];
  return (
    <div className="absolute bottom-0 inset-x-0 z-20 px-3 pb-3 pt-2">
      <div className="flex items-center justify-around rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/[0.08] py-2">
        {icons.map((Icon, i) => (
          <Icon key={i} className={`h-4 w-4 ${i === active ? 'text-primary' : 'text-neutral-600'}`} />
        ))}
      </div>
    </div>
  );
}

// Screen 1: Dashboard (reused quick ver)
function ScreenDashboard() {
  return (
    <>
      <div className="relative z-20 flex items-center justify-between px-4 pt-3">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-primary flex items-center justify-center"><Zap className="h-3 w-3 text-black" fill="currentColor" /></div>
          <div><p className="text-[9px] text-neutral-400 leading-none">Hi,</p><p className="text-[11px] font-semibold text-white">Rahul 👋</p></div>
        </div>
        <Bell className="h-3.5 w-3.5 text-white" />
      </div>
      <div className="relative z-20 mx-3 mt-3 rounded-xl bg-gradient-to-br from-primary to-amber-500 p-3 text-black">
        <p className="text-[9px] font-semibold opacity-80">Today's target</p>
        <p className="text-lg font-bold mt-0.5">₹50,000</p>
        <div className="mt-2 h-1.5 rounded-full bg-black/20 overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: '72%' }} transition={{ duration: 1 }} className="h-full bg-black rounded-full" />
        </div>
        <p className="text-[9px] mt-1.5 font-semibold">₹36,000 achieved • 72%</p>
      </div>
      <div className="relative z-20 mx-3 mt-2 grid grid-cols-2 gap-2">
        {[{ l: 'Visits', v: 12, i: Users, c: 'text-primary' }, { l: 'Leads', v: 7, i: Target, c: 'text-emerald-400' }].map((s, i) => (
          <div key={i} className="rounded-lg bg-white/[0.04] border border-white/[0.06] p-2">
            <s.i className={`h-3 w-3 ${s.c}`} />
            <p className="mt-0.5 text-[9px] text-neutral-500">{s.l}</p>
            <p className="text-sm font-bold text-white">{s.v}</p>
          </div>
        ))}
      </div>
      <div className="relative z-20 mx-3 mt-2 rounded-xl bg-[#0a1410] overflow-hidden h-24">
        <svg viewBox="0 0 240 96" className="absolute inset-0 w-full h-full">
          <path d="M0,40 Q60,20 120,50 T240,35" stroke="rgba(255,255,255,0.15)" strokeWidth="3" fill="none" />
          <circle cx="120" cy="48" r="3" fill="#FFD600">
            <animate attributeName="r" values="3;6;3" dur="1.8s" repeatCount="indefinite" />
          </circle>
        </svg>
        <p className="absolute top-2 left-2 text-[9px] text-white font-semibold">Live team</p>
        <span className="absolute bottom-2 left-2 text-[8px] text-emerald-400 flex items-center gap-1"><span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse"/>5 active</span>
      </div>
      <div className="relative z-20 mx-3 mt-2">
        <button className="w-full rounded-xl bg-primary text-black text-xs font-bold py-2.5">⚡ Check In</button>
      </div>
      <BottomNav active={0} />
    </>
  );
}

// Screen 2: Lead Creation
function ScreenLead() {
  return (
    <>
      <div className="relative z-20 px-4 pt-3 flex items-center gap-2">
        <ChevronRight className="h-4 w-4 text-white rotate-180" />
        <p className="text-sm font-semibold text-white">New Lead</p>
      </div>
      <div className="relative z-20 mx-3 mt-3 space-y-2">
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2.5">
          <p className="text-[8px] text-neutral-500 uppercase">Company</p>
          <p className="text-xs text-white font-semibold">Acme Corp Pvt Ltd</p>
        </div>
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2.5 flex items-center gap-2">
          <UserPlus className="h-3.5 w-3.5 text-primary" />
          <div className="flex-1"><p className="text-[8px] text-neutral-500">Contact</p><p className="text-xs text-white">Priya Sharma</p></div>
        </div>
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2.5 flex items-center gap-2">
          <Phone className="h-3.5 w-3.5 text-primary" />
          <p className="text-xs text-white">+91 98765 43210</p>
        </div>
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2.5 flex items-center gap-2">
          <Mail className="h-3.5 w-3.5 text-primary" />
          <p className="text-xs text-white">priya@acme.in</p>
        </div>
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2.5">
          <p className="text-[8px] text-neutral-500 uppercase mb-1">Lead Score</p>
          <div className="flex items-center gap-1">
            {[1,2,3,4,5].map(i => <Star key={i} className={`h-3 w-3 ${i<=4 ? 'text-primary' : 'text-neutral-700'}`} fill={i<=4?'currentColor':'none'} />)}
            <span className="ml-auto text-[10px] text-primary font-bold">🔥 HOT</span>
          </div>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-primary/15 to-transparent border border-primary/20 px-3 py-2.5">
          <p className="text-[8px] text-primary uppercase">Deal value</p>
          <p className="text-lg text-white font-bold">₹2,40,000</p>
        </div>
      </div>
      <div className="relative z-20 mx-3 mt-3">
        <motion.button whileTap={{ scale: 0.97 }} className="w-full rounded-xl bg-primary text-black text-xs font-bold py-2.5">Save Lead</motion.button>
      </div>
      <BottomNav active={2} />
    </>
  );
}

// Screen 3: Live Tracking
function ScreenTracking() {
  const reps = [{ n: 'Priya', loc: 'Indiranagar', d: '2.1km', c: 'bg-emerald-400' },
    { n: 'Karan', loc: 'Koramangala', d: '5.4km', c: 'bg-primary' },
    { n: 'Neha', loc: 'Whitefield', d: '8.7km', c: 'bg-blue-400' }];
  return (
    <>
      <div className="relative z-20 px-4 pt-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-white">Live Team</p>
        <Search className="h-3.5 w-3.5 text-neutral-400" />
      </div>
      <div className="relative z-20 mx-3 mt-3 rounded-xl overflow-hidden h-44 bg-[#0a1410]">
        <svg viewBox="0 0 260 180" className="absolute inset-0 w-full h-full">
          <defs><pattern id="tgrid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(255,214,0,0.08)"/></pattern></defs>
          <rect width="260" height="180" fill="url(#tgrid)"/>
          <path d="M0,70 Q80,50 140,80 T260,60" stroke="rgba(255,255,255,0.2)" strokeWidth="4" fill="none"/>
          <path d="M0,130 Q100,110 160,140 T260,120" stroke="rgba(255,255,255,0.12)" strokeWidth="3" fill="none"/>
          {[[50,60,'#34d399'],[130,95,'#FFD600'],[200,140,'#60a5fa']].map(([x,y,c],i)=>(
            <g key={i}>
              <circle cx={x} cy={y} r="4" fill={c}>
                <animate attributeName="r" values="4;9;4" dur="2s" begin={`${i*0.5}s`} repeatCount="indefinite"/>
                <animate attributeName="opacity" values="1;0.3;1" dur="2s" begin={`${i*0.5}s`} repeatCount="indefinite"/>
              </circle>
              <circle cx={x} cy={y} r="2.5" fill={c}/>
            </g>
          ))}
        </svg>
        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur text-[9px] text-white flex items-center gap-1">
          <span className="h-1 w-1 rounded-full bg-green-400 animate-pulse"/>LIVE
        </div>
      </div>
      <div className="relative z-20 mx-3 mt-3 space-y-1.5">
        {reps.map((r, i) => (
          <div key={i} className="flex items-center gap-2 rounded-lg bg-white/[0.04] border border-white/[0.06] px-2 py-1.5">
            <span className={`h-1.5 w-1.5 rounded-full ${r.c}`}/>
            <div className="flex-1"><p className="text-[10px] text-white font-semibold leading-none">{r.n}</p><p className="text-[8px] text-neutral-500 mt-0.5">{r.loc}</p></div>
            <span className="text-[9px] text-primary font-semibold">{r.d}</span>
          </div>
        ))}
      </div>
      <BottomNav active={1} />
    </>
  );
}

// Screen 4: Leave & Holiday
function ScreenLeave() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const leaves = [6, 7, 15, 22];
  const holidays = [11, 26];
  return (
    <>
      <div className="relative z-20 px-4 pt-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-white">Leave & Holidays</p>
        <Plus className="h-3.5 w-3.5 text-primary" />
      </div>
      <div className="relative z-20 mx-3 mt-3 rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] text-white font-semibold">June 2025</p>
          <Calendar className="h-3 w-3 text-primary"/>
        </div>
        <div className="grid grid-cols-7 gap-1 text-[8px] text-neutral-500 mb-1">{'SMTWTFS'.split('').map((d,i)=><span key={i} className="text-center">{d}</span>)}</div>
        <div className="grid grid-cols-7 gap-1">
          {days.map(d => {
            const isLeave = leaves.includes(d);
            const isHoliday = holidays.includes(d);
            const isToday = d === 15;
            return (
              <div key={d} className={`aspect-square rounded-md flex items-center justify-center text-[9px] font-semibold
                ${isToday ? 'bg-primary text-black ring-2 ring-primary/40' :
                isHoliday ? 'bg-rose-500/20 text-rose-400' :
                isLeave ? 'bg-primary/15 text-primary' : 'text-neutral-400 bg-white/[0.02]'}`}>
                {d}
              </div>
            );
          })}
        </div>
      </div>
      <div className="relative z-20 mx-3 mt-2 grid grid-cols-3 gap-2">
        {[{ l: 'Used', v: '4', c: 'text-primary' }, { l: 'Left', v: '16', c: 'text-emerald-400' }, { l: 'Paid', v: '12', c: 'text-white' }].map((s, i) => (
          <div key={i} className="rounded-lg bg-white/[0.04] border border-white/[0.06] p-2">
            <p className="text-[8px] text-neutral-500">{s.l}</p><p className={`text-sm font-bold ${s.c}`}>{s.v}</p>
          </div>
        ))}
      </div>
      <div className="relative z-20 mx-3 mt-2 rounded-xl bg-gradient-to-br from-primary/15 to-transparent border border-primary/20 p-2.5 flex items-center gap-2">
        <Plane className="h-4 w-4 text-primary"/>
        <div className="flex-1"><p className="text-[10px] font-semibold text-white">Next holiday</p><p className="text-[9px] text-neutral-400">Eid — Jun 26 (Thu)</p></div>
        <span className="text-[9px] text-primary font-bold">11d</span>
      </div>
      <div className="relative z-20 mx-3 mt-2">
        <button className="w-full rounded-xl bg-primary text-black text-xs font-bold py-2.5">Apply Leave</button>
      </div>
      <BottomNav active={4} />
    </>
  );
}

// Screen 5: Sales Report
function ScreenSales() {
  const bars = [35, 55, 42, 70, 48, 85, 62];
  return (
    <>
      <div className="relative z-20 px-4 pt-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-white">Sales Report</p>
        <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400"/>
      </div>
      <div className="relative z-20 mx-3 mt-3 rounded-xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent border border-primary/20 p-3">
        <p className="text-[9px] text-neutral-400">This month</p>
        <div className="flex items-baseline gap-2 mt-0.5">
          <p className="text-2xl font-bold text-white">₹12.4L</p>
          <span className="text-[10px] text-emerald-400 font-bold">+34% ↑</span>
        </div>
        <div className="mt-3 flex items-end gap-1 h-20">
          {bars.map((b, i) => (
            <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${b}%` }} transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`flex-1 rounded-t ${i === 5 ? 'bg-primary' : 'bg-primary/30'}`}/>
          ))}
        </div>
        <div className="mt-1 flex gap-1 text-[8px] text-neutral-500">
          {['W1','W2','W3','W4','W5','W6','W7'].map((w,i)=><span key={i} className="flex-1 text-center">{w}</span>)}
        </div>
      </div>
      <div className="relative z-20 mx-3 mt-2 space-y-1.5">
        <p className="text-[9px] text-neutral-500 uppercase font-semibold mb-1">Top performers</p>
        {[{n:'Priya S.',v:'₹3.2L',p:96},{n:'Karan M.',v:'₹2.8L',p:84},{n:'Neha R.',v:'₹2.1L',p:63}].map((t,i)=>(
          <div key={i} className="rounded-lg bg-white/[0.04] border border-white/[0.06] p-2">
            <div className="flex items-center justify-between mb-1"><p className="text-[10px] text-white font-semibold">{t.n}</p><p className="text-[10px] text-primary font-bold">{t.v}</p></div>
            <div className="h-1 rounded-full bg-white/5 overflow-hidden">
              <motion.div initial={{width:0}} animate={{width:`${t.p}%`}} transition={{delay:0.3+i*0.1,duration:0.8}} className="h-full bg-primary rounded-full"/>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active={3} />
    </>
  );
}

// Screen 6: Notifications
function ScreenNotifications() {
  const items = [
    { i: Target, t: 'New hot lead!', s: 'Acme Corp — ₹2.4L deal', tm: '2m', c: 'text-primary', bg: 'bg-primary/15' },
    { i: Check, t: 'Deal closed', s: 'Priya won Hooli Tech deal', tm: '10m', c: 'text-emerald-400', bg: 'bg-emerald-400/15' },
    { i: MapPin, t: 'Rep checked in', s: 'Karan @ Indiranagar', tm: '22m', c: 'text-blue-400', bg: 'bg-blue-400/15' },
    { i: Clock, t: 'Late arrival', s: 'Amit checked in at 10:14', tm: '1h', c: 'text-orange-400', bg: 'bg-orange-400/15' },
    { i: FileText, t: 'Daily report', s: 'Neha submitted DSR', tm: '2h', c: 'text-neutral-400', bg: 'bg-white/5' },
  ];
  return (
    <>
      <div className="relative z-20 px-4 pt-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-white">Notifications</p>
        <span className="text-[9px] px-2 py-0.5 rounded-full bg-primary text-black font-bold">3 new</span>
      </div>
      <div className="relative z-20 mx-3 mt-3 space-y-1.5">
        {items.map((n, i) => (
          <motion.div key={i} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.08}}
            className="flex items-start gap-2 rounded-xl bg-white/[0.04] border border-white/[0.06] p-2">
            <div className={`h-7 w-7 rounded-lg ${n.bg} flex items-center justify-center flex-shrink-0`}>
              <n.i className={`h-3.5 w-3.5 ${n.c}`}/>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-semibold text-white truncate">{n.t}</p>
              <p className="text-[9px] text-neutral-500 truncate">{n.s}</p>
            </div>
            <span className="text-[8px] text-neutral-600 flex-shrink-0">{n.tm}</span>
          </motion.div>
        ))}
      </div>
      <div className="relative z-20 mx-3 mt-3 rounded-xl bg-gradient-to-br from-primary/15 to-transparent border border-primary/20 p-3">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-primary"/>
          <p className="text-[10px] font-semibold text-white">Quiet hours</p>
        </div>
        <p className="text-[9px] text-neutral-400 mt-1">10 PM – 7 AM · Only emergencies</p>
      </div>
      <BottomNav active={0}/>
    </>
  );
}

// Screen 7: Expense Tracking
function ScreenExpense() {
  const items = [
    { t: 'Fuel — 28L', d: 'Today • Petrol pump', v: '₹2,450', ic: '⛽' },
    { t: 'Client lunch', d: 'Yesterday • Taj Bangalore', v: '₹3,200', ic: '🍽️' },
    { t: 'Uber to airport', d: 'Yesterday', v: '₹680', ic: '🚕' },
    { t: 'Hotel stay', d: '12 Jun • Chennai trip', v: '₹4,800', ic: '🏨' },
  ];
  return (
    <>
      <div className="relative z-20 px-4 pt-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-white">Expenses</p>
        <Plus className="h-3.5 w-3.5 text-primary"/>
      </div>
      <div className="relative z-20 mx-3 mt-3 rounded-xl bg-gradient-to-br from-primary to-amber-500 p-3 text-black">
        <p className="text-[9px] font-semibold opacity-80">This month</p>
        <p className="text-2xl font-bold mt-0.5">₹11,130</p>
        <div className="mt-2 flex items-center justify-between text-[9px]">
          <span>Limit: ₹20,000</span>
          <span className="font-bold">55% used</span>
        </div>
        <div className="mt-1.5 h-1.5 rounded-full bg-black/20 overflow-hidden">
          <motion.div initial={{width:0}} animate={{width:'55%'}} transition={{duration:1}} className="h-full bg-black rounded-full"/>
        </div>
      </div>
      <div className="relative z-20 mx-3 mt-3 space-y-1.5">
        <p className="text-[9px] text-neutral-500 uppercase font-semibold">Recent</p>
        {items.map((it, i) => (
          <motion.div key={i} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*0.08}}
            className="flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.06] p-2">
            <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center text-sm flex-shrink-0">{it.ic}</div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-semibold text-white truncate">{it.t}</p>
              <p className="text-[9px] text-neutral-500 truncate">{it.d}</p>
            </div>
            <span className="text-[11px] font-bold text-primary">{it.v}</span>
          </motion.div>
        ))}
      </div>
      <div className="relative z-20 mx-3 mt-3">
        <button className="w-full rounded-xl bg-primary text-black text-xs font-bold py-2.5">📷 Scan Bill</button>
      </div>
      <BottomNav active={2}/>
    </>
  );
}

// Screen 8: Tasks / Today
function ScreenTasks() {
  const tasks = [
    { t: 'Visit Acme Corp — 2 PM', d: 'MG Road • 2km', done: true },
    { t: 'Follow up with Globex', d: 'Call • 4 PM', done: false },
    { t: 'Submit daily report', d: 'By 6 PM', done: false },
    { t: 'Upload fuel receipt', d: 'Expense pending', done: false },
  ];
  return (
    <>
      <div className="relative z-20 px-4 pt-3 flex items-center justify-between">
        <div>
          <p className="text-[9px] text-neutral-500">Tuesday</p>
          <p className="text-sm font-bold text-white">Today's tasks</p>
        </div>
        <span className="text-[10px] text-primary font-bold">1/4 done</span>
      </div>
      <div className="relative z-20 mx-3 mt-3 rounded-xl bg-white/[0.04] border border-white/[0.06] p-3">
        <div className="flex items-center justify-between text-[10px] text-neutral-400">
          <span>Progress</span>
          <span className="text-primary font-bold">25%</span>
        </div>
        <div className="mt-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
          <motion.div initial={{width:0}} animate={{width:'25%'}} transition={{duration:1}} className="h-full bg-primary rounded-full"/>
        </div>
      </div>
      <div className="relative z-20 mx-3 mt-3 space-y-1.5">
        {tasks.map((t, i) => (
          <motion.div key={i} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.08}}
            className="flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.06] p-2.5">
            <div className={`h-5 w-5 rounded-md flex items-center justify-center flex-shrink-0 ${t.done ? 'bg-primary' : 'border border-white/20'}`}>
              {t.done && <Check className="h-3 w-3 text-black" strokeWidth={3}/>}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-[10px] font-semibold truncate ${t.done ? 'text-neutral-500 line-through' : 'text-white'}`}>{t.t}</p>
              <p className="text-[9px] text-neutral-500 truncate">{t.d}</p>
            </div>
            <ChevronRight className="h-3 w-3 text-neutral-600"/>
          </motion.div>
        ))}
      </div>
      <div className="relative z-20 mx-3 mt-3 rounded-xl bg-gradient-to-br from-primary/15 to-transparent border border-primary/20 p-2.5 flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">🎯</div>
        <div className="flex-1">
          <p className="text-[10px] font-semibold text-white">Streak: 12 days</p>
          <p className="text-[9px] text-neutral-400">Keep going! 3 more for bonus</p>
        </div>
      </div>
      <BottomNav active={0}/>
    </>
  );
}

const screens = [
  { key: 'dashboard', label: 'Dashboard', icon: Home, Component: ScreenDashboard, desc: 'Daily target, live team map, and one-tap check-in' },
  { key: 'leads', label: 'Create Lead', icon: Target, Component: ScreenLead, desc: 'Capture leads in seconds with auto-scoring & deal value' },
  { key: 'tracking', label: 'Live Tracking', icon: MapPin, Component: ScreenTracking, desc: 'Real-time GPS location of every field rep with distance covered' },
  { key: 'leave', label: 'Leave & Holiday', icon: Calendar, Component: ScreenLeave, desc: 'Apply leave, view holidays, and track balance on a visual calendar' },
  { key: 'sales', label: 'Sales Report', icon: BarChart3, Component: ScreenSales, desc: 'Monthly revenue trends, top performers, and weekly breakdown' },
  { key: 'notifs', label: 'Notifications', icon: Bell, Component: ScreenNotifications, desc: 'Smart alerts for hot leads, missed visits, and team milestones — never spam' },
  { key: 'expense', label: 'Expenses', icon: FileText, Component: ScreenExpense, desc: 'Snap bills, auto-categorize, and stay within monthly limits — zero paperwork' },
  { key: 'tasks', label: 'Today\'s Tasks', icon: Check, Component: ScreenTasks, desc: 'Your daily checklist with streaks and bonus rewards to keep reps motivated' },
];

export default function ShowcasePhones() {
  const [active, setActive] = useState(0);
  const Active = screens[active].Component;

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/10 blur-[120px]"/>
      <div className="container relative mx-auto max-w-7xl px-4 md:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium mb-6">
            <Zap className="h-3.5 w-3.5 text-primary" fill="currentColor"/>
            <span>Built for your pocket</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            An app your reps <span className="text-gradient-yellow">actually open.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Five tabs. Zero clutter. Every feature your field team needs — in one beautiful mobile app.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {screens.map((s, i) => (
            <button
              key={s.key}
              onClick={() => setActive(i)}
              className={`group flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                active === i ? 'bg-primary text-black shadow-lg shadow-primary/30' : 'glass text-muted-foreground hover:text-white hover:border-primary/30'
              }`}>
              <s.icon className="h-3.5 w-3.5"/>
              {s.label}
            </button>
          ))}
        </div>

        {/* Big stage with 3-phone fan */}
        <div className="relative">
          {/* Floating sticker top-right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 8 }}
            viewport={{ once: true }}
            className="absolute top-0 right-4 md:right-24 z-30 hidden sm:block"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="rounded-2xl bg-primary text-black px-4 py-2 shadow-2xl shadow-primary/40 font-bold text-sm"
            >
              ⚡ 14-day free trial
            </motion.div>
          </motion.div>

          {/* Floating sticker left */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-20 left-4 md:left-20 z-30 hidden sm:block"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
              className="rounded-2xl glass-strong border-primary/30 px-4 py-2 text-sm"
            >
              <span className="text-primary font-bold">🔥 15k+</span>
              <span className="text-white/80 ml-1">downloads</span>
            </motion.div>
          </motion.div>

          <div className="flex items-center justify-center gap-4 md:gap-10">
            {/* Left preview (prev) */}
            <div className="hidden md:block opacity-40 scale-75 -rotate-6 blur-[1px]">
              <PhoneFrame>
                {(() => {
                  const Prev = screens[(active - 1 + screens.length) % screens.length].Component;
                  return <Prev />;
                })()}
              </PhoneFrame>
            </div>

            {/* Main */}
            <AnimatePresence mode="wait">
              <motion.div
                key={screens[active].key}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <div className="absolute -inset-10 bg-primary/20 blur-3xl -z-10 rounded-full"/>
                <PhoneFrame>
                  <Active />
                </PhoneFrame>
              </motion.div>
            </AnimatePresence>

            {/* Right preview (next) */}
            <div className="hidden md:block opacity-40 scale-75 rotate-6 blur-[1px]">
              <PhoneFrame>
                {(() => {
                  const Next = screens[(active + 1) % screens.length].Component;
                  return <Next />;
                })()}
              </PhoneFrame>
            </div>
          </div>

          <motion.p
            key={screens[active].key + '_desc'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 text-center text-muted-foreground max-w-lg mx-auto"
          >
            <span className="text-primary font-semibold">{screens[active].label}:</span> {screens[active].desc}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
