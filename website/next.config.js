const { withSentryConfig } = require('@sentry/nextjs/config');

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
/** @type {import('next-sitemap').IConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  compress: true,
  reactStrictMode: true,
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  env: {
    IS_BETA: process.env.IS_BETA,
    DO_TRACKING: process.env.DO_TRACKING,
    USE_SENTRY: process.env.USE_SENTRY
  },
  compiler: {
    reactRemoveProperties: true,
  },
  experimental: {
    optimizePackageImports: ['@heroui/react'],
    agentUpgrade: false
  },
  productionBrowserSourceMaps: true,
};

module.exports = withSentryConfig(withBundleAnalyzer(nextConfig), {
  org: 'fightcore',
  project: 'fightcore-next',

  silent: !process.env.CI, // Can be used to suppress logs

  tunnelRoute: "/monitoring",
})
