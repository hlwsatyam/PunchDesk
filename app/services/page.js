import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MapPin, Target, FileText, Zap, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Services — Field Operations Made Simple',
  description: 'Explore PunchDesk’s suite of services: Employee Tracking, Lead Management, Reporting System, and Workflow Automation.',
  alternates: { canonical: 'https://punchdesk.tech/services' },
};

const services = [
  {
    icon: MapPin,
    title: 'Employee Tracking',
    desc: 'GPS attendance, live location monitoring, geofenced check-ins, and route optimization — all in one field-ready mobile app.',
    bullets: ['Real-time GPS', 'Geofencing', 'Route playback', 'Offline sync'],
  },
  {
    icon: Target,
    title: 'Lead Management',
    desc: 'Capture leads in the field with one tap. Auto-enrich, score with AI, and route to the right rep in seconds.',
    bullets: ['Business card scanning', 'AI lead scoring', 'Auto-assignment', 'Pipeline tracking'],
  },
  {
    icon: FileText,
    title: 'Reporting System',
    desc: 'Daily, weekly, and monthly reports generated automatically. Custom dashboards your team will actually open.',
    bullets: ['Auto-generated DSR', 'Custom dashboards', 'Excel / PDF export', 'Revenue attribution'],
  },
  {
    icon: Zap,
    title: 'Automation Features',
    desc: 'Trigger follow-ups, auto-route tasks, and eliminate repetitive work with no-code workflows.',
    bullets: ['Drag-and-drop builder', 'SMS & email triggers', 'Zapier & API', 'Conditional logic'],
  },
];

export default function Services() {
  return (
    <div className="relative pt-32 pb-20">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="container relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center rounded-full glass px-4 py-1.5 text-xs font-medium mb-6">
            <span className="text-primary">Services</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Everything you need.<br />
            <span className="text-gradient-yellow">Nothing you don’t.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Four focused services that replace a dozen disconnected tools.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div key={s.title} className="glass rounded-2xl p-8 hover:border-primary/30 transition-all hover:-translate-y-1">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center shadow-lg shadow-primary/30">
                <s.icon className="h-7 w-7 text-black" />
              </div>
              <h2 className="mt-6 text-2xl font-bold">{s.title}</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{s.desc}</p>
              <ul className="mt-5 grid grid-cols-2 gap-y-2 gap-x-4">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-foreground/85">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 glass-strong rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/10" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to unify your field operations?</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              See how PunchDesk can work for your team in a 20-minute personalized demo.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/30 h-12 px-8">
                  Book a Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
