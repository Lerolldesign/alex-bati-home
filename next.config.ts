import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Redirection temporaire (307) vers le site actuel tant que le nouveau site n'est pas prêt.
        // Passer `permanent: true` (308) une fois la décision définitive.
        source: "/:path*",
        destination: "https://alex-bati-home.fr/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
