export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">Legal</p>
      <h1 className="text-4xl font-extralight text-white mb-12">Privacy Policy</h1>

      <div className="prose prose-invert max-w-none text-white/60 text-sm leading-relaxed space-y-8">
        <section>
          <h2 className="text-white font-light text-xl mb-4">1. Who we are</h2>
          <p>
            The Church (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates this website. By using this website
            or registering as a member, you agree to this Privacy Policy. This policy
            complies with the Protection of Personal Information Act (POPIA), 2013.
          </p>
        </section>

        <section>
          <h2 className="text-white font-light text-xl mb-4">2. Information we collect</h2>
          <p>We collect the following personal information:</p>
          <ul className="list-disc pl-6 space-y-1 mt-2">
            <li>Name, email address, and phone number (when you register)</li>
            <li>Prayer requests (which may be submitted anonymously)</li>
            <li>Contact form messages</li>
            <li>Donation records (processed externally by Payfast)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-white font-light text-xl mb-4">3. How we use your information</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>To manage your membership account</li>
            <li>To send you information about services and events you opt into</li>
            <li>To respond to prayer requests and contact enquiries</li>
            <li>We will never sell or share your personal information with third parties for marketing purposes</li>
          </ul>
        </section>

        <section>
          <h2 className="text-white font-light text-xl mb-4">4. Payments</h2>
          <p>
            Donation payments are processed by Payfast. We do not store your card
            details. Payfast&apos;s privacy policy governs the information you provide
            to them during the payment process.
          </p>
        </section>

        <section>
          <h2 className="text-white font-light text-xl mb-4">5. Your rights (POPIA)</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 space-y-1 mt-2">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your account and data</li>
          </ul>
          <p className="mt-2">
            To exercise these rights, email us at pastor@thechurch.org.
          </p>
        </section>

        <section>
          <h2 className="text-white font-light text-xl mb-4">6. Contact</h2>
          <p>
            For any privacy-related enquiries, contact us at pastor@thechurch.org.
          </p>
        </section>

        <p className="text-white/25 text-xs pt-8 border-t border-white/10">
          Last updated: July 2024
        </p>
      </div>
    </div>
  );
}
