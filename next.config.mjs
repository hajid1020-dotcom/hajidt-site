const pages = ["services", "about", "blog", "contact"];
export default {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/(.*)", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/t/3" }, { source: "/admin", destination: "/admin/index.html" }, ...pages.map((p) => ({ source: `/${p}`, destination: `/t/3/${p}` }))] };
  },
};
