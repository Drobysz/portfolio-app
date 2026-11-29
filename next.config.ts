import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },

  redirects() {
    return [
      { source: "/services", destination: "/fr", permanent: true },
      { source: "/:locale(fr|en|de)/services", destination: "/:locale", permanent: true },
      { source: "/:old(ru|it)/services", destination: "/fr", permanent: true },
      { source: "/:old(ru|it)", destination: "/fr", permanent: true },
      { source: "/:old(ru|it)/:path+", destination: "/fr/:path+", permanent: true },
    ];
  },

  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  }, 
};

export default withNextIntl(nextConfig);
