export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for PunchDesk.',
  alternates: { canonical: 'https://punchdesk.tech/privacy-policy' },
};

export default function PrivacyPolicy() {
  return (
    <div className="relative pt-32 pb-20">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: June 15, 2025</p>

        <div className="mt-10 space-y-8 text-foreground/85 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">1. Introduction</h2>
            <p>PunchDesk Technologies (&quot;PunchDesk&quot;, &quot;we&quot;, &quot;our&quot;) respects your privacy. This policy explains what data we collect, how we use it, and your rights.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">2. Information we collect</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Account information (name, email, company)</li>
              <li>Usage data (feature usage, device info)</li>
              <li>Location data (only when the field app is in active use)</li>
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">3. How we use information</h2>
            <p>We use your information to provide the service, improve the product, communicate updates, and comply with applicable law. We never sell your data.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">4. Data security</h2>
            <p>We use industry-standard encryption (TLS in transit, AES-256 at rest) and undergo regular security audits.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">5. Your rights</h2>
            <p>You may request access, correction, or deletion of your data at any time by emailing privacy@punchdesk.tech.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">6. Contact</h2>
            <p>Questions? Email us at <a href="mailto:privacy@punchdesk.tech" className="text-primary hover:underline">privacy@punchdesk.tech</a>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
