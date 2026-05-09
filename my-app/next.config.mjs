/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.puritanspride.com.eg',
      },
      {
        protocol: 'https',
        hostname: 'th.bing.com',
      },
    ],
  },
};

export default nextConfig;