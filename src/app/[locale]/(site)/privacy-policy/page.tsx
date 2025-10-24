import ConciergeHero from "@/components/Concierge/Hero";
import { getTranslations } from "next-intl/server";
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

export default async function PrivacyPolicyPage() {
  const t = await getTranslations("PrivacyPolicy");

  const collected = [
    t("infoWeCollect1"),
    t("infoWeCollect2"),
    t("infoWeCollect3"),
    t("infoWeCollect4"),
    t("infoWeCollect5"),
  ];
  const uses = [
    t("howWeUse1"),
    t("howWeUse2"),
    t("howWeUse3"),
    t("howWeUse4"),
    t("howWeUse5"),
  ];
  const rights = [
    t("yourRights1"),
    t("yourRights2"),
    t("yourRights3"),
    t("yourRights4"),
    t("yourRights5"),
    t("yourRights6"),
  ];

  const legalBases = [
    t("legalBases1"),
    t("legalBases2"),
    t("legalBases3"),
    t("legalBases4"),
  ];

  const dataSharing = [
    t("dataSharing1"),
    t("dataSharing2"),
    t("dataSharing3"),
    t("dataSharing4"),
    t("dataSharing5"),
  ];

  const retention = [
    t("dataRetention1"),
    t("dataRetention2"),
    t("dataRetention3"),
    t("dataRetention4"),
  ];

  const security = [
    t("security1"),
    t("security2"),
    t("security3"),
    t("security4"),
    t("security5"),
  ];

  const internationalTransfers = [
    t("internationalTransfers1"),
    t("internationalTransfers2"),
    t("internationalTransfers3"),
  ];

  const cookiesPoints = [
    t("cookies1"),
    t("cookies2"),
    t("cookies3"),
    t("cookies4"),
  ];

  const childrenPoints = [t("children1"), t("children2"), t("children3")];

  // Commented out API call - using static data instead
  // const contact = await fetchOrganizationContactInfo();
  // const contactList = [
  //   contact.address ? `Address: ${contact.address}` : undefined,
  //   contact.phone ? `Phone: ${contact.phone}` : undefined,
  //   contact.supportEmail ? `Email: ${contact.supportEmail}` : undefined,
  //   contact.whatsappContact
  //     ? `WhatsApp: ${contact.whatsappContact}`
  //     : undefined,
  // ].filter(Boolean) as string[];

  // Set contact data from translations
  const contactList = [
    t("contactUs1"),
    t("contactUs2"),
    t("contactUs3"),
    t("contactUs4"),
  ];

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
        title={t("PrivacyPolicy")}
        subtitle={t("YourTrust")}
        backgroundImage="https://villa-carmen.nyc3.cdn.digitaloceanspaces.com/villa-carmen/images/2025/09/21/10de50c2-49b5-4816-8ddc-9b2e96e6c9d2.jpg"
        alt="Ocean cliffs in St. Barts"
      />

      <section className="py-6 md:py-16">
        <div className="container mx-auto ">
          <div className="relative rounded-2xl border border-dark/10 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur p-6 md:p-10 shadow-sm">
            <div className="prose dark:prose-invert max-w-none prose-headings:text-dark dark:prose-headings:text-white prose-p:text-dark/70 dark:prose-p:text-white/70 prose-li:marker:text-dark/40 dark:prose-li:marker:text-white/40">
              <Heading icon={Icons.info}>1. {t("Overview")}</Heading>
              <ul>
                <li>
                  <p>{t("WeCollect")}</p>
                </li>
              </ul>

              <Heading icon={Icons.database}>2. {t("InfoWeCollect")}</Heading>
              <MappedList items={collected} />

              <Heading icon={Icons.sparkles}>3. {t("HowWeUse")}</Heading>
              <MappedList items={uses} />

              <Heading icon={Icons.scale}>4. {t("LegalBases")}</Heading>
              <MappedList items={legalBases} />

              <Heading icon={Icons.users}>5. {t("DataSharing")}</Heading>
              <MappedList items={dataSharing} />

              <Heading icon={Icons.clock}>6. {t("DataRetention")}</Heading>
              <MappedList items={retention} />

              <Heading icon={Icons.shieldCheck}>7. {t("YourRights")}</Heading>
              <MappedList items={rights} />

              <Heading icon={Icons.shieldLock}>8. {t("Security")}</Heading>
              <MappedList items={security} />

              <Heading icon={Icons.globe}>
                9. {t("InternationalTransfers")}
              </Heading>
              <MappedList items={internationalTransfers} />

              <Heading icon={Icons.cookie}>10. {t("Cookies")}</Heading>
              <MappedList items={cookiesPoints} />

              <Heading icon={Icons.user}>11. {t("Children")}</Heading>
              <MappedList items={childrenPoints} />

              <Heading icon={Icons.mail}>12. {t("ContactUs")}</Heading>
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
    </main>
  );
}
