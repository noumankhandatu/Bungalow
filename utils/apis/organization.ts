import { instance } from "../api";

export type OrganizationContactInfo = {
  address?: string;
  phone?: string;
  supportEmail?: string;
  whatsappContact?: string;
};

type ContactInfoResponse = {
  success: boolean;
  message: string;
  responseObject: OrganizationContactInfo;
  statusCode: number;
};

export async function fetchOrganizationContactInfo(): Promise<OrganizationContactInfo> {
  const url = "/organizations/contact-info";
  const res = await instance.get<ContactInfoResponse>(url);
  return res.data?.responseObject || {};
}


