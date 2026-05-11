/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "noredai.digital" }],
        destination: "https://www.noredai.digital/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
