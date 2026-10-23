const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

function gql(query, variables, attempts = 6) {
  let r;
  for (let a = 1; a <= attempts; a++) {
    const out = execFileSync("curl", ["-s", "--max-time", "150", "-X", "POST", "https://api.github.com/graphql",
      "-H", "Content-Type: application/json", "-H", "User-Agent: BountyManager", "--data-binary", "@-"],
      { input: JSON.stringify({ query, variables }), maxBuffer: 512 * 1024 * 1024 }).toString();
    try { r = JSON.parse(out); } catch (e) { r = { errors: [{ message: "non-json: " + out.slice(0, 120) }] }; }
    if (!(r.errors && !r.data)) return r;
    if (a < attempts) { console.error("retry", a, JSON.stringify(r.errors).slice(0, 160)); execFileSync("sleep", [String(4 * a)]); }
  }
  return r;
}

const SNAP = path.join(__dirname, "..");
const ALL = !!process.env.ALL;
const OUT = path.join(__dirname, "raw", ALL ? "history-board" : "history");
fs.mkdirSync(OUT, { recursive: true });

function loadBoardTargets() {
  const board = require(path.join(SNAP, "raw", "board_items.json"));
  const out = [];
  for (const it of board) {
    const m = it.content.url.match(/github\.com\/GoodDollar\/([^/]+)\/(issues|pull)\/(\d+)/);
    if (!m) throw new Error("no url " + it.content.url);
    const st = (it.fieldValues.nodes.find(n => n.field && n.field.name === "Status") || {}).name;
    out.push({ repo: m[1], number: Number(m[3]), kind: m[2] === "pull" ? "PullRequest" : "Issue", boardStatus: st });
  }
  return out;
}

