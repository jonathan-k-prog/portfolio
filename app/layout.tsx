import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio | Concepteur logiciel",
  description:
    "Portfolio d'un concepteur logiciel diplome de l'HELMo Liege, specialise en developpement logiciel, web, mobile, reseau et administration systeme.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
