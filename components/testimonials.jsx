'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'PunchDesk cut our daily reporting time from 2 hours to 10 minutes. Our reps actually love using it — a first.',
    name: 'Arjun Mehta',
    role: 'VP Sales, BrightFin Ltd.',
    initials: 'AM',
    color: 'from-primary to-amber-500',
  },
  {
    quote: 'The GPS attendance + lead capture combo is a game-changer. We saw a 34% bump in field conversions in one quarter.',
    name: 'Priya Raghavan',
    role: 'COO, Nexa Logistics',
    initials: 'PR',
    color: 'from-pink-400 to-rose-500',
  },
  {
    quote: 'We replaced three different tools with PunchDesk and saved ₹8L/year. Best SaaS decision of 2025.',
    name: 'Karan Shah',
    role: 'Founder, FieldForce.io',
    initials: 'KS',
    color: 'from-emerald-400 to-teal-500',
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Loved by <span className="text-gradient-yellow">2,500+ teams</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Don&apos;t just take our word for it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-7 flex flex-col"
            >
              <Quote className="h-8 w-8 text-primary/60" />
              <p className="mt-4 text-foreground/90 leading-relaxed flex-1">“{t.quote}”</p>
              <div className="mt-6 pt-6 border-t border-white/[0.08] flex items-center gap-3">
                <div className={`h-11 w-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-bold text-black text-sm ring-2 ring-primary/20`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
