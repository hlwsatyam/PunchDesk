import Hero from '@/components/hero';
import Features from '@/components/features';
import ShowcasePhones from '@/components/showcase-phones';
import HowItWorks from '@/components/how-it-works';
import ShowcaseDesktop from '@/components/showcase-desktop';
import PhoneMarquee from '@/components/phone-marquee';
import Testimonials from '@/components/testimonials';
import AppReviews from '@/components/app-reviews';
import Pricing from '@/components/pricing';
import CtaBanner from '@/components/cta-banner';

export const metadata = {
  title: 'PunchDesk — Track. Capture. Convert. | Field Team Management',
  description: 'Manage your field team, leads, and reports — all in one place. GPS attendance, lead capture, daily reports, and smart automation in one platform.',
  alternates: { canonical: 'https://punchdesk.tech' },
};

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <Features />
      <ShowcasePhones />
      <HowItWorks />
      <ShowcaseDesktop />
      <PhoneMarquee />
      <Testimonials />
      <AppReviews />
      <Pricing />
      <CtaBanner />
    </div>
  );
}
