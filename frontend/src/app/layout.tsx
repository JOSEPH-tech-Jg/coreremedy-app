import type { Metadata } from "next";
import { Montserrat, Source_Sans_3, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SkipLink from "@/components/SkipLink";
import ConsentBanner from "@/components/ConsentBanner";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import { AuthProvider } from "@/lib/auth";
import { I18nProvider } from "@/lib/i18n";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "COREREMEDY — We find the root. We plant the remedy.",
    template: "%s | COREREMEDY",
  },
  description:
    "One trusted platform for health, money, truth, connection, time, skills, and safety. We solve the root causes of life's hardest daily problems.",
  openGraph: {
    title: "COREREMEDY",
    description:
      "We find the root. We plant the remedy. One trusted platform for life's seven core problems.",
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${sourceSans.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <SkipLink />
        <I18nProvider>
          <AuthProvider>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <ConsentBanner />
            <ServiceWorkerRegister />
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
