import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aayush Bhandari — Full-stack & AI Engineer",
  description:
    "Aayush Bhandari, full-stack developer and computer engineering student in Nepal. Explore shipped products, AI systems, and backend engineering projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
