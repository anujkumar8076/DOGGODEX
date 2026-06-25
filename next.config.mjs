/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Uploaded photos live in localStorage as data URLs, so no remote image config
  // is required for the MVP. When a real CDN is added, list it under images.remotePatterns.
};

export default nextConfig;
