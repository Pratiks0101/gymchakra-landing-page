import type { Metadata } from "next";
import FloatingWhatsApp from "../components/FloatingWhatsapp";
import "./globals.css";

const SITE_URL = "https://gymchakra.co.in";
const TITLE = "GymChakra — Gym Management Software & QR Attendance App for India";
const DESCRIPTION =
  "Run your gym without registers. Track memberships, UPI & cash collections, 10s rotating QR check-ins, and renewal reminders in one workspace.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "GymChakra",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "GymChakra",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description: DESCRIPTION,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}