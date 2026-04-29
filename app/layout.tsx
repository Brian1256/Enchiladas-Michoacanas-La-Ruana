import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Enchiladas Michoacanas La Ruana | Auténtico Sabor Mexicano | Bellflower, CA",
  description: "Auténtico sabor mexicano en Bellflower. Traditional Michoacán-style enchiladas, quesadillas, chilaquiles & more. Dine in, takeout & delivery.",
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
