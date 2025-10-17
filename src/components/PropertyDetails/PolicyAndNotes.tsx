"use client";
import React from "react";
import SectionTitle from "./SectionTitle";
import { useLocale } from "next-intl";

const IconWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-primary/10 text-primary">
    {children}
  </span>
);

const CreditCardIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-4 h-4"
  >
    <rect x="2" y="5" width="20" height="14" rx="2" ry="2" />
    <path d="M2 10h20" />
    <path d="M6 15h4" />
  </svg>
);

const CalendarXIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-4 h-4"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M8 2v4M16 2v4M3 10h18" />
    <path d="M10 14l4 4M14 14l-4 4" />
  </svg>
);

const ShieldIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-4 h-4"
  >
    <path d="M12 3l7 3v6c0 4.418-3.134 8.418-7 9-3.866-.582-7-4.582-7-9V6l7-3z" />
    <path d="M12 8v4" />
    <circle cx="12" cy="15" r=".75" fill="currentColor" stroke="none" />
  </svg>
);

const fr = {
  sectionTitle: "Politique et Notes",
  paymentTitle: "Paiement",
  payment1: "50% du montant total est dû au moment de la réservation.",
  payment2: "Le solde restant doit être payé 30 jour(s) avant l'arrivée.",
  cancellationTitle: "Politique d'annulation",
  cancellation1:
    "100% des paiements prépayés sont remboursables si annulés 30 jours ou plus avant l'arrivée.",
  cancellation2:
    "50% des paiements prépayés sont remboursables si annulés 14 jours ou plus avant l'arrivée.",
  cancellation3: "0% remboursable si annulé après.",
  cautionTitle: "Caution",
  caution:
    "Une pré-autorisation de 1177$ est bloquée 1 jour(s) avant l'arrivée et libérée 5 jour(s) après le départ.",
};

const en = {
  sectionTitle: "Policy and Notes",
  paymentTitle: "Payment schedule",
  payment1: "50% of the total amount is due at the time of booking.",
  payment2: "The remaining amount must be paid 30 day(s) before arrival.",
  cancellationTitle: "Cancellation Policy",
  cancellation1:
    "100% of prepaid payments are refundable if cancelled 30 days prior to arrival or earlier.",
  cancellation2:
    "50% of prepaid payments are refundable if cancelled 14 days prior to arrival or earlier.",
  cancellation3: "0% refundable if cancelled after.",
  cautionTitle: "Caution",
  caution:
    "A pre-authorization of $1177 is held 1 day(s) prior to arrival and canceled 5 day(s) after departure.",
};

const PolicyAndNotes: React.FC = () => {
  const locale = useLocale();
  const t = locale === "fr" ? fr : en;
  return (
    <div className="w-full mb-10">
      <SectionTitle>{t.sectionTitle}</SectionTitle>

      <div className="space-y-6">
        <section className="bg-white dark:bg-gray-900 border border-dark/10 dark:border-white/15 rounded-lg p-5 md:p-6">
          <div className="flex items-center gap-3 mb-3">
            <IconWrapper>
              <CreditCardIcon />
            </IconWrapper>
            <h3 className="text-lg md:text-xl font-semibold text-dark dark:text-white">
              {t.paymentTitle}
            </h3>
          </div>
          <div className="text-sm md:text-base text-dark/80 dark:text-white/80 space-y-3">
            <p>{t.payment1}</p>
            <p>{t.payment2}</p>
          </div>
        </section>

        <section className="bg-white dark:bg-gray-900 border border-dark/10 dark:border-white/15 rounded-lg p-5 md:p-6">
          <div className="flex items-center gap-3 mb-3">
            <IconWrapper>
              <CalendarXIcon />
            </IconWrapper>
            <h3 className="text-lg md:text-xl font-semibold text-dark dark:text-white">
              {t.cancellationTitle}
            </h3>
          </div>
          <ul className="list-disc pl-5 text-sm md:text-base text-dark/80 dark:text-white/80 space-y-2">
            <li>{t.cancellation1}</li>
            <li>{t.cancellation2}</li>
            <li>{t.cancellation3}</li>
          </ul>
        </section>

        <section className="bg-white dark:bg-gray-900 border border-dark/10 dark:border-white/15 rounded-lg p-5 md:p-6">
          <div className="flex items-center gap-3 mb-3">
            <IconWrapper>
              <ShieldIcon />
            </IconWrapper>
            <h3 className="text-lg md:text-xl font-semibold text-dark dark:text-white">
              {t.cautionTitle}
            </h3>
          </div>
          <p className="text-sm md:text-base text-dark/80 dark:text-white/80">
            {t.caution}
          </p>
        </section>
      </div>
    </div>
  );
};

export default PolicyAndNotes;
