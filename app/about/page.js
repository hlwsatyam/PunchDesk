import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Target, Users, Zap, TrendingUp } from 'lucide-react';
import MockDashboard from '@/components/mock-dashboard';

export const metadata = {
  title: 'About PunchDesk — Our Mission & Story',
  description: 'We’re building the operating system for field teams. Learn about PunchDesk’s mission, vision, and the team behind the product.',
  alternates: { canonical: 'https://punchdesk.tech/about' },
};

const values = [
  { icon: Target, title: 'Obsessed with the rep', desc: 'Every feature is stress-tested by field teams before it ships. If reps don’t love it, we don’t ship it.' },
  { icon: Users, title: 'Built in the open', desc: 'We ship publicly, document openly, and listen to customers like they’re on the team — because they are.' },
  { icon: Zap, title: 'Speed as a feature', desc: 'Field teams don’t have time for laggy software. Every screen loads in under 200ms — or we fix it.' },
  { icon: TrendingUp, title: 'Outcomes, not vanity', desc: 'We measure our success by how much more pipeline your team closes — not how many logins you have.' },
];

export default function About() {
  return (
    <div className="relative pt-32 pb-20">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="container relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center rounded-full glass px-4 py-1.5 text-xs font-medium mb-6">
            <span className="text-primary">About PunchDesk</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Building the <span className="text-gradient-yellow">operating system</span> for field teams
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            PunchDesk was born out of a simple frustration: field sales teams were running on spreadsheets, WhatsApp, and hope. We decided to build something better.
          </p>
        </div>

        <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <MockDashboard />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our mission</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Give every field team — from a 5-person startup to a 500-person enterprise — the tools to run like a world-class operation.
            </p>
            <h3 className="mt-8 text-2xl font-bold tracking-tight">Our vision</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              A world where no rep loses a lead, no manager flies blind, and no deal dies in a spreadsheet. One platform. Zero friction.
            </p>
            <h3 className="mt-8 text-2xl font-bold tracking-tight">Why PunchDesk</h3>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li>• Built by operators who’ve run field teams, not just observed them.</li>
              <li>• 10x faster onboarding than legacy CRMs.</li>
              <li>• Designed for mobile-first, offline-first field work.</li>
              <li>• Honest pricing — no surprise bills.</li>
            </ul>
          </div>
        </div>

        <div className="mt-24">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">What we value</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="glass rounded-2xl p-7 flex gap-4">
                <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
                  <v.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{v.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 text-center">
          <h3 className="text-3xl font-bold">Want to see PunchDesk in action?</h3>
          <div className="mt-6">
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/30 h-12 px-8">
                Book a Demo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
