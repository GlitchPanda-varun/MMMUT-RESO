/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
    };
    return config;
  },
  images: {
    domains: [
      "media.licdn.com",
      "www.mmmut.ac.in",
      "firebasestorage.googleapis.com",
      "res.cloudinary.com",
      "i.postimg.cc",
      "cdnjs.cloudflare.com",
      "cdnl.iconscout.com",
      "cdn-icons-mp4",
      "app.lottiefiles.com",
    ],
  },
  experimental: {
    scrollRestoration: true,
  },
};

export default nextConfig;
