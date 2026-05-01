'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MockPhone from '@/components/mock-phone';
import PlayStoreBadge from '@/components/play-store-badge';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-primary/20 blur-[120px] opacity-60" />
      <div className="absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>New — AI-powered lead scoring just dropped</span>
            </motion.div>

            <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              Track.{' '}
              <span className="text-gradient-yellow">Capture.</span>{' '}
              Convert.
            </h1>

            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Manage your field team, leads, and reports — all in one place. Built for sales teams who refuse to lose deals in spreadsheets.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/contact">
                <Button
                  size="lg"
                  onClick={() => typeof window !== 'undefined' && window.trackCTA?.('hero_get_demo')}
                  className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/30 group text-base h-12 px-7"
                >
                  Get Demo
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <PlayStoreBadge />
            </div>

            <div className="mt-10 flex items-center gap-6 flex-wrap">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-gradient-to-br from-primary to-yellow-600" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-primary">
                  {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">Trusted by 2,500+ growing teams</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <MockPhone />

            {/* Floating cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -left-2 top-10 glass-strong rounded-2xl p-4 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Live tracking</p>
                  <p className="text-sm font-semibold">124 field reps online</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -right-2 bottom-8 glass-strong rounded-2xl p-4 hidden md:block"
            >
              <p className="text-xs text-muted-foreground">Today</p>
              <p className="text-2xl font-bold text-primary">₹2.4L</p>
              <p className="text-xs text-muted-foreground">Revenue booked</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Logos strip */}
        <div className="mt-20 pt-10 border-t border-white/[0.06]">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-6">Powering sales teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-60">
            {['Acme Co', 'Globex', 'Stark Ind.', 'Wayne Ent.', 'Hooli', 'Initech'].map((n) => (
              <span key={n} className="text-lg font-bold tracking-tight text-muted-foreground">{n}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
