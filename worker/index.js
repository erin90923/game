const page = /* HTML_PAGE */;
const rules = (() => {
  /* GAME_SCRIPT */
  return {dailyDetails,replayDaily,countryStoryCutover:COUNTRY_STORY_CUTOVER};
})();

const ROWS_SQL = `SELECT alias, score, ending, year FROM daily_scores
  WHERE day = ?1 AND rules = ?2 ORDER BY score DESC, submitted_at ASC, device ASC LIMIT 50`;
const MAX_BODY_BYTES = 32768;

function json(data, status = 200) {
  return Response.json(data, {status, headers:{"Cache-Control":"no-store", "X-Content-Type-Options":"nosniff"}});
}

async function readEntry(request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return {error:"請使用遊戲畫面送出。", status:415};
  }
  const reader = request.body?.getReader();
  if (!reader) return {error:"缺少決策紀錄。",status:400};
  let size = 0;
  let body = "";
  const decoder = new TextDecoder();
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return {error:"決策紀錄過長。",status:413};
      }
      body += decoder.decode(chunk.value, {stream:true});
    }
    return {data:JSON.parse(body + decoder.decode())};
  } catch {
    return {error:"無法讀取決策紀錄。",status:400};
  } finally {
    reader.releaseLock();
  }
}

async function daily(request, env, url) {
  const latest = rules.dailyDetails();
  const db = env.RANKINGS;
  if (!db) return json({error:"排行榜暫時無法使用。"}, 503);

  if (request.method === "GET") {
    const scores = await db.prepare(ROWS_SQL).bind(latest.date, latest.rules).all();
    return json({challenge:latest, rows:scores.results});
  }

  if (request.method !== "POST") return json({error:"不支援的操作。"}, 405);
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) return json({error:"請在遊戲網站送出。"}, 403);
  const entry = await readEntry(request);
  if (entry.error) return json({error:entry.error}, entry.status);
  const {alias, date, device, log, rules:version} = entry.data ?? {};
  const sameRules = version === latest.rules;
  const challenge = sameRules ? latest : rules.dailyDetails(latest.date, version);
  if (!challenge || date !== challenge.date || version !== challenge.rules || (!sameRules && date !== rules.countryStoryCutover)) {
    return json({error:"今天的題目已更新。請開啟最新的每日挑戰。"}, 409);
  }
  const displayName = typeof alias === "string" ? alias.trim().normalize("NFC") : "";
  if (!displayName || [...displayName].length > 24 || !/^[\p{L}\p{M}\p{N} ._・'-]+$/u.test(displayName) ||
      typeof device !== "string" || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(device)) {
    return json({error:"暱稱可使用 1–24 個字母、文字或數字，以及空格或一般分隔符號。"}, 400);
  }
  const result = rules.replayDaily(date, log, version);
  if (!result) return json({error:"這份決策紀錄無法重現一局完整的每日挑戰。"}, 422);

  const deviceHash = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(device))))
    .map(byte => byte.toString(16).padStart(2,"0")).join("");
  const [saved, best, scores] = await db.batch([
    db.prepare(`INSERT INTO daily_scores (day,rules,device,alias,score,ending,year,submitted_at)
      VALUES (?1,?2,?3,?4,?5,?6,?7,?8)
      ON CONFLICT (day,rules,device) DO UPDATE SET alias=excluded.alias,score=excluded.score,
      ending=excluded.ending,year=excluded.year,submitted_at=excluded.submitted_at
      WHERE excluded.score > daily_scores.score`)
      .bind(date, version, deviceHash, displayName, result.score, result.ending, result.year, Date.now()),
    db.prepare("SELECT score FROM daily_scores WHERE day=?1 AND rules=?2 AND device=?3").bind(date, version, deviceHash),
    db.prepare(ROWS_SQL).bind(date, version)
  ]);
  return json({challenge, result, best:best.results[0]?.score ?? result.score, saved:saved.meta.changes > 0, rows:scores.results});
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/daily") {
      try { return await daily(request,env,url); }
      catch (error) {
        console.error("daily leaderboard request failed", error?.message || "unknown");
        return json({error:"排行榜暫時無法使用，請稍後再試。"}, 503);
      }
    }
    if (url.pathname !== "/" && url.pathname !== "/index.html") return new Response("Not found", {status:404});
    if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, {status:405,headers:{Allow:"GET, HEAD"}});
    return new Response(request.method === "HEAD" ? null : page, {headers:{
      "Content-Type":"text/html; charset=UTF-8",
      "Cache-Control":"no-cache",
      "X-Content-Type-Options":"nosniff",
      "Content-Security-Policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'"
    }});
  }
};
