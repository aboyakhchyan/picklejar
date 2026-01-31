import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { StyledComponentsRegistry } from "@lib";
import { Footer } from "@components";

const SharpGrotesk = localFont({
  src: "../public/fonts/SharpGrotesk-Black.woff",
  weight: "900",
  style: "normal",
  variable: "--font-sharp-grotesk",
});

const Gelica = localFont({
  src: "../public/fonts/Gelica.woff2",
  weight: "900",
  style: "normal",
  variable: "--font-gelica",
});

export const metadata: Metadata = {
  title: "picklejar",
  description: "Discover the world'slargest shared Pickles jar",
  icons: [
    {
      url: "icons/rounded-peak-orange.svg",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${SharpGrotesk.variable} ${Gelica.variable} antialiased`}>
        <StyledComponentsRegistry>
          {children}
          <Footer />
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
