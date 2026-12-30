import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GymChakra — Your gym, in good shape",
  description:
    "A clearer way to manage memberships, attendance, payments and the everyday work of running a gym.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
