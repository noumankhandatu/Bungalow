/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
interface ContactFormProps {
  onSubmit?: (formData: FormData) => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ onSubmit }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const t = useTranslations('ContactUS');
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);

    try {
      // Call custom onSubmit handler if provided
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        // Default form handling - you can replace this with actual API call
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API call
        toast.success("Message sent successfully!");
      }
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1/2">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row gap-6">
            <input
              type="text"
              name="username"
              id="username"
              autoComplete="username"
              placeholder={t("Name")}
              required
              className="px-6 py-3.5 border border-black/10 dark:border-white/10 rounded-full outline-primary focus:outline w-full"
            />
            <input
              type="number"
              name="mobile"
              id="mobile"
              autoComplete="mobile"
              placeholder={t("Phone")}
              required
              className="px-6 py-3.5 border border-black/10 dark:border-white/10 rounded-full outline-primary focus:outline w-full"
            />
          </div>
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="email"
            placeholder={t("Email")}
            required
            className="px-6 py-3.5 border border-black/10 dark:border-white/10 rounded-full outline-primary focus:outline"
          />
          <textarea
            rows={8}
            cols={50}
            name="message"
            id="message"
            placeholder={t("Message")}
            required
            className="px-6 py-3.5 border border-black/10 dark:border-white/10 rounded-2xl outline-primary focus:outline"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-4 rounded-full bg-primary text-white text-base font-semibold w-full mobile:w-fit hover:cursor-pointer hover:bg-dark duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Sending..." : t("SendMessage")}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
