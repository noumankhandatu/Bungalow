import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";
import { headers } from "next/headers";

export default getRequestConfig(async () => {
  const headersList = await headers();
  const currentPath = headersList.get("x-current-path") || "";

  // Extract locale from the URL path
  let localeFromPath = currentPath.split("/")[1]; // Get the second segment (e.g., /en or /fr)

  // If localeFromPath is not valid, fallback to cookie value
  if (!localeFromPath || !["en", "fr"].includes(localeFromPath)) {
    localeFromPath = "";
  }

  // If localeFromPath is still not found, get it from the cookies
  const cookieStore = await cookies();
  const locale = localeFromPath || cookieStore.get("NEXT_LOCALE")?.value || "en";

  let globalMessages = {};
  try {
    globalMessages = (await import(`../../translations/${locale}.json`)).default;
  } catch {
    console.log(`⚠️ Warning: Global translation file missing for locale ${locale}`);
  }

  // Combine the messages from global, section, and id files
  const messages = { ...globalMessages };

  return {
    locale,
    messages,
  };
});
