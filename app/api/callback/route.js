export const dynamic = "force-dynamic";
function page(status, content) {
  const msg = `authorization:github:${status}:${JSON.stringify(content)}`;
  const html = `<!doctype html><html><body><p>Signing in...</p><script>(function(){var m=${JSON.stringify(msg)};function r(e){window.opener.postMessage(m,e.origin);window.removeEventListener("message",r,false);setTimeout(function(){window.close()},300)}window.addEventListener("message",r,false);window.opener&&window.opener.postMessage("authorizing:github","*")})()</script></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
export async function GET(req) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = (req.headers.get("cookie") || "").match(/oauth_state=([^;]+)/);
  if (!code || !cookie || cookie[1] !== state) return page("error", { message: "Invalid login request" });
  const r = await fetch("https://github.com/login/oauth/access_token", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ client_id: process.env.GITHUB_CLIENT_ID, client_secret: process.env.GITHUB_CLIENT_SECRET, code }) });
  const d = await r.json();
  if (!d.access_token) return page("error", { message: d.error || "Login failed" });
  return page("success", { token: d.access_token, provider: "github" });
}
