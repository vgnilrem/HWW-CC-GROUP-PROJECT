import "./globals.css";
import Header from "@/components/Header";

const title = "Health Wealth Wellness & Community Care";
const description =
  "Empowering individuals and families to reach stability and self-sufficiency so stronger, culturally rooted communities can thrive.";
const logo = "/HealthWealthnobackground.PNG";

export const metadata = {
  title,
  description,
  authors: [{ name: title }],
  openGraph: {
    title,
    description,
    type: "website",
    images: [logo],
  },
  icons: {
    icon: [{ url: logo, type: "image/png", sizes: "any" }],
    shortcut: logo,
    apple: logo,
  },
};

export const viewport = {
  themeColor: "#325e43",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
