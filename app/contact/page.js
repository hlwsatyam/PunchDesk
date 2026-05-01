'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send, Calendar, Zap, Star, Download, Smartphone } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import MockPhone from '@/components/mock-phone';
import PlayStoreBadge from '@/components/play-store-badge';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('failed');
      toast.success('Message sent! We\u2019ll reply within 24h.');
      setForm({ name: '', email: '', message: '' });
      if (typeof window !== 'undefined') window.trackCTA?.('contact_form_submit');
    } catch {
      toast.error('Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="container relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center rounded-full glass px-4 py-1.5 text-xs font-medium mb-6">
            <span className="text-primary">Let&apos;s talk</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Book a <span className="text-gradient-yellow">demo</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Tell us about your team. We&apos;ll show you PunchDesk in action in under 20 minutes.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-[1fr_1.2fr] gap-8">
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6 flex gap-4">
              <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email us</p>
                <p className="font-semibold">hello@punchdesk.tech</p>
                <p className="text-xs text-muted-foreground mt-1">We respond within 24 hours.</p>
              </div>
            </div>
            <div className="glass rounded-2xl p-6 flex gap-4">
              <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Call sales</p>
                <p className="font-semibold">+91 98765 43210</p>
                <p className="text-xs text-muted-foreground mt-1">Mon&ndash;Fri, 9am&ndash;7pm IST</p>
              </div>
            </div>
            <div className="glass rounded-2xl p-6 flex gap-4">
              <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">HQ</p>
                <p className="font-semibold">Indiranagar, Bengaluru</p>
                <p className="text-xs text-muted-foreground mt-1">Karnataka, India 560038</p>
              </div>
            </div>
            <div className="glass-strong rounded-2xl p-6 border-primary/30">
              <div className="flex items-center gap-2 text-primary mb-2">
                <Calendar className="h-5 w-5" />
                <p className="text-sm font-semibold">Book a live demo</p>
              </div>
              <p className="text-sm text-muted-foreground">Prefer a scheduled walkthrough? Pick a slot and our product specialist will show you around.</p>
              <Button className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Schedule 20-min Demo
              </Button>
            </div>
          </div>

          <form onSubmit={submit} className="glass-strong rounded-2xl p-8 space-y-5">
            <div>
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Priya Singh"
                className="mt-1.5 bg-white/[0.03] border-white/10 h-11 focus-visible:ring-primary"
              />
            </div>
            <div>
              <Label htmlFor="email">Work email</Label>
              <Input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="priya@company.com"
                className="mt-1.5 bg-white/[0.03] border-white/10 h-11 focus-visible:ring-primary"
              />
            </div>
            <div>
              <Label htmlFor="message">How can we help?</Label>
              <Textarea
                id="message"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your team size and goals..."
                rows={6}
                className="mt-1.5 bg-white/[0.03] border-white/10 focus-visible:ring-primary resize-none"
              />
            </div>
            <Button type="submit" disabled={loading} size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/30 h-12">
              {loading ? 'Sending...' : <>Send Message <Send className="ml-2 h-4 w-4" /></>}
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              By submitting, you agree to our <a href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</a>.
            </p>
          </form>
        </div>

        {/* Download app hero block */}
        <div className="mt-24 relative rounded-3xl overflow-hidden glass-strong p-8 md:p-14">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/5" />
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/30 blur-3xl" />

          <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/15 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary mb-5">
                <Smartphone className="h-3.5 w-3.5"/> Mobile-first built for the field
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                Download the app<br/>
                <span className="text-gradient-yellow">your reps will actually open.</span>
              </h2>
              <p className="mt-5 text-muted-foreground max-w-lg leading-relaxed">
                GPS check-in, lead capture, expense tracking, leaves, sales reports and live team map — all in one beautiful app that works offline. Install it on every field rep&apos;s phone in under 60 seconds.
              </p>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 text-primary" fill="currentColor"/>)}
                </div>
                <span className="text-sm text-white font-semibold">4.7 / 5</span>
                <span className="text-xs text-muted-foreground">· 2,847 reviews</span>
                <span className="text-xs text-muted-foreground">· 15,000+ installs</span>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-start gap-3">
                <PlayStoreBadge size="lg" />
                <div className="flex items-center gap-3 rounded-xl glass border-white/10 px-4 py-3">
                  <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center">
                    <Download className="h-5 w-5 text-primary"/>
                  </div>
                  <div>
                    <p className="text-[11px] text-muted-foreground">Want a QR?</p>
                    <p className="text-sm font-semibold text-white">Scan & install on 100 phones</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-white/[0.08]">
                {[
                  { v: '60s', l: 'Setup time' },
                  { v: '15k+', l: 'Installs' },
                  { v: '4.7★', l: 'Rating' },
                ].map(s => (
                  <div key={s.l}>
                    <p className="text-2xl md:text-3xl font-bold text-primary">{s.v}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative flex justify-center"
            >
              {/* Floating sticker */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute top-4 -right-2 md:-right-6 z-30 rounded-2xl bg-primary text-black px-3 py-1.5 font-bold text-xs shadow-xl shadow-primary/40"
              >
                ⚡ Free forever plan
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, delay: 0.5 }}
                className="absolute bottom-10 -left-2 md:-left-6 z-30 rounded-2xl glass-strong border-primary/30 px-3 py-2"
              >
                <p className="text-[10px] text-muted-foreground">Last download</p>
                <p className="text-sm font-bold text-primary">3 min ago · Mumbai</p>
              </motion.div>
              <MockPhone />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
