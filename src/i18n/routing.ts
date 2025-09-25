import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",

  // 🔁 Force locale in URL — avoids redirect
  localePrefix: "always",

  // 🛑 Optional: avoid detection-based redirects (if needed)
  localeDetection: false,
});
