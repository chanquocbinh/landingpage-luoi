import type { NextConfig } from "next";

// Trang tĩnh: `pnpm build` xuất ra thư mục out/, host được ở bất kỳ đâu.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactCompiler: true,
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
