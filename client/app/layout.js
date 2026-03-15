import "./globals.css";
import { Playfair_Display, DM_Sans } from "next/font/google";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PasswordGate from "./components/PasswordGate";
import EmailPopup from "./components/EmailPopup";

const heading = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Lumen Skin Lab",
  description: "Clinical-grade glow for sensitive skin."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <PasswordGate />
        <EmailPopup />
        <AnnouncementBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
