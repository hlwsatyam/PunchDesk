'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const plans = [
  {
    name: 'Starter',
    price: '₹999',
    period: '/user/month',
    desc: 'For small teams getting started with field ops.',
    features: ['Up to 10 users', 'GPS attendance', 'Basic lead capture', 'Daily reports', 'Email support'],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Growth',
    price: '₹1,999',
    period: '/user/month',
    desc: 'For growing teams that need automation.',
    features: ['Unlimited users', 'Geofencing', 'Advanced lead scoring', 'Custom reports', 'Workflow automation', 'Priority support', 'API access'],
    cta: 'Get Demo',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'For large orgs with complex needs.',
    features: ['Everything in Growth', 'Dedicated account manager', 'Custom integrations', 'SSO / SAML', 'SLA guarantee', '24/7 phone support'],
    cta: 'Talk to Sales',
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="absolute left-1/2 top-1/3 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="container relative mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Simple, <span className="text-gradient-yellow">honest pricing</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No hidden fees. No user minimums. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                'relative rounded-2xl p-8 flex flex-col',
                p.popular
                  ? 'bg-gradient-to-b from-primary/10 to-transparent border-2 border-primary/40 shadow-2xl shadow-primary/20'
                  : 'glass'
              )}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight">{p.price}</span>
                <span className="text-sm text-muted-foreground">{p.period}</span>
              </div>
              <Link href="/contact" className="block mt-6">
                <Button
                  onClick={() => typeof window !== 'undefined' && window.trackCTA?.(`pricing_${p.name}`)}
                  className={cn(
                    'w-full h-11',
                    p.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30'
                      : 'bg-white/5 hover:bg-white/10 border border-white/15'
                  )}
                >
                  {p.cta}
                </Button>
              </Link>
              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
