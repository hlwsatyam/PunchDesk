export const metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for using PunchDesk.',
  alternates: { canonical: 'https://punchdesk.tech/terms-and-conditions' },
};

export default function Terms() {
  return (
    <div className="relative pt-32 pb-20">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Terms &amp; Conditions</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: June 15, 2025</p>

        <div className="mt-10 space-y-8 text-foreground/85 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">1. Agreement</h2>
            <p>By using PunchDesk, you agree to these terms. If you don&apos;t agree, please don&apos;t use the service.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">2. Use of service</h2>
            <p>You may use PunchDesk for lawful business purposes only. You are responsible for your account and all activity under it.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">3. Subscription &amp; billing</h2>
            <p>Subscriptions renew automatically. You may cancel anytime from your account. Fees are non-refundable except where required by law.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">4. Intellectual property</h2>
            <p>All PunchDesk software, branding, and content remain our property. You retain ownership of data you upload.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">5. Limitation of liability</h2>
            <p>PunchDesk is provided &quot;as is.&quot; To the fullest extent allowed by law, we are not liable for indirect or consequential damages.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-3">6. Contact</h2>
            <p>Questions? Email <a href="mailto:legal@punchdesk.tech" className="text-primary hover:underline">legal@punchdesk.tech</a>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
