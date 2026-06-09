/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Forcer le www (canonique)
      {
        source: "/:path*",
        has: [{ type: "host", value: "noredai.digital" }],
        destination: "https://www.noredai.digital/:path*",
        permanent: true,
      },
      // Anciennes pages supprimées (refonte 2026) -> accueil, on conserve le jus SEO
      { source: "/courtiers", destination: "/", permanent: true },
      { source: "/a-propos", destination: "/", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/solutions", destination: "/", permanent: true },
      { source: "/services", destination: "/", permanent: true },
      { source: "/methode", destination: "/", permanent: true },
      { source: "/process", destination: "/", permanent: true },
      { source: "/contact", destination: "/", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:slug*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
