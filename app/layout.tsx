import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Precision Financial — Every Number Accounted For",
  description:
    "Premium financial consulting services. From chaos to clarity — precision, trust, and growth for your business.",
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
