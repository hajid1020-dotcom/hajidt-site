export const dynamic = "force-dynamic";
export async function GET(req) {
  const id = process.env.GITHUB_CLIENT_ID;
  if (!id) return new Response("Not configured", { status: 500 });
  const state = crypto.randomUUID();
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", id);
  url.searchParams.set("scope", "repo,user");
  url.searchParams.set("state", state);
  return new Response(null, { status: 302, headers: { Location: url.toString(), "Set-Cookie": `oauth_state=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600` } });
}
