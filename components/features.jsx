'use client';

import { motion } from 'framer-motion';
import { MapPin, Users, Target, FileText, Bell, Zap } from 'lucide-react';

const features = [
  { icon: MapPin, title: 'GPS Attendance Tracking', desc: 'Real-time location check-ins with geofencing. Know who’s on site, on time, every time.', color: 'from-yellow-400 to-amber-500' },
  { icon: Users, title: 'Field Employee Monitoring', desc: 'Live dashboard of every field rep’s route, visits, and productivity throughout the day.', color: 'from-amber-400 to-orange-500' },
  { icon: Target, title: 'Lead Capture System', desc: 'Snap a business card, scan a form, or log a walk-in. Leads instantly in your CRM.', color: 'from-yellow-500 to-yellow-300' },
  { icon: FileText, title: 'Daily Reports', desc: 'Auto-generated end-of-day summaries with visits, conversions, and revenue metrics.', color: 'from-yellow-300 to-amber-400' },
  { icon: Bell, title: 'Smart Notifications', desc: 'Intelligent alerts for missed visits, hot leads, and team milestones — not spam.', color: 'from-amber-500 to-yellow-400' },
  { icon: Zap, title: 'Workflow Automation', desc: 'Trigger follow-ups, auto-assign leads, and eliminate repetitive busywork forever.', color: 'from-yellow-400 to-primary' },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium mb-6">
            <Zap className="h-3.5 w-3.5 text-primary" fill="currentColor" />
            <span>Everything your field team needs</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            One platform.{' '}
            <span className="text-gradient-yellow">Zero chaos.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Replace 5 disconnected tools with one focused product built for how your team actually works in the field.
          </p>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group relative rounded-2xl glass p-7 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className={`relative h-12 w-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center shadow-lg shadow-primary/20`}>
                <f.icon className="h-6 w-6 text-black" />
              </div>
              <h3 className="relative mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="relative mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
