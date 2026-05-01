import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata = {
  metadataBase: new URL('https://punchdesk.tech'),
  title: {
    default: 'PunchDesk — Track. Capture. Convert. | Field Team Management',
    template: '%s | PunchDesk',
  },
  description: 'PunchDesk is the all-in-one field team management platform. GPS attendance tracking, lead capture, employee monitoring, and daily reports in one powerful dashboard.',
  keywords: ['field team management', 'GPS attendance tracking', 'lead capture software', 'employee monitoring', 'daily reports', 'sales CRM', 'PunchDesk'],
  authors: [{ name: 'PunchDesk' }],
  creator: 'PunchDesk',
  publisher: 'PunchDesk',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://punchdesk.tech' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://punchdesk.tech',
    siteName: 'PunchDesk',
    title: 'PunchDesk — Track. Capture. Convert.',
    description: 'Manage your field team, leads, and reports — all in one place.',
    images: [{ url: 'https://images.unsplash.com/photo-1625217527288-93919c99650a', width: 1200, height: 630, alt: 'PunchDesk' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PunchDesk — Track. Capture. Convert.',
    description: 'Field team management made simple.',
    images: ['https://images.unsplash.com/photo-1625217527288-93919c99650a'],
    creator: '@punchdesk',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'PunchDesk',
  url: 'https://punchdesk.tech',
  logo: 'https://punchdesk.tech/logo.png',
  description: 'Field team management platform for tracking attendance, capturing leads, and generating daily reports.',
  sameAs: [
    'https://twitter.com/punchdesk',
    'https://linkedin.com/company/punchdesk',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-98765-43210',
    contactType: 'Customer Support',
    email: 'hello@punchdesk.tech',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* GA4 placeholder - replace G-XXXXXX with your tracking id */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-XXXXXXXXXX');window.trackCTA=function(label){gtag('event','cta_click',{event_label:label});};`,
          }}
        />
      </head>
      <body className={`${inter.className} min-h-screen bg-background text-foreground`}>
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster theme="dark" />
      </body>
    </html>
  );
}
