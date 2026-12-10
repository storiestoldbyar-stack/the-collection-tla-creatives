import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "The Collection by TLA Creatives",
  description:
    "The Collection by TLA Creatives is a verified network of working creatives in Fort Wayne, in every discipline and niche: photo, video, styling, hair and makeup, copy, design, modeling, performance, music and more. Credit the makers.",
  openGraph: {
    title: "The Collection by TLA Creatives",
    description:
      "A verified network of working creatives in Fort Wayne, in every discipline. Applications are open now. Credit the makers.",
    siteName: "The Collection by TLA Creatives",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Collection by TLA Creatives",
    description:
      "A verified network of working creatives in Fort Wayne, in every discipline. Applications are open now.",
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
          href="https://fonts.googleapis.com/css2?family=Tinos:ital,wght@0,400;0,700;1,400;1,700&display=swap"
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
