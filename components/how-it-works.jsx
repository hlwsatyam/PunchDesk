'use client';

import { motion } from 'framer-motion';
import { UserPlus, Smartphone, TrendingUp, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    title: 'Onboard your team',
    desc: 'Invite your field reps via SMS. They download the app from the Play Store and they\'re live in 60 seconds — no training required.',
    num: '01',
    stat: '60 sec',
    statLabel: 'setup time',
  },
  {
    icon: Smartphone,
    title: 'Capture in the field',
    desc: 'Check-in with GPS, log visits, capture leads, upload proof-of-work, apply for leave — all from their phone. Even offline.',
    num: '02',
    stat: '0 training',
    statLabel: 'needed',
  },
  {
    icon: TrendingUp,
    title: 'Convert with insights',
    desc: 'Real-time dashboards surface hot leads, lagging reps, and revenue opportunities. Act fast, win more deals.',
    num: '03',
    stat: '+34%',
    statLabel: 'avg. conversion lift',
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute left-0 top-1/3 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium mb-6">
            <span className="text-primary">How it works</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Up and running in{' '}
            <span className="text-gradient-yellow">minutes</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Three simple steps. No IT team, no month-long implementation.
          </p>
        </motion.div>

        {/* Connector line (desktop only) */}
        <div className="relative">
          <div className="hidden md:block absolute top-16 left-[12%] right-[12%] h-px">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-primary/0 via-primary/60 to-primary/0"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="relative"
              >
                <div className="glass rounded-2xl p-7 h-full hover:border-primary/30 transition-all hover:-translate-y-1">
                  {/* Num badge */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center shadow-xl shadow-primary/30">
                      <step.icon className="h-7 w-7 text-black" />
                    </div>
                    <span className="text-5xl font-black text-white/[0.06] leading-none">{step.num}</span>
                  </div>

                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{step.desc}</p>

                  <div className="mt-6 pt-6 border-t border-white/[0.06] flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-primary">{step.stat}</span>
                    <span className="text-xs text-muted-foreground">{step.statLabel}</span>
                  </div>
                </div>

                {/* Arrow connector (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:flex absolute top-1/2 -right-4 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-primary/20 items-center justify-center border border-primary/30">
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
