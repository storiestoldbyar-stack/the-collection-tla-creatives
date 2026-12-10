import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "The Collection by TLA Creatives",
  description:
    "The Collection is TLA Creatives' membership for seasoned working creatives in Fort Wayne — photo, video, styling, hair and makeup, copy, design, modeling, performance, music and more. Credit where credit is due.",
  openGraph: {
    title: "The Collection by TLA Creatives",
    description:
      "A vetted network of working creatives in Fort Wayne. Applications are open now. Credit where credit is due.",
    siteName: "The Collection by TLA Creatives",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Collection by TLA Creatives",
    description:
      "A vetted network of working creatives in Fort Wayne. Applications are open now.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=EB+Garamond:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
