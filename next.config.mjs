/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.alias.canvas = false;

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
      "mmmut.ac.in",
    ],
  },
  experimental: {
    scrollRestoration: true,
  },
};

export default nextConfig;
