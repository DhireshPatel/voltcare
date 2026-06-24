import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Providers from "../components/Providers";
import ScrollToTop from "../components/ScrollToTop";
import "../styles/globals.css";

export const metadata = {
  title: {
    default: "VoltCare Electric Services | Service Booking Website",
    template: "%s | VoltCare Electric Services"
  },
  description:
    "Book certified electricians for AC installation, fan repair, wiring, lighting, inverter setup, MCB installation, and home electrical maintenance.",
  keywords: [
    "electrician services",
    "AC installation",
    "fan repair",
    "wiring service",
    "MCB installation",
    "electrical maintenance"
  ],
  metadataBase: new URL("https://voltcare.example.com"),
  openGraph: {
    title: "VoltCare Electric Services",
    description: "Professional electrical services at your doorstep.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
