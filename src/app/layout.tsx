import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bingo Personnalisé",
  description: "Crée ton propre bingo avec des cartes personnalisées !",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
