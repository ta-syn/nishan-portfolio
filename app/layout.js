import "./globals.css";
import { PERSONAL } from "../lib/constants";

export const metadata = {
  title: {
    template: "%s | Nishan — Next.js Developer",
    default: "Nishan | Next.js & React Developer from Bangladesh",
  },
  description: "Nishan is a freelance Next.js and React developer from Dhaka, Bangladesh. Specializing in fast, beautiful websites and web apps. Available on Fiverr with 5-star rating. Hire Nishan for your project.",
  keywords: [
    "Nishan developer",
    "Next.js developer Bangladesh",
    "React developer Dhaka",
    "freelance web developer",
    "Fiverr Next.js developer",
    "Tailwind CSS developer",
    "landing page developer",
    "frontend developer hire",
    "Next.js 16 developer",
    "React frontend engineer",
    "web developer Bangladesh",
    "Nishan portfolio",
    "hire React developer",
    "Next.js freelancer",
    "frontend developer Fiverr",
  ],
  metadataBase: new URL(PERSONAL.siteUrl || "http://localhost:3000"),
  openGraph: {
    title: "Nishan | Next.js & React Developer from Bangladesh",
    description: "Nishan is a freelance Next.js and React developer from Dhaka, Bangladesh. Specializing in fast, beautiful websites and web apps. Available on Fiverr with 5-star rating. Hire Nishan for your project.",
    url: PERSONAL.siteUrl,
    siteName: `${PERSONAL.name} Portfolio`,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: `${PERSONAL.name} - Next.js Developer`,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport = {
  themeColor: "#00FFCC",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-body bg-dark text-textMain">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[9999] focus:p-4 focus:bg-primary focus:text-dark focus:font-bold focus:rounded-br-2xl">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
