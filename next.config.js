/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // ye sabse important hai
  images: {
    unoptimized: true, // next/image ko static export me run karne ke liye
  },
};

module.exports = nextConfig;
