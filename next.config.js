/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The Collection now lives under /the-collection. Old links (flyers, Wix,
  // emails, Stripe sessions already in progress) keep working.
  async redirects() {
    return [
      { source: "/waitlist", destination: "/the-collection/waitlist", permanent: true },
      { source: "/founding", destination: "/the-collection/founding", permanent: true },
      { source: "/founding/:path*", destination: "/the-collection/founding/:path*", permanent: true },
      { source: "/next", destination: "/the-collection/next", permanent: true },
    ];
  },
};

module.exports = nextConfig;
