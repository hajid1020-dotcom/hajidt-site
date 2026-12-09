import { NextResponse } from "next/server";

const OWNER = "hajid1020-dotcom";
const REPO = "hajidt-site";
const FILE = "content/home.json";
const BRANCH = "main";
const KEYS = ["hero", "intro", "serv", "why", "who", "process", "local", "cta", "foot", "tools", "skills", "works"];

export const dynamic = "force-dynamic";

function configured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.GH_TOKEN);
}

function allowed(req) {
  const given = req.headers.get("x-admin-pass") || "";
  return given.length > 0 && given === process.env.ADMIN_PASSWORD;
}

function ghHeaders() {
  return {
    Authorization: `Bearer ${process.env.GH_TOKEN}`,
    Accept: "application/vnd.github+json",
    "User-Agent": "hajidt-admin",
  };
}

async function readFile() {
  const r = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE}?ref=${BRANCH}`, {
    headers: ghHeaders(),
    cache: "no-store",
  });
  if (!r.ok) throw new Error("github read failed (" + r.status + ")");
  const j = await r.json();
  const text = Buffer.from(j.content, "base64").toString("utf8");
  return { sha: j.sha, text };
}

export async function GET(req) {
  if (!configured()) return NextResponse.json({ ok: false, error: "not configured" }, { status: 503 });
  if (!allowed(req)) return NextResponse.json({ ok: false, error: "wrong password" }, { status: 401 });
  try {
    const { text } = await readFile();
    return NextResponse.json({ ok: true, content: JSON.parse(text) });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e.message || e) }, { status: 500 });
  }
}

export async function POST(req) {
  if (!configured()) return NextResponse.json({ ok: false, error: "not configured" }, { status: 503 });
  if (!allowed(req)) return NextResponse.json({ ok: false, error: "wrong password" }, { status: 401 });
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad request body" }, { status: 400 });
  }
  const content = body && body.content;
  if (!content || typeof content !== "object" || Array.isArray(content)) {
    return NextResponse.json({ ok: false, error: "content missing" }, { status: 400 });
  }
  const missing = KEYS.filter((k) => !(k in content));
  if (missing.length) {
    return NextResponse.json({ ok: false, error: "content is missing: " + missing.join(", ") }, { status: 400 });
  }
  try {
    const { sha } = await readFile();
    const text = JSON.stringify(content, null, 2) + "\n";
    const r = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE}`, {
      method: "PUT",
      headers: { ...ghHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "Content update from /admin",
        content: Buffer.from(text, "utf8").toString("base64"),
        sha,
        branch: BRANCH,
      }),
    });
    if (!r.ok) {
      const detail = await r.text();
      return NextResponse.json({ ok: false, error: "github write failed (" + r.status + ")" }, { status: 500 });
    }
    const j = await r.json();
    return NextResponse.json({ ok: true, commit: (j.commit && j.commit.sha) || "" });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e.message || e) }, { status: 500 });
  }
}
