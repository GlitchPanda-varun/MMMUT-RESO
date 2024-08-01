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
    ],
  },
};

export default nextConfig;
