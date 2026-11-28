// app/layout.tsx
import { ClientOnly } from "@/ context/ClientOnly";
import "./globals.css";
import { ClientProviders } from "@/providers/ClientProviders";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SGC",
  description: "Sistema de Gestão Comercial",
  icons: {
    icon: [{ url: "/image/favicon.jpeg", type: "image/jpeg" }],
    shortcut: "/image/logo.jpeg",
    apple: "/image/logo.jpeg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body>
        <ClientProviders>
          <ClientOnly>{children}</ClientOnly>
        </ClientProviders>
      </body>
    </html>
  );
}