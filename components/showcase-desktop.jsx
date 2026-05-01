'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, MapPin, Users, Target, BarChart3, Settings, Bell, Search, Zap,
  TrendingUp, Calendar, Plane, Plus, ChevronRight, Filter, DollarSign,
  Clock, Check, Star, ArrowUpRight,
} from 'lucide-react';

function Frame({ children, url = 'app.punchdesk.tech' }) {
  return (
    <div className="relative rounded-2xl bg-gradient-to-b from-neutral-800 to-neutral-900 p-2 shadow-[0_40px_100px_-20px_rgba(255,214,0,0.35),0_0_0_1px_rgba(255,255,255,0.05)]">
      <div className="flex items-center gap-2 px-3 py-2">
        <span className="h-3 w-3 rounded-full bg-red-500/90"/>
        <span className="h-3 w-3 rounded-full bg-yellow-500/90"/>
        <span className="h-3 w-3 rounded-full bg-green-500/90"/>
        <div className="flex-1 flex justify-center">
          <div className="px-3 py-0.5 rounded-md bg-black/50 text-[10px] text-neutral-400 border border-white/5">{url}</div>
        </div>
      </div>
      <div className="rounded-xl overflow-hidden bg-[#070707] flex" style={{ minHeight: 420 }}>{children}</div>
    </div>
  );
}

