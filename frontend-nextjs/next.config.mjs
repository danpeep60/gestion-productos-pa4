/** @type {import('next').NextConfig} */
const nextConfig = {
  // permite mostrar con next/image las imagenes de productos que vienen de internet
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      { protocol: 'http', hostname: 'localhost' },
    ],
  },
};

export default nextConfig;
