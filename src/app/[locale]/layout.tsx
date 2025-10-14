import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import "./globals.css";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import ScrollToTop from "@/components/shared/ScrollToTop";
import { GoogleMapsProvider } from "@/components/shared/GoogleMapsProvider";
import { ThemeProvider } from "next-themes";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";
import "./globals.css";

const font = Bricolage_Grotesque({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Villa Carmen - Luxury Villas & Properties",
  description: "Villa Carmen - Luxury Villas & Properties",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const messages = await getMessages();
  return (
    <html lang={locale}>
      <body className={`${font.className} bg-white dark:bg-black antialiased`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <NextTopLoader color="#07be8a" />
          <ThemeProvider
            attribute="class"
            enableSystem={true}
            defaultTheme="light"
          >
            <GoogleMapsProvider>
              <Header />
              <Toaster richColors position="top-center" />
              {children}
              <Footer />
              <ScrollToTop />
            </GoogleMapsProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
