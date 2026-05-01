'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PlayStoreBadge from '@/components/play-store-badge';

export default function CtaBanner() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl glass-strong p-10 md:p-16"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/10" />
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Ready to run your<br />field team like it’s <span className="text-gradient-yellow">2025?</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Join 2,500+ teams using PunchDesk to close more deals, track every visit, and ditch the spreadsheets forever.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Link href="/contact">
                <Button size="lg" onClick={() => typeof window !== 'undefined' && window.trackCTA?.('cta_banner_demo')} className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/40 h-12 px-8 text-base">
                  Book a Free Demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <PlayStoreBadge />
            </div>
            <p className="mt-6 text-xs text-muted-foreground">14-day free trial • No credit card required</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
