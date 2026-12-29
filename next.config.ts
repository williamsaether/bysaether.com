import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Preserve the request origin during internal locale rewrites, including loopback addresses.
  skipProxyUrlNormalize: true,
  poweredByHeader: false,
  // Printed as a QR code in photo books. Never remove /fotobok: only change where it points, and keep it temporary.
  async redirects() {
    return [{ source: "/fotobok", destination: "/no/photobook", permanent: false }];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'" },
      ],
    }, {
      source: "/:prefix*/l/:token",
      headers: [
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
      ],
    }];
  },
  turbopack: {
    root: process.cwd()
  },
  images: {
    qualities: [25, 50, 75, 100]
  }
};

export default nextConfig;
