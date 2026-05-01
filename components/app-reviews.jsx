'use client';

import { motion } from 'framer-motion';
import { Star, ThumbsUp } from 'lucide-react';
import PlayStoreBadge from './play-store-badge';

const reviews = [
  { name: 'Rohit S.', initials: 'RS', color: 'from-amber-400 to-orange-500', rating: 5, date: '2 days ago', text: 'Bahut badiya app! GPS check-in perfect kaam karta hai. Lead capture ekdum fast.' },
  { name: 'Anjali M.', initials: 'AM', color: 'from-pink-400 to-purple-500', rating: 5, date: '1 week ago', text: 'Our 40-person sales team shifted from Excel to PunchDesk. Daily reports self-generate now. 10/10.' },
  { name: 'Vikram J.', initials: 'VJ', color: 'from-emerald-400 to-teal-500', rating: 5, date: '3 weeks ago', text: 'Offline mode mast hai — remote area mein bhi attendance register hota hai. Support bhi quick.' },
  { name: 'Meera K.', initials: 'MK', color: 'from-primary to-yellow-600', rating: 4, date: '1 month ago', text: 'Very intuitive UI. Would love a dark mode on the web dashboard too!' },
];

const ratingDist = [
  { stars: 5, pct: 84 },
  { stars: 4, pct: 11 },
  { stars: 3, pct: 3 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 1 },
];

export default function AppReviews() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="container relative mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium mb-6">
            <Star className="h-3.5 w-3.5 text-primary" fill="currentColor" />
            <span>4.7 on Google Play</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Field reps <span className="text-gradient-yellow">love it.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            15,000+ installs. Real reviews from real users on the Play Store.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[360px_1fr] gap-8 items-start">
          {/* Rating summary card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-6 lg:sticky lg:top-24"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-bold text-gradient-yellow">4.7</span>
              <span className="text-sm text-muted-foreground">/ 5</span>
            </div>
            <div className="flex items-center gap-1 mt-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-4 w-4 text-primary" fill="currentColor" />
              ))}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Based on 2,847 reviews</p>

            <div className="mt-5 space-y-2">
              {ratingDist.map((r) => (
                <div key={r.stars} className="flex items-center gap-2 text-xs">
                  <span className="w-3 text-muted-foreground">{r.stars}</span>
                  <Star className="h-3 w-3 text-muted-foreground" />
                  <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${r.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                  <span className="w-8 text-right text-muted-foreground">{r.pct}%</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-white/[0.08]">
              <p className="text-sm font-semibold mb-3">Download the app</p>
              <PlayStoreBadge size="lg" className="w-full justify-center" />
              <p className="mt-3 text-[11px] text-center text-muted-foreground">
                15,000+ downloads • Android 7.0+
              </p>
            </div>
          </motion.div>

          {/* Reviews grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {reviews.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-5 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className={`h-10 w-10 rounded-full bg-gradient-to-br ${r.color} flex items-center justify-center font-bold text-black text-sm flex-shrink-0`}>
                    {r.initials}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">{r.name}</p>
                      <span className="text-[10px] text-muted-foreground">{r.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-3 w-3 ${s <= r.rating ? 'text-primary' : 'text-muted-foreground/30'}`}
                          fill={s <= r.rating ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-foreground/85 leading-relaxed">“{r.text}”</p>
                <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <ThumbsUp className="h-3 w-3" /> Helpful
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
