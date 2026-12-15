const MATH_KV_KEY = "math_5a_state_v1";

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method.toUpperCase();

    if (pathname === "/api/health" && method === "GET") {
      return jsonResponse({
        ok: true,
        app: "math-5a",
        hasKv: Boolean(env.HOMEWORK_KV),
      });
    }

    if (pathname === "/api/state" && method === "GET") {
      if (!env.HOMEWORK_KV) {
        return jsonResponse({ ok: false, error: "缺少 HOMEWORK_KV 绑定" }, 500);
      }
      const state = await env.HOMEWORK_KV.get(MATH_KV_KEY, { type: "json" });
      return jsonResponse({ ok: true, state: state || null });
    }

    if (pathname === "/api/state" && method === "POST") {
      if (!env.HOMEWORK_KV) {
        return jsonResponse({ ok: false, error: "缺少 HOMEWORK_KV 绑定" }, 500);
      }
      try {
        const body = await request.json();
        if (!body || typeof body !== "object" || !("state" in body)) {
          return jsonResponse({ ok: false, error: "缺少 state 字段" }, 400);
        }
        await env.HOMEWORK_KV.put(MATH_KV_KEY, JSON.stringify(body.state));
        return jsonResponse({ ok: true });
      } catch (err) {
        return jsonResponse({ ok: false, error: err.message }, 400);
      }
    }

    return env.ASSETS.fetch(request);
  },
};
