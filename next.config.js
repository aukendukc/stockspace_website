/** @type {import('next').NextConfig} */
const basePath = process.env.NODE_ENV === 'production' ? '/stockspace_website' : '';
const nextConfig = {
  output: 'export',
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  // For GitHub Pages: set basePath to your repo name (e.g. '/stockspace_website')
  // Use '' or remove for custom domain / root deployment
  basePath,
  assetPrefix: basePath ? `${basePath}/` : '',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
