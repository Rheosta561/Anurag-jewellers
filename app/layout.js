import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "../components/Navbar";
import { ThemeProvider } from "../components/ThemeProvider";
import { LanguageProvider } from "../components/LanguageProvider";
import CursorGlow from "../components/CursorGlow";
import Footer from "../components/Footer";
import OfferPopup from "../components/OfferPopup";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap"
});

export const metadata = {
  title: "Anurag Jewellers | Where Perfection Meets Craftsmanship",
  description:
    "Luxury handcrafted jewelry with certified gold, timeless elegance, and trusted craftsmanship.",
  metadataBase: new URL("https://anurag-jewellers.example"),
  openGraph: {
    title: "Anurag Jewellers",
    description: "Where Perfection Meets Craftsmanship",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased relative`}> 
        <ThemeProvider>
          <LanguageProvider>
            <CursorGlow />
            <Navbar />
            <OfferPopup />
            {children}
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
