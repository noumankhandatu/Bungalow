import ContactInfoCard from "./ContactInfoCard";
import ContactForm from "./ContactForm";
import { OrganizationContactInfo } from "@/../utils/apis/organization";

interface ContactSectionProps {
  contactInfo: OrganizationContactInfo | null;
  onFormSubmit?: (formData: FormData) => void;
}

const ContactSection: React.FC<ContactSectionProps> = ({
  contactInfo,
  onFormSubmit,
}) => {
  return (
    <div className="border border-black/10 dark:border-white/10 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl dark:shadow-white/10">
      <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-12">
        <ContactInfoCard contactInfo={contactInfo} />
        <ContactForm onSubmit={onFormSubmit} />
      </div>
    </div>
  );
};

export default ContactSection;