function loadTargets() {
  const analysis = fs.readFileSync(path.join(__dirname, "analysis.md"), "utf8");
  const sec = analysis.split("\n## 2.")[1].split("\n## 3.")[0];
  const board = require(path.join(SNAP, "raw", "board_items.json"));
  const byKey = {};
  for (const it of board) {
    const c = it.content;
    if (!c || !c.url) continue;
    const m = c.url.match(/github\.com\/GoodDollar\/([^/]+)\/(issues|pull)\/(\d+)/);
    if (!m) continue;
    byKey[`${m[1]}#${m[3]}`] = { kind: m[2] === "pull" ? "PullRequest" : "Issue", boardStatus: (it.fieldValues.nodes.find(n => n.field && n.field.name === "Status") || {}).name };
  }
  const targets = [];
  for (const m of sec.matchAll(/^\| ([A-Za-z0-9-]+)#(\d+) \| ([^|]+?) \|/gm)) {
    const key = `${m[1]}#${m[2]}`;
    const info = byKey[key];
    if (!info) throw new Error("no board item for " + key);
    targets.push({ repo: m[1], number: Number(m[2]), kind: info.kind, boardStatus: info.boardStatus });
  }
  return targets;
}

function loadSchema() {
  const q = `{ __schema { types { name kind possibleTypes { name } fields(includeDeprecated: false) { name args { name } type { kind name ofType { kind name ofType { kind name ofType { kind name ofType { kind name } } } } } } } } }`;
  const r = gql(q, {});
  if (!r.data) throw new Error("schema: " + JSON.stringify(r.errors).slice(0, 300));
  const map = {};
  for (const t of r.data.__schema.types) map[t.name] = t;
  return map;
}

function base(t) { while (t.ofType) t = t.ofType; return t; }
function isList(t) { for (let x = t; x; x = x.ofType) if (x.kind === "LIST") return true; return false; }

const SKIP = /^(body|bodyText|bodyHTML|bio|bioHTML|description|descriptionHTML|readme|readmeHTML|fullDescription|fullDescriptionHTML|email|diff|patch|avatarUrl|location|websiteUrl|twitterUsername|company|companyHTML)$/;
const WL = new Set(["login", "name", "number", "title", "state", "url", "nameWithOwner", "slug", "id", "createdAt", "previousTitle", "currentTitle", "color", "stateReason", "mergeRefName", "headRefName", "baseRefName", "oid", "messageHeadline", "committedDate", "isCrossRepository", "willCloseTarget"]);

function makeSel(map) {
  const wsel = tn => {
    const t = map[tn];
    if (!t || !t.fields) return "__typename";
    const parts = ["__typename"];
    for (const f of t.fields) {
      if (f.args && f.args.length) continue;
      const bt = map[base(f.type).name];
      if (!bt) continue;
      if ((bt.kind === "SCALAR" || bt.kind === "ENUM") && WL.has(f.name) && !isList(f.type)) parts.push(f.name);
      else if (f.name === "repository" && bt.kind === "OBJECT") parts.push("repository{nameWithOwner}");
    }
    return parts.join(" ");
  };
  const sel = tn => {
    const t = map[tn];
    if (!t || !t.fields) return "__typename";
    const parts = ["__typename"];
    for (const f of t.fields) {
      if (f.args && f.args.length) continue;
      if (SKIP.test(f.name)) continue;
      const bt = map[base(f.type).name];
      if (!bt) continue;
      if (bt.kind === "SCALAR" || bt.kind === "ENUM") { parts.push(f.name); continue; }
      if (isList(f.type) || /(Connection|Edge)$/.test(bt.name)) continue;
      if (bt.kind === "OBJECT") parts.push(`${f.name}{${wsel(bt.name)}}`);
      else if (bt.kind === "UNION" || bt.kind === "INTERFACE") {
        const frags = (bt.possibleTypes || []).filter(p => map[p.name] && map[p.name].kind === "OBJECT")
          .map(p => `... on ${p.name}{${wsel(p.name)}}`);
        parts.push(`${f.name}{__typename ${frags.join(" ")}}`);
      }
    }
    return parts.join(" ");
  };
  return { sel, wsel };
}

function timelineQuery(map, sel, kind) {
  const union = kind === "Issue" ? "IssueTimelineItems" : "PullRequestTimelineItems";
  const members = map[union].possibleTypes.map(p => p.name);
  const frags = members.map(m => `... on ${m}{ ${sel(m)} }`).join("\n");
  const root = kind === "Issue" ? "issue(number:$n)" : "pullRequest(number:$n)";
  const header = kind === "Issue" ? "id number title state stateReason createdAt closedAt" : "id number title state createdAt closedAt mergedAt";
  return `query($o:String!,$r:String!,$n:Int!,$c:String){ repository(owner:$o,name:$r){ ${root}{ ${header} timelineItems(first:100, after:$c){ totalCount pageInfo{hasNextPage endCursor} nodes{ __typename ${frags} } } } } }`;
}

function fetchItem(map, sel, t) {
  const field = t.kind === "Issue" ? "issue" : "pullRequest";
  const q = timelineQuery(map, sel, t.kind);
  let header = null, events = [], cursor = null, totalCount = null, errors = [];
  while (true) {
    const r = gql(q, { o: "GoodDollar", r: t.repo, n: t.number, c: cursor }, 3);
    if (r.errors) errors.push(JSON.stringify(r.errors).slice(0, 400));
    if (!r.data || !r.data.repository || !r.data.repository[field]) break;
    const node = r.data.repository[field];
    const { timelineItems, ...rest } = node;
    header = rest;
    totalCount = timelineItems.totalCount;
    events.push(...timelineItems.nodes.filter(Boolean));
    if (!timelineItems.pageInfo.hasNextPage) break;
    cursor = timelineItems.pageInfo.endCursor;
  }
  return { header, events, totalCount, errors };
}

function flat(o, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(o)) {
    if (k === "__typename" || v === null || v === undefined) continue;
    if (typeof v === "object" && !Array.isArray(v)) flat(v, prefix + k + ".", out);
    else out[prefix + k] = Array.isArray(v) ? v.join(",") : v;
  }
  return out;
}

const when = e => e.createdAt || e.committedDate || e.occurredAt || "";
const trunc = s => (typeof s === "string" && s.length > 90 ? s.slice(0, 87) + "..." : s);

function details(e) {
  const f = flat(e);
  for (const k of ["createdAt", "actor.login", "committedDate", "occurredAt"]) delete f[k];
  return Object.entries(f).map(([k, v]) => `${k}=${trunc(String(v))}`).join("; ");
}

function main() {
  const targets = ALL ? loadBoardTargets() : loadTargets();
  const map = loadSchema();
  const { sel } = makeSel(map);
  const all = [];
  for (const t of targets) {
    const r = fetchItem(map, sel, t);
    const sorted = [...r.events].sort((a, b) => when(a).localeCompare(when(b)));
    const rec = { ...t, totalCount: r.totalCount, fetched: r.events.length, errors: r.errors, header: r.header, events: sorted, fetchedAt: new Date().toISOString() };
    fs.writeFileSync(path.join(OUT, `${t.repo}-${t.kind}-${t.number}.json`), JSON.stringify(rec, null, 1));
    all.push(rec);
    console.log(`${t.repo}#${t.number} ${t.kind} board=${t.boardStatus} events=${r.events.length}/${r.totalCount} errors=${r.errors.length}`);
  }
  fs.writeFileSync(path.join(OUT, "_all.json"), JSON.stringify(all, null, 1));
  console.log("done", all.length);
}

main();
