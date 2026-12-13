import { Fraunces, Work_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { ClientProviders } from "@/components/providers/ClientProviders";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

// Display face: headings, the logo and the italic nav links.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

// Body face.
const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

// Colours the browser bar on phones to match the app icon.
export const viewport = {
  themeColor: "#0F5257",
};

const description =
  "Voyaj makes a plan for each day from your saved reels. Plan with your friends and book in one app.";

export const metadata = {
  metadataBase: new URL('https://voyaj.xyz'),
  title: "Voyaj — Join the waitlist",
  description,
  keywords: [
    "AI travel planner",
    "smart itineraries",
    "travel app",
    "vacation planning",
    "trip planner",
    "Instagram travel sync",
    "reel to reality",
    "group travel planner",
    "solo travel guide",
    "best AI travel assistant",
    "travel itinerary generator",
    "AI vacation planner",
    "Voyaj",
    "Voyaj travel"
  ],
  openGraph: {
    title: "Voyaj — Change your saved reels into booked trips",
    description,
    url: "https://voyaj.xyz",
    siteName: "Voyaj",
    images: [
      {
        url: "/images/hero_travel_bg_1777105564032.png",
        width: 1200,
        height: 630,
        alt: "Voyaj Travel App",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Voyaj — Change your saved reels into booked trips",
    description,
    images: ["/images/hero_travel_bg_1777105564032.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${workSans.variable} h-full antialiased`}
      // Smooth scrolling for #section links, but an instant jump when the page changes.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ClientProviders>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <Analytics />
          <SpeedInsights />
        </ClientProviders>
      </body>
    </html>
  );
}
