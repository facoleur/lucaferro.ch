import Footer from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/QueryLayout";
import { defaultOgImage, siteDescription, siteName } from "@/lib/posts";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { Rubik } from "next/font/google";
import "./globals.css";

// const inter = Inter({
//   variable: "--font-inter",
//   subsets: ["latin"],
// });

const inter = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lucaferro.ch"),
  title: { default: siteName, template: `%s | ${siteName}` },
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName,
    title: siteName,
    description: siteDescription,
    images: [defaultOgImage],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className="bg-slate-100 dark:bg-gray-950"
    >
      <body className={`${inter.className} antialiased`}>
        <Providers locale={locale}>
          <div className="mx-auto min-h-screen max-w-7xl gap-12 px-4 md:px-0">
            <Navbar />
            {children}
            <Footer />
          </div>
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
