"use client";
import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { fetchOrganizationContactInfo } from "@/../utils/apis/organization";
import { useLocale } from "next-intl";

type ContactInfo = {
  address?: string;
  phone?: string;
  supportEmail?: string;
  whatsappContact?: string;
};

type Props = { isSticky?: boolean };

const ContactInfoCard: React.FC<Props> = ({ isSticky = true }) => {
  const locale = useLocale();
  const [data, setData] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    // Commented out API call - using static data instead
    // fetchOrganizationContactInfo()
    //   .then((payload) => {
    //     if (!mounted) return;
    //     setData(payload);
    //   })
    //   .catch((e) => setError(e?.message || "Failed to load contact info"))
    //   .finally(() => setLoading(false));

    // Set static contact data
    setData({
      address: "Grand Cul de Sac, 97133 Saint Barthelemy",
      phone: "+59 06 90 777 665",
      supportEmail: "nandastbarth@mac.com",
      whatsappContact: "+59 06 90 777 665",
    });
    setLoading(false);

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className={`${isSticky ? "sticky top-36 mb-8 z-1" : "mb-8"}`}>
      <div className=" border border-dark/10 dark:border-white/15 p-6 bg-white dark:bg-dark flex flex-col items-center text-center rounded-lg">
        <h3 className="text-lg font-semibold text-dark dark:text-white">
          {locale === "fr" ? "Contactez-nous" : "Contact Us"}
        </h3>
        {loading && (
          <p className="mt-3 text-sm text-dark/60 dark:text-white/60">
            {locale === "fr" ? "Chargement..." : "Loading..."}
          </p>
        )}
        {error && !loading && (
          <p className="mt-3 text-sm text-red-500">{error}</p>
        )}
        {!loading && !error && data && (
          <div className="mt-4 flex flex-col gap-4 items-center w-full">
            {data.address && (
              <div className="flex items-start gap-3 justify-center w-full ">
                <MapPin className="text-primary mt-0.5" size={20} />
                <p className="text-sm text-dark dark:text-white ">
                  {data.address}
                </p>
              </div>
            )}
            {data.phone && (
              <div className="flex items-center gap-3 justify-center w-full">
                <Phone className="text-primary" size={20} />
                <a
                  href={`tel:${data.phone}`}
                  className="text-sm text-dark dark:text-white underline-offset-2 hover:underline"
                >
                  {data.phone}
                </a>
              </div>
            )}
            {data.supportEmail && (
              <div className="flex items-center gap-3 justify-center w-full">
                <Mail className="text-primary" size={20} />
                <a
                  href={`mailto:${data.supportEmail}`}
                  className="text-sm text-dark dark:text-white underline-offset-2 hover:underline"
                >
                  {data.supportEmail}
                </a>
              </div>
            )}
            {data.whatsappContact && (
              <div className="flex items-center gap-3 justify-center w-full">
                <MessageCircle className="text-primary" size={20} />
                <a
                  href={`https://wa.me/${data.whatsappContact.replace(
                    /\D/g,
                    ""
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-dark dark:text-white underline-offset-2 hover:underline"
                >
                  WhatsApp: {data.whatsappContact}
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactInfoCard;