function Sidebar({ active }) {
  const items = [
    { i: Home, l: 'Dashboard' },
    { i: MapPin, l: 'Live Map' },
    { i: Users, l: 'Team' },
    { i: Target, l: 'Leads' },
    { i: Calendar, l: 'Attendance' },
    { i: BarChart3, l: 'Reports' },
    { i: Settings, l: 'Settings' },
  ];
  return (
    <div className="w-14 md:w-44 border-r border-white/[0.05] bg-black/40 p-3 flex flex-col gap-1">
      <div className="flex items-center gap-2 px-1 pb-3 mb-2 border-b border-white/[0.05]">
        <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center"><Zap className="h-4 w-4 text-black" fill="currentColor"/></div>
        <span className="text-xs font-bold text-white hidden md:inline">PunchDesk</span>
      </div>
      {items.map((it, i) => (
        <div key={i} className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-[11px] ${active === i ? 'bg-primary/10 text-primary' : 'text-neutral-400'}`}>
          <it.i className="h-3.5 w-3.5 flex-shrink-0"/>
          <span className="hidden md:inline">{it.l}</span>
        </div>
      ))}
    </div>
  );
}

function TopBar({ title, sub }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs text-neutral-500">{sub}</p>
        <h3 className="text-sm md:text-base font-bold text-white">{title}</h3>
      </div>
      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-2 px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-[10px] text-neutral-400"><Search className="h-3 w-3"/>Search…</div>
        <div className="relative"><Bell className="h-4 w-4 text-neutral-400"/><span className="absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full bg-primary animate-pulse"/></div>
        <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary to-amber-500"/>
      </div>
    </div>
  );
}

// 1. Dashboard
function DeskDashboard() {
  const bars = [40, 65, 48, 82, 55, 90, 72];
  return (
    <>
      <Sidebar active={0}/>
      <div className="flex-1 p-4">
        <TopBar title="Field Operations ⚡" sub="Monday, 15 June"/>
        <div className="mt-4 grid grid-cols-4 gap-2">
          {[{l:'Active reps',v:'124',d:'+12%',i:Users},{l:'Visits today',v:'1,284',d:'+34%',i:MapPin},{l:'Leads',v:'87',d:'+21%',i:Target},{l:'Revenue',v:'₹2.4L',d:'+18%',i:TrendingUp}].map((k,i)=>(
            <motion.div key={k.l} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.08}} className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2">
              <div className="flex items-center justify-between"><k.i className="h-3 w-3 text-primary"/><span className="text-[9px] text-emerald-400 font-semibold">{k.d}</span></div>
              <p className="mt-1 text-[9px] text-neutral-500">{k.l}</p>
              <p className="text-sm font-bold text-white">{k.v}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-5 gap-2">
          <div className="col-span-3 rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
            <div className="flex justify-between"><p className="text-[10px] font-semibold text-white">Weekly visits</p><span className="text-[9px] text-neutral-500">Last 7 days</span></div>
            <div className="mt-2 flex items-end gap-1.5 h-20">
              {bars.map((b, i) => <motion.div key={i} initial={{height:0}} animate={{height:`${b}%`}} transition={{delay:0.3+i*0.08,duration:0.6}} className={`flex-1 rounded-t ${i===5?'bg-primary':'bg-primary/30'}`}/>)}
            </div>
          </div>
          <div className="col-span-2 rounded-lg bg-[#0a1410] border border-white/[0.06] p-2 relative overflow-hidden">
            <p className="text-[10px] font-semibold text-white mb-1">Live team</p>
            <svg viewBox="0 0 200 110" className="w-full h-24">
              {[[40,40],[100,70],[150,50],[70,95],[160,90]].map(([x,y],i)=>(
                <g key={i}><circle cx={x} cy={y} r="3" fill="#FFD600"><animate attributeName="r" values="3;7;3" dur="2s" begin={`${i*0.3}s`} repeatCount="indefinite"/></circle></g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}

// 2. Live Map
function DeskMap() {
  return (
    <>
      <Sidebar active={1}/>
      <div className="flex-1 p-4">
        <TopBar title="Live Team Map" sub="5 reps currently on field"/>
        <div className="mt-3 rounded-lg bg-[#0a1410] border border-white/[0.06] p-2 relative overflow-hidden" style={{height:340}}>
          <svg viewBox="0 0 600 340" className="w-full h-full">
            <defs><pattern id="mgrid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,214,0,0.08)"/></pattern></defs>
            <rect width="600" height="340" fill="url(#mgrid)"/>
            <path d="M0,120 Q150,80 300,140 T600,100" stroke="rgba(255,255,255,0.2)" strokeWidth="6" fill="none"/>
            <path d="M0,240 Q200,200 350,260 T600,220" stroke="rgba(255,255,255,0.15)" strokeWidth="5" fill="none"/>
            <path d="M150,0 Q180,170 160,340" stroke="rgba(255,255,255,0.1)" strokeWidth="4" fill="none"/>
            {/* route */}
            <path d="M80,100 L180,140 L260,120 L340,180 L440,200" stroke="#FFD600" strokeWidth="2.5" strokeDasharray="6,4" fill="none" opacity="0.8"/>
            {[['Priya',80,100,'#34d399'],['Karan',180,140,'#FFD600'],['Neha',340,180,'#60a5fa'],['Amit',440,200,'#f472b6'],['Rahul',500,90,'#fbbf24']].map(([n,x,y,c],i)=>(
              <g key={i}>
                <circle cx={x} cy={y} r="6" fill={c}>
                  <animate attributeName="r" values="6;12;6" dur="2s" begin={`${i*0.4}s`} repeatCount="indefinite"/>
                  <animate attributeName="opacity" values="1;0.3;1" dur="2s" begin={`${i*0.4}s`} repeatCount="indefinite"/>
                </circle>
                <circle cx={x} cy={y} r="4" fill={c}/>
                <text x={x+10} y={y+3} fill="white" fontSize="10" fontWeight="600">{n}</text>
              </g>
            ))}
          </svg>
          <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-black/70 backdrop-blur text-[10px] text-white flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse"/>LIVE</div>
          <div className="absolute top-3 right-3 flex gap-1">
            {['Today','Week','Month'].map((t,i)=>(
              <span key={t} className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${i===0?'bg-primary text-black':'bg-black/50 text-neutral-400'}`}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// 3. Leads Pipeline (Kanban)
function DeskLeads() {
  const cols = [
    { t: 'New', c: 'text-neutral-400', n: 24, items: [{n:'Acme Corp',v:'₹2.4L',s:5},{n:'Globex Ltd',v:'₹80K',s:4}] },
    { t: 'Qualified', c: 'text-blue-400', n: 18, items: [{n:'Stark Ind.',v:'₹5.1L',s:5},{n:'Wayne Ent.',v:'₹3.2L',s:4}] },
    { t: 'Hot 🔥', c: 'text-primary', n: 12, items: [{n:'Hooli Tech',v:'₹8.2L',s:5},{n:'Initech',v:'₹4.0L',s:5}] },
    { t: 'Won', c: 'text-emerald-400', n: 7, items: [{n:'Pied Piper',v:'₹12L',s:5}] },
  ];
  return (
    <>
      <Sidebar active={3}/>
      <div className="flex-1 p-4">
        <TopBar title="Leads Pipeline" sub="61 active deals • ₹48L pipeline"/>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {cols.map((col, ci) => (
            <div key={col.t} className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2 min-h-[300px]">
              <div className="flex items-center justify-between mb-2">
                <p className={`text-[10px] font-bold ${col.c}`}>{col.t}</p>
                <span className="text-[9px] text-neutral-500 bg-white/5 px-1.5 rounded">{col.n}</span>
              </div>
              <div className="space-y-1.5">
                {col.items.map((item, i) => (
                  <motion.div key={i} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:ci*0.1+i*0.05}} className="rounded-md bg-black/40 border border-white/[0.06] p-2">
                    <p className="text-[10px] text-white font-semibold truncate">{item.n}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-[10px] text-primary font-bold">{item.v}</p>
                      <div className="flex gap-0.5">{[1,2,3,4,5].map(s=><Star key={s} className={`h-2 w-2 ${s<=item.s?'text-primary':'text-neutral-700'}`} fill={s<=item.s?'currentColor':'none'}/>)}</div>
                    </div>
                  </motion.div>
                ))}
                <button className="w-full text-[9px] text-neutral-500 py-1 rounded border border-dashed border-white/10 hover:text-primary hover:border-primary/30">+ Add</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// 4. Attendance / Leave
function DeskAttendance() {
  const team = [
    { n: 'Priya S.', st: 'Present', c: 'text-emerald-400', bg: 'bg-emerald-400/10', t: '09:02 AM' },
    { n: 'Karan M.', st: 'Present', c: 'text-emerald-400', bg: 'bg-emerald-400/10', t: '08:45 AM' },
    { n: 'Neha R.', st: 'On Leave', c: 'text-primary', bg: 'bg-primary/10', t: 'Sick leave' },
    { n: 'Amit K.', st: 'Late', c: 'text-orange-400', bg: 'bg-orange-400/10', t: '10:14 AM' },
    { n: 'Riya P.', st: 'Present', c: 'text-emerald-400', bg: 'bg-emerald-400/10', t: '09:00 AM' },
  ];
  return (
    <>
      <Sidebar active={4}/>
      <div className="flex-1 p-4">
        <TopBar title="Attendance & Leave" sub="Monday, 15 June"/>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {[{l:'Present',v:'118',c:'text-emerald-400'},{l:'On Leave',v:'4',c:'text-primary'},{l:'Late',v:'2',c:'text-orange-400'},{l:'Holidays left',v:'9',c:'text-blue-400'}].map((s,i)=>(
            <div key={s.l} className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2.5">
              <p className="text-[9px] text-neutral-500">{s.l}</p><p className={`text-xl font-bold ${s.c}`}>{s.v}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="col-span-2 rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
            <p className="text-[10px] font-semibold text-white mb-2">Today's attendance</p>
            <div className="space-y-1.5">
              {team.map((p,i)=>(
                <motion.div key={i} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.08}} className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary to-amber-500 flex-shrink-0"/>
                  <p className="text-[10px] text-white flex-1">{p.n}</p>
                  <span className={`text-[9px] px-2 py-0.5 rounded-md ${p.bg} ${p.c} font-semibold`}>{p.st}</span>
                  <span className="text-[9px] text-neutral-500 w-20 text-right">{p.t}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-primary/15 to-transparent border border-primary/20 p-3">
            <Plane className="h-4 w-4 text-primary"/>
            <p className="text-[10px] font-semibold text-white mt-2">Upcoming holidays</p>
            <div className="mt-2 space-y-1.5">
              {[{d:'Jun 26',n:'Eid'},{d:'Aug 15',n:'Independence Day'},{d:'Oct 02',n:'Gandhi Jayanti'}].map(h=>(
                <div key={h.d} className="flex items-center justify-between text-[10px]"><span className="text-neutral-400">{h.n}</span><span className="text-primary font-semibold">{h.d}</span></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// 5. Sales Reports
function DeskReports() {
  const bars = [30, 55, 45, 72, 60, 88, 68, 92, 75, 85, 78, 95];
  return (
    <>
      <Sidebar active={5}/>
      <div className="flex-1 p-4">
        <TopBar title="Sales Reports" sub="Year-to-date performance"/>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[{l:'Revenue',v:'₹1.24Cr',d:'+42%',i:DollarSign},{l:'Deals Won',v:'487',d:'+28%',i:Check},{l:'Avg Deal',v:'₹2.55L',d:'+11%',i:TrendingUp}].map((k,i)=>(
            <div key={k.l} className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <div className="flex items-center justify-between"><k.i className="h-4 w-4 text-primary"/><span className="text-[10px] text-emerald-400 font-bold">{k.d}</span></div>
              <p className="text-[10px] text-neutral-500 mt-1">{k.l}</p>
              <p className="text-lg font-bold text-white">{k.v}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] font-semibold text-white">Monthly revenue 2025</p>
            <span className="text-[9px] text-primary">View detail →</span>
          </div>
          <div className="flex items-end gap-1.5 h-28">
            {bars.map((b, i) => (
              <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${b}%` }} transition={{ delay: i * 0.05, duration: 0.6 }}
                className={`flex-1 rounded-t ${i === 11 ? 'bg-primary shadow-lg shadow-primary/40' : 'bg-primary/30'}`}/>
            ))}
          </div>
          <div className="mt-1 flex gap-1.5 text-[8px] text-neutral-500">
            {['J','F','M','A','M','J','J','A','S','O','N','D'].map((m,i)=><span key={i} className="flex-1 text-center">{m}</span>)}
          </div>
        </div>
        <div className="mt-3 rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
          <p className="text-[10px] font-semibold text-white mb-2">Top performers this month</p>
          {[{n:'Priya Sharma',v:'₹12.4L',p:96},{n:'Karan Mehta',v:'₹9.8L',p:76},{n:'Neha Reddy',v:'₹7.2L',p:56}].map((t,i)=>(
            <div key={i} className="mt-1.5">
              <div className="flex items-center justify-between mb-0.5"><p className="text-[10px] text-white">{t.n}</p><p className="text-[10px] text-primary font-bold">{t.v}</p></div>
              <div className="h-1 rounded-full bg-white/5 overflow-hidden"><motion.div initial={{width:0}} animate={{width:`${t.p}%`}} transition={{delay:0.5+i*0.1,duration:0.8}} className="h-full bg-primary rounded-full"/></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// 6. Detailed Attendance Report
function DeskAttendanceDetail() {
  const records = [
    { n: 'Priya Sharma', in: '09:02', out: '18:15', hrs: '9h 13m', ot: '1h 13m', s: 'ontime', c: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { n: 'Karan Mehta', in: '08:45', out: '18:30', hrs: '9h 45m', ot: '1h 45m', s: 'ontime', c: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { n: 'Neha Reddy', in: '—', out: '—', hrs: 'Sick leave', ot: '—', s: 'leave', c: 'text-primary', bg: 'bg-primary/10' },
    { n: 'Amit Kumar', in: '10:14', out: '17:50', hrs: '7h 36m', ot: '—', s: 'late', c: 'text-orange-400', bg: 'bg-orange-400/10' },
    { n: 'Riya Patel', in: '09:00', out: '18:05', hrs: '9h 05m', ot: '05m', s: 'ontime', c: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { n: 'Vikram Joshi', in: '08:55', out: '18:20', hrs: '9h 25m', ot: '25m', s: 'ontime', c: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  ];
  return (
    <>
      <Sidebar active={4}/>
      <div className="flex-1 p-4">
        <TopBar title="Attendance Report" sub="Detailed time logs • 15 June 2025"/>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {[{l:'Avg in',v:'9:04 AM',c:'text-emerald-400'},{l:'Avg out',v:'6:12 PM',c:'text-primary'},{l:'Avg hrs',v:'9h 08m',c:'text-white'},{l:'Total OT',v:'42h',c:'text-amber-400'},{l:'Compliance',v:'96%',c:'text-emerald-400'}].map((s,i)=>(
            <motion.div key={s.l} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.07}} className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2.5">
              <p className="text-[9px] text-neutral-500">{s.l}</p>
              <p className={`text-sm font-bold ${s.c}`}>{s.v}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-white/[0.03] border border-white/[0.06] overflow-hidden">
          <div className="grid grid-cols-[1.4fr_0.7fr_0.7fr_0.8fr_0.6fr_0.8fr] gap-2 px-3 py-2 border-b border-white/[0.06] text-[9px] text-neutral-500 font-semibold uppercase">
            <span>Employee</span><span>Check In</span><span>Check Out</span><span>Total hrs</span><span>OT</span><span>Status</span>
          </div>
          {records.map((r, i) => (
            <motion.div key={i} initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}} transition={{delay:0.2+i*0.06}}
              className="grid grid-cols-[1.4fr_0.7fr_0.7fr_0.8fr_0.6fr_0.8fr] gap-2 px-3 py-2 border-b border-white/[0.03] text-[10px] items-center hover:bg-white/[0.02]">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-gradient-to-br from-primary to-amber-500 flex-shrink-0"/>
                <span className="text-white truncate">{r.n}</span>
              </div>
              <span className="text-neutral-400 font-mono">{r.in}</span>
              <span className="text-neutral-400 font-mono">{r.out}</span>
              <span className="text-white">{r.hrs}</span>
              <span className="text-primary font-semibold">{r.ot}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-md ${r.bg} ${r.c} font-semibold w-fit`}>{r.s === 'ontime' ? '✓ On time' : r.s === 'leave' ? '🏥 Leave' : '⚠ Late'}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

// 7. Team Map with Person Cards
function DeskTeamMap() {
  const people = [
    { n: 'Priya S.', loc: 'Indiranagar, BLR', x: 120, y: 80, visits: 8, c: '#34d399', col: 'from-emerald-400 to-teal-500' },
    { n: 'Karan M.', loc: 'Koramangala, BLR', x: 250, y: 140, visits: 6, c: '#FFD600', col: 'from-primary to-amber-500' },
    { n: 'Neha R.', loc: 'Whitefield, BLR', x: 420, y: 100, visits: 9, c: '#60a5fa', col: 'from-blue-400 to-indigo-500' },
    { n: 'Amit K.', loc: 'HSR Layout, BLR', x: 340, y: 220, visits: 5, c: '#f472b6', col: 'from-pink-400 to-rose-500' },
    { n: 'Vikram J.', loc: 'Jayanagar, BLR', x: 180, y: 260, visits: 7, c: '#a78bfa', col: 'from-violet-400 to-purple-500' },
  ];
  return (
    <>
      <Sidebar active={2}/>
      <div className="flex-1 p-4">
        <TopBar title="Team on Field" sub="5 members active • Click marker for details"/>
        <div className="mt-3 grid grid-cols-3 gap-3">
          <div className="col-span-2 rounded-lg bg-[#0a1410] border border-white/[0.06] relative overflow-hidden" style={{height: 340}}>
            <svg viewBox="0 0 600 340" className="w-full h-full">
              <defs><pattern id="tmgrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,214,0,0.08)"/></pattern></defs>
              <rect width="600" height="340" fill="url(#tmgrid)"/>
              {/* roads */}
              <path d="M0,120 Q150,90 320,130 T600,110" stroke="rgba(255,255,255,0.18)" strokeWidth="5" fill="none"/>
              <path d="M0,240 Q200,210 380,250 T600,230" stroke="rgba(255,255,255,0.13)" strokeWidth="4" fill="none"/>
              <path d="M200,0 Q220,170 210,340" stroke="rgba(255,255,255,0.1)" strokeWidth="3" fill="none"/>
              <path d="M400,0 Q420,170 410,340" stroke="rgba(255,255,255,0.08)" strokeWidth="3" fill="none"/>
              {/* connecting dashed route */}
              <path d="M120,80 L250,140 L340,220 L180,260" stroke="#FFD600" strokeWidth="1.5" strokeDasharray="4,3" fill="none" opacity="0.5"/>
              {people.map((p, i) => (
                <g key={p.n}>
                  {/* pulse */}
                  <circle cx={p.x} cy={p.y} r="8" fill={p.c} opacity="0.25">
                    <animate attributeName="r" values="8;20;8" dur="2.5s" begin={`${i*0.4}s`} repeatCount="indefinite"/>
                    <animate attributeName="opacity" values="0.4;0;0.4" dur="2.5s" begin={`${i*0.4}s`} repeatCount="indefinite"/>
                  </circle>
                  <circle cx={p.x} cy={p.y} r="6" fill={p.c}/>
                  <circle cx={p.x} cy={p.y} r="2.5" fill="white"/>
                  {/* name label */}
                  <g>
                    <rect x={p.x + 10} y={p.y - 10} width={p.n.length * 6 + 10} height="18" rx="4" fill="rgba(0,0,0,0.8)" stroke={p.c} strokeWidth="1"/>
                    <text x={p.x + 15} y={p.y + 2} fill="white" fontSize="10" fontWeight="700">{p.n}</text>
                  </g>
                </g>
              ))}
            </svg>
            <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-black/70 backdrop-blur text-[10px] text-white flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse"/>LIVE • Bengaluru
            </div>
          </div>
          <div className="space-y-1.5 overflow-hidden">
            <p className="text-[10px] font-semibold text-white uppercase tracking-wide">Team directory</p>
            {people.map((p, i) => (
              <motion.div key={p.n} initial={{opacity:0,x:10}} animate={{opacity:1,x:0}} transition={{delay:i*0.1}}
                className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2 flex items-center gap-2 hover:border-primary/30 cursor-pointer">
                <div className={`h-8 w-8 rounded-full bg-gradient-to-br ${p.col} flex items-center justify-center text-[10px] font-bold text-black flex-shrink-0`}>
                  {p.n.split(' ').map(x=>x[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-white font-semibold truncate">{p.n}</p>
                  <p className="text-[9px] text-neutral-500 truncate">{p.loc}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[10px] text-primary font-bold">{p.visits}</p>
                  <p className="text-[8px] text-neutral-500">visits</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// 8. Team Calendar
function DeskCalendar() {
  const days = Array.from({length: 35}, (_, i) => i - 1); // simulate June start
  const today = 15;
  const events = {
    3: [{ t: 'Priya leave', c: 'bg-primary/80' }],
    7: [{ t: 'Team meet', c: 'bg-blue-500/80' }],
    11: [{ t: 'Eid 🌙', c: 'bg-rose-500/80' }],
    12: [{ t: 'Neha leave', c: 'bg-primary/80' }],
    15: [{ t: 'Quarterly review', c: 'bg-emerald-500/80' }, { t: 'Client: Acme', c: 'bg-blue-500/80' }],
    18: [{ t: 'Karan leave', c: 'bg-primary/80' }],
    22: [{ t: 'Team outing', c: 'bg-purple-500/80' }],
    26: [{ t: 'Eid-al-Adha', c: 'bg-rose-500/80' }],
    28: [{ t: 'Sales closing', c: 'bg-emerald-500/80' }],
  };

  return (
    <>
      <Sidebar active={4}/>
      <div className="flex-1 p-4">
        <TopBar title="Team Calendar" sub="June 2025 • Leaves, holidays, events"/>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="h-6 w-6 rounded-md bg-white/[0.05] border border-white/[0.06] flex items-center justify-center text-xs text-white">‹</button>
            <p className="text-sm font-bold text-white">June 2025</p>
            <button className="h-6 w-6 rounded-md bg-white/[0.05] border border-white/[0.06] flex items-center justify-center text-xs text-white">›</button>
          </div>
          <div className="flex items-center gap-3 text-[10px]">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-primary/80"/><span className="text-neutral-400">Leave</span></span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-rose-500/80"/><span className="text-neutral-400">Holiday</span></span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-emerald-500/80"/><span className="text-neutral-400">Event</span></span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-blue-500/80"/><span className="text-neutral-400">Meeting</span></span>
          </div>
        </div>

        <div className="mt-3 rounded-lg border border-white/[0.06] overflow-hidden">
          <div className="grid grid-cols-7 bg-black/40">
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
              <div key={d} className="px-2 py-1.5 text-[9px] text-neutral-500 font-bold uppercase text-center border-r border-white/[0.04] last:border-r-0">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 bg-white/[0.01]">
            {days.map((d, i) => {
              const valid = d >= 1 && d <= 30;
              const isToday = d === today;
              const dayEvents = events[d] || [];
              return (
                <motion.div
                  key={i}
                  initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.01*i}}
                  className={`min-h-[54px] p-1.5 border-t border-r border-white/[0.04] last:border-r-0 ${isToday ? 'bg-primary/10 ring-1 ring-primary/40' : ''} ${!valid ? 'opacity-30' : ''}`}
                >
                  <div className={`text-[10px] font-bold ${isToday ? 'text-primary' : valid ? 'text-white' : 'text-neutral-700'}`}>
                    {valid ? d : d <= 0 ? 31 + d : d - 30}
                  </div>
                  <div className="mt-0.5 space-y-0.5">
                    {dayEvents.slice(0,2).map((ev, k) => (
                      <div key={k} className={`text-[8px] text-white truncate rounded px-1 py-0.5 ${ev.c}`}>{ev.t}</div>
                    ))}
                    {dayEvents.length > 2 && <p className="text-[8px] text-neutral-500">+{dayEvents.length-2} more</p>}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

const deskScreens = [
  { key: 'dashboard', label: 'Dashboard', icon: Home, Component: DeskDashboard, url: 'app.punchdesk.tech/dashboard', desc: 'Real-time KPIs, weekly visits chart, and live team locations on a single screen' },
  { key: 'map', label: 'Live Team Map', icon: MapPin, Component: DeskMap, url: 'app.punchdesk.tech/live-map', desc: 'Track every field rep\'s location and route in real time — with history playback' },
  { key: 'leads', label: 'Leads Pipeline', icon: Target, Component: DeskLeads, url: 'app.punchdesk.tech/leads', desc: 'Drag-and-drop Kanban with lead scoring, deal value, and smart filters' },
  { key: 'attendance', label: 'Attendance', icon: Calendar, Component: DeskAttendance, url: 'app.punchdesk.tech/attendance', desc: 'One-glance attendance board with leave requests and holiday calendar' },
  { key: 'reports', label: 'Sales Reports', icon: BarChart3, Component: DeskReports, url: 'app.punchdesk.tech/reports', desc: 'Year-over-year revenue, top performers, and exportable reports' },
  { key: 'attendanceDetail', label: 'Attendance Log', icon: Clock, Component: DeskAttendanceDetail, url: 'app.punchdesk.tech/attendance/log', desc: 'Detailed check-in/out times, total hours, overtime, and compliance at a glance' },
  { key: 'teamMap', label: 'Team Directory', icon: Users, Component: DeskTeamMap, url: 'app.punchdesk.tech/team-map', desc: 'Live field map with every team member tagged by name, location, and daily visits' },
  { key: 'calendar', label: 'Team Calendar', icon: Calendar, Component: DeskCalendar, url: 'app.punchdesk.tech/calendar', desc: 'Unified calendar with leaves, holidays, client meetings, and team events' },
];

export default function ShowcaseDesktop() {
  const [active, setActive] = useState(0);
  const Active = deskScreens[active].Component;

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute right-1/4 top-0 h-[500px] w-[700px] rounded-full bg-primary/10 blur-[120px]"/>
      <div className="container relative mx-auto max-w-7xl px-4 md:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium mb-6">
            <BarChart3 className="h-3.5 w-3.5 text-primary"/>
            <span>Command center for managers</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            One dashboard. <span className="text-gradient-yellow">Total control.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From live field ops to year-end reports — everything managers need, built for the web.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {deskScreens.map((s, i) => (
            <button key={s.key} onClick={() => setActive(i)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                active === i ? 'bg-primary text-black shadow-lg shadow-primary/30' : 'glass text-muted-foreground hover:text-white hover:border-primary/30'
              }`}>
              <s.icon className="h-3.5 w-3.5"/>{s.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={deskScreens[active].key}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.4 }}
            className="relative max-w-5xl mx-auto">
            <div className="absolute -inset-8 bg-primary/15 blur-3xl -z-10 rounded-full"/>

            {/* Floating sticker: live */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="absolute -top-4 -right-4 md:-right-10 z-30 rounded-xl bg-emerald-500 text-black px-3 py-1.5 text-xs font-bold shadow-xl shadow-emerald-500/30 flex items-center gap-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-black animate-pulse"/>
              LIVE DATA
            </motion.div>

            {/* Floating sticker: + updates */}
            <motion.div
              animate={{ y: [0, 6, 0], rotate: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-5 -left-4 md:-left-10 z-30 rounded-xl glass-strong border-primary/30 px-3 py-2 hidden sm:block"
            >
              <p className="text-[10px] text-muted-foreground">Updated just now</p>
              <p className="text-sm font-bold text-primary">+24 new leads</p>
            </motion.div>

            <Frame url={deskScreens[active].url}>
              <Active/>
            </Frame>
          </motion.div>
        </AnimatePresence>

        <motion.p key={deskScreens[active].key + '_d'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="mt-10 text-center text-muted-foreground max-w-2xl mx-auto">
          <span className="text-primary font-semibold">{deskScreens[active].label}:</span> {deskScreens[active].desc}
        </motion.p>
      </div>
    </section>
  );
}
