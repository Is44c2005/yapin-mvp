import type { Metadata } from "next";
import "./globals.css";
import { YapinProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "Yapín — Discover UDLA",
  description: "Descubre y aprovecha los beneficios del ecosistema Discover, dentro de Blue.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">
        <YapinProvider>{children}</YapinProvider>
      </body>
    </html>
  );
}
