import type { Metadata } from "next";
import { Analytics } from "./_components/analytics";
import { IntroGate } from "./_components/intro-gate";
import "./globals.css";

const description =
  "Product Designer com mais de 5 anos de experiência em produtos digitais, atuando na construção de fluxos mais intuitivos, eficientes e funcionais.";

export const metadata: Metadata = {
  metadataBase: new URL("https://eduramalho.com"),
  title: "Eduardo Ramalho",
  description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Eduardo Ramalho",
    title: "Eduardo Ramalho | Product Designer",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className="h-full antialiased"
      data-intro=""
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <IntroGate />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
