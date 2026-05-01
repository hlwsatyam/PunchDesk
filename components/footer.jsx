import Link from 'next/link';
import { Zap, Twitter, Linkedin, Facebook, Instagram, Mail } from 'lucide-react';
import Newsletter from './newsletter';

const footerLinks = {
  Product: [
    { href: '/services', label: 'Employee Tracking' },
    { href: '/services', label: 'Lead Management' },
    { href: '/services', label: 'Reporting System' },
    { href: '/services', label: 'Automation' },
  ],
  Company: [
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
    { href: '/contact', label: 'Book a Demo' },
  ],
  Legal: [
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-and-conditions', label: 'Terms & Conditions' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-black/40 backdrop-blur-xl mt-20">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Zap className="h-5 w-5" fill="currentColor" />
              </div>
              <span className="text-lg font-bold">Punch<span className="text-primary">Desk</span></span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Track. Capture. Convert. The all-in-one platform to manage your field team, leads, and reports.
            </p>
            <Newsletter />
            <div className="mt-6 flex items-center gap-3">
              {[Twitter, Linkedin, Facebook, Instagram].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="h-9 w-9 rounded-lg glass flex items-center justify-center hover:text-primary transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold text-foreground mb-4">{heading}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@punchdesk.tech</li>
              <li>+91 98765 43210</li>
              <li>Bengaluru, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} PunchDesk Technologies. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Crafted with <span className="text-primary">♥</span> for field teams worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
