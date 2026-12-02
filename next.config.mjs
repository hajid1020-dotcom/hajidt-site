const pages = ["services", "about", "blog", "contact"];
export default {
  reactStrictMode: true,
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/t/3" }, { source: "/admin", destination: "/admin/index.html" }, ...pages.map((p) => ({ source: `/${p}`, destination: `/t/3/${p}` }))] };
  },
};
