const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] || '';
const isGhPages = process.env.GITHUB_ACTIONS === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isGhPages && repo !== `${process.env.GITHUB_REPOSITORY_OWNER}.github.io` ? `/${repo}` : '',
  assetPrefix: isGhPages && repo !== `${process.env.GITHUB_REPOSITORY_OWNER}.github.io` ? `/${repo}/` : '',
};

export default nextConfig;
