import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Endereços antigos, para não quebrar links já compartilhados.
  async redirects() {
    return [
      { source: "/case1", destination: "/planejamento-diario", permanent: true },
      { source: "/case2", destination: "/gestao-de-pricing", permanent: true },
      { source: "/case3", destination: "/vitrine-de-vagas", permanent: true },
      { source: "/case4", destination: "/fluxo-de-candidatura", permanent: true },
    ];
  },
  // Transição entre páginas (ver page-transition.tsx).
  experimental: { viewTransition: true },
  images: { qualities: [75, 85] },
};

export default nextConfig;
