/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  turbopack: {
    root: import.meta.dirname,
  },
  outputFileTracingIncludes: {
    '/*': ['./site/**/*'],
  },
}

export default nextConfig
