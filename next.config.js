/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build the site as plain HTML files so GitHub Pages can show it
  output: "export",
  // The site lives at palomatill.github.io/portfolio
  basePath: "/portfolio",
  // Make each page its own folder (about/index.html) so links work on GitHub Pages
  trailingSlash: true,
  // GitHub Pages can't resize images, so use them as they are
  images: { unoptimized: true },
};

module.exports = nextConfig;
