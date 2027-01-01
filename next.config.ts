import type { NextConfig } from "next";

/** `npm run build:static` makes plain files for hosting without Node.js, such as cPanel. See scripts/export-static.mjs. */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      trailingSlash: true, // writes /products/index.html, which any web server can find
      images: {
        loader: "custom",
        loaderFile: "./src/lib/static-image-loader.ts",
        // Same widths as in scripts/export-static.mjs
        imageSizes: [64, 128, 256, 384],
        deviceSizes: [640, 828, 1200, 1920, 2560],
      },
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
      async redirects() {
        return [{ source: "/designers", destination: "/trade-partners", permanent: false }];
      },
    };

export default nextConfig;
