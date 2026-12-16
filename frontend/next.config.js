/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "localhost" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/sinif/8/konu/basit-makineler",
        destination: "/sinif/8/basit-makineler",
        permanent: true,
      },
      {
        source: "/sinif/8/konu/madde-donguleri-ve-cevre-sorunlari",
        destination: "/sinif/8/besin-zinciri-ve-enerji-akisi",
        permanent: true,
      },
      {
        source: "/sinif/6/canlilarda-sistemler/bitki-ve-hayvanlarda-ureme-buyume-gelisme",
        destination: "/sinif/6/canlilarda-sistemler",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://fen-platformu1-backend.vercel.app/api/:path*",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
