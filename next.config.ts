import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Deterministic styled-components class ids, so server HTML and client hydrate identically.
  compiler: { styledComponents: true },
};

export default nextConfig;
