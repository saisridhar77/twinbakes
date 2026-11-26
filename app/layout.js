import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], variable: "--f-serif", display: "swap" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--f-sans", display: "swap" });

export const metadata = {
  title: "The Twin Bakes Cafe & Cakery | Zuarinagar, Goa",
  description: "Custom cakes, fresh bakes and coffee in Zuarinagar, Goa. Order on WhatsApp.",
};
export const viewport = { themeColor: "#fff6ef" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}

