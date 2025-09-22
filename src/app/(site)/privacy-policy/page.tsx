import SectionIntro from "@/components/shared/SectionIntro";

export default function PrivacyPolicyPage() {
  return (
    <main>
      <SectionIntro
        eyebrow="Legal"
        headingLines={["Privacy", "Policy"]}
        description="Your privacy matters. This policy explains what data we collect, how we use it, and your rights."
        showDonut
      />

      <section className="py-6 md:py-12">
        <div className="container mx-auto max-w-3xl px-5 prose dark:prose-invert prose-headings:text-dark dark:prose-headings:text-white prose-p:text-dark/70 dark:prose-p:text-white/70">
          <h3>1. Overview</h3>
          <p>
            We collect only what we need to deliver and improve our services,
            including facilitating bookings, providing concierge support, and
            enhancing your experience.
          </p>

          <h3>2. Information We Collect</h3>
          <ul>
            <li>Contact details: name, email, phone number</li>
            <li>Booking details: dates, guest counts, preferences</li>
            <li>Usage data: device information, pages viewed, interactions</li>
          </ul>

          <h3>3. How We Use Your Information</h3>
          <ul>
            <li>Process and manage booking requests and communications</li>
            <li>Provide personalized concierge services and recommendations</li>
            <li>Improve site performance, security, and user experience</li>
          </ul>

          <h3>4. Legal Bases</h3>
          <p>
            We process data under legitimate interests, contract necessity, and
            your consent where applicable.
          </p>

          <h3>5. Data Sharing</h3>
          <p>
            We may share limited data with trusted providers to deliver our
            services (e.g., payment processors). We do not sell your personal
            data.
          </p>

          <h3>6. Data Retention</h3>
          <p>
            We retain information only as long as necessary for the purposes
            outlined here or as required by law.
          </p>

          <h3>7. Your Rights</h3>
          <ul>
            <li>Access, correct, or delete your personal data</li>
            <li>Object to processing or request restriction</li>
            <li>Data portability, where technically feasible</li>
          </ul>

          <h3>8. Security</h3>
          <p>
            We implement administrative, technical, and physical safeguards to
            protect your data against unauthorized access and misuse.
          </p>

          <h3>9. International Transfers</h3>
          <p>
            Where data is transferred across borders, we use appropriate
            safeguards consistent with applicable regulations.
          </p>

          <h3>10. Cookies</h3>
          <p>
            We use cookies and similar technologies to operate the site and
            analyze performance. You can manage preferences via your browser
            settings.
          </p>

          <h3>11. Children</h3>
          <p>
            Our services are not directed to children under the age of 16, and
            we do not knowingly collect their data.
          </p>

          <h3>12. Contact Us</h3>
          <p>
            If you have questions or requests about this policy, contact our
            support team.
          </p>

          <p className="text-xs opacity-60 mt-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </section>
    </main>
  );
}
