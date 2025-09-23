import TailoredExperiences from "@/components/Concierge/TailoredExperiences";
import ConciergeHero from "@/components/Concierge/Hero";
import {
  Info,
  Database,
  Sparkles,
  Scale,
  Users,
  Clock,
  ShieldCheck,
  Shield,
  Globe,
  Cookie,
  User as UserIcon,
  Mail,
} from "lucide-react";
import { fetchOrganizationContactInfo } from "../../../../../utils/apis/organization";

export default async function PrivacyPolicyPage() {
  const collected = [
    "Contact details: name, email, phone number",
    "Booking details: dates, guest counts, preferences",
    "Usage data: device information, pages viewed, interactions",
  ];
  const uses = [
    "Process and manage booking requests and communications",
    "Provide personalized concierge services and recommendations",
    "Improve site performance, security, and user experience",
  ];
  const rights = [
    "Access, correct, or delete your personal data",
    "Object to processing or request restriction",
    "Data portability, where technically feasible",
  ];

  const legalBases = [
    "Legitimate interests: to operate, secure, and improve our services",
    "Contract necessity: to process booking requests and related communications",
    "Consent: for optional experiences, marketing, or where required",
  ];

  const dataSharing = [
    "Trusted processors for payments, infrastructure, analytics, and messaging",
    "Only the minimum data necessary for each service is shared",
    "We do not sell your personal data",
  ];

  const retention = [
    "We retain data only as long as needed for the purposes outlined or as required by law",
  ];

  const security = [
    "Encryption in transit and at rest where appropriate",
    "Access controls, monitoring, and regular security reviews",
    "Vendor due diligence and least‑privilege practices",
  ];

  const internationalTransfers = [
    "Where data crosses borders, we apply appropriate safeguards consistent with applicable regulations",
  ];

  const cookiesPoints = [
    "Cookies help us operate core features and understand performance",
    "You can manage preferences via your browser settings",
  ];

  const childrenPoints = [
    "Our services are not directed to children under 16",
    "We do not knowingly collect children’s data",
  ];

  const contact = await fetchOrganizationContactInfo();
  const contactList = [
    contact.address ? `Address: ${contact.address}` : undefined,
    contact.phone ? `Phone: ${contact.phone}` : undefined,
    contact.supportEmail ? `Email: ${contact.supportEmail}` : undefined,
    contact.whatsappContact
      ? `WhatsApp: ${contact.whatsappContact}`
      : undefined,
  ].filter(Boolean) as string[];

  // Using native list bullets for items under each section

  const MappedList = ({ items }: { items: string[] }) => (
    <ul className="mt-4 list-disc pl-6 space-y-2 text-sm md:text-base leading-6 text-dark/80 dark:text-white/80">
      {items.map((text, idx) => (
        <li key={idx}>{text}</li>
      ))}
    </ul>
  );

  const Heading = ({
    icon,
    children,
  }: {
    icon: React.ReactNode;
    children: React.ReactNode;
  }) => (
    <h3 className="not-prose mt-10 first:mt-0 flex items-center gap-3 md:gap-4 text-[26px] md:text-[32px] leading-tight font-semibold text-dark dark:text-white">
      {icon}
      <span>{children}</span>
    </h3>
  );

  const Badge = ({
    className,
    children,
  }: {
    className?: string;
    children: React.ReactNode;
  }) => (
    <span
      className={`inline-flex items-center justify-center h-9 w-9 rounded-xl shadow-sm ${
        className ?? ""
      }`}
    >
      {children}
    </span>
  );

  const Icons = {
    info: (
      <Badge className="bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300">
        <Info className="h-5 w-5" />
      </Badge>
    ),
    database: (
      <Badge className="bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-300">
        <Database className="h-5 w-5" />
      </Badge>
    ),
    sparkles: (
      <Badge className="bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
        <Sparkles className="h-5 w-5" />
      </Badge>
    ),
    scale: (
      <Badge className="bg-teal-50 text-teal-600 dark:bg-teal-500/15 dark:text-teal-300">
        <Scale className="h-5 w-5" />
      </Badge>
    ),
    users: (
      <Badge className="bg-pink-50 text-pink-600 dark:bg-pink-500/15 dark:text-pink-300">
        <Users className="h-5 w-5" />
      </Badge>
    ),
    clock: (
      <Badge className="bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300">
        <Clock className="h-5 w-5" />
      </Badge>
    ),
    shieldCheck: (
      <Badge className="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
        <ShieldCheck className="h-5 w-5" />
      </Badge>
    ),
    shieldLock: (
      <Badge className="bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
        <Shield className="h-5 w-5" />
      </Badge>
    ),
    globe: (
      <Badge className="bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300">
        <Globe className="h-5 w-5" />
      </Badge>
    ),
    cookie: (
      <Badge className="bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300">
        <Cookie className="h-5 w-5" />
      </Badge>
    ),
    user: (
      <Badge className="bg-lime-50 text-lime-600 dark:bg-lime-500/15 dark:text-lime-300">
        <UserIcon className="h-5 w-5" />
      </Badge>
    ),
    mail: (
      <Badge className="bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300">
        <Mail className="h-5 w-5" />
      </Badge>
    ),
  } as const;

  return (
    <main>
      <ConciergeHero
        title="Privacy Policy"
        subtitle="Your trust matters to us. Learn how we safeguard your personal information and ensure a secure booking experience."
        backgroundImage="https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/villa-carmen/images/2025/09/21/10de50c2-49b5-4816-8ddc-9b2e96e6c9d2.jpg"
        alt="Ocean cliffs in St. Barts"
      />

      <section className="py-6 md:py-16">
        <div className="container mx-auto  px-5">
          <div className="relative rounded-2xl border border-dark/10 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur p-6 md:p-10 shadow-sm">
            <div className="prose dark:prose-invert max-w-none prose-headings:text-dark dark:prose-headings:text-white prose-p:text-dark/70 dark:prose-p:text-white/70 prose-li:marker:text-dark/40 dark:prose-li:marker:text-white/40">
              <Heading icon={Icons.info}>1. Overview</Heading>
              <ul>
                <li>
                  <p>
                    We collect only what we need to deliver and improve our
                    services, including facilitating bookings, providing
                    concierge support, and enhancing your experience.
                  </p>
                </li>
              </ul>

              <Heading icon={Icons.database}>2. Information We Collect</Heading>
              <MappedList items={collected} />

              <Heading icon={Icons.sparkles}>
                3. How We Use Your Information
              </Heading>
              <MappedList items={uses} />

              <Heading icon={Icons.scale}>4. Legal Bases</Heading>
              <MappedList items={legalBases} />

              <Heading icon={Icons.users}>5. Data Sharing</Heading>
              <MappedList items={dataSharing} />

              <Heading icon={Icons.clock}>6. Data Retention</Heading>
              <MappedList items={retention} />

              <Heading icon={Icons.shieldCheck}>7. Your Rights</Heading>
              <MappedList items={rights} />

              <Heading icon={Icons.shieldLock}>8. Security</Heading>
              <MappedList items={security} />

              <Heading icon={Icons.globe}>9. International Transfers</Heading>
              <MappedList items={internationalTransfers} />

              <Heading icon={Icons.cookie}>10. Cookies</Heading>
              <MappedList items={cookiesPoints} />

              <Heading icon={Icons.user}>11. Children</Heading>
              <MappedList items={childrenPoints} />

              <Heading icon={Icons.mail}>12. Contact Us</Heading>
              <MappedList
                items={
                  contactList.length
                    ? contactList
                    : ["Email: support@example.com"]
                }
              />

              <p className="text-xs opacity-60 mt-8">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </section>

      <TailoredExperiences />
    </main>
  );
}
