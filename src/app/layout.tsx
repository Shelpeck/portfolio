import type { Metadata } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import "./globals.css";

// Onest and JetBrains Mono both cover Cyrillic, including the Kazakh letters (cyrillic-ext).
const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

export const metadata: Metadata = {
  title: "Yershat Khabdrashit | Full-stack & Mobile Developer",
  description:
    "Full-stack and mobile developer from Astana: NestJS, PostgreSQL, Redis and Elasticsearch on the backend; Next.js and React Native on the client.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${onest.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-primary font-sans">
        {children}
      </body>
    </html>
  );
}
