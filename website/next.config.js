
const path = require('path');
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
    optimizePackageImports: ['@heroui/react', '@sentry/browser'],
    agentUpgrade: false
  },
  productionBrowserSourceMaps: true,
  sassOptions: {
    includePaths: [
      path.join(__dirname, 'styles'),
      path.join(__dirname, 'node_modules')
    ]
  },
};

module.exports = withSentryConfig(withBundleAnalyzer(nextConfig), {
  org: 'fightcore',
  project: 'fightcore-next',

  silent: !process.env.CI, // Can be used to suppress logs

  // Automatically tree-shake Sentry logger statements to reduce bundle size
  disableLogger: true,

  tunnelRoute: "/monitoring",
})
