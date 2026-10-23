// Board-only refresh for GoodDollar project #5. Reads board items only (no repo scan).
// Writes snapshots/<UTC stamp>/{board.json,board.md,delta.md}. Read-only against GitHub.
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { STAGES, stageNo } = require("../snapshot/2026-10-23/scan/stages.js");

const PROJECT = "PVT_kwDOAn88J84BIo_w";
const ROOT = __dirname;
const SNAPS = path.join(ROOT, "snapshots");
const FULL_BASELINE = path.join(ROOT, "../snapshot/2026-10-23/raw/board_items.json");

const QUERY = `
query($cursor: String) {
  node(id: "${PROJECT}") {
    ... on ProjectV2 {
      items(first: 25, after: $cursor) {
        totalCount
        pageInfo { hasNextPage endCursor }
        nodes {
          id
          type
          fieldValues(first: 30) {
            nodes {
              __typename
              ... on ProjectV2ItemFieldSingleSelectValue { name field { ... on ProjectV2SingleSelectField { name } } }
            }
          }
          content {
            __typename
            ... on Issue {
              number title state stateReason url
              repository { nameWithOwner }
              author { login }
              assignees(first: 20) { nodes { login } }
              labels(first: 30) { nodes { name } }
              parent { url }
              comments { totalCount }
              closedByPullRequestsReferences(first: 10) { nodes { url } }
            }
            ... on PullRequest {
              number title state url isDraft
              repository { nameWithOwner }
              author { login }
              assignees(first: 20) { nodes { login } }
              labels(first: 30) { nodes { name } }
              reviewDecision
              comments { totalCount }
              closingIssuesReferences(first: 10) { nodes { url } }
            }
            ... on DraftIssue { title }
          }
        }
      }
    }
  }
}`;

function gqlPage(cursor) {
  let last;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const body = JSON.stringify({ query: QUERY, variables: { cursor } });
      last = JSON.parse(
        execFileSync(
          "curl",
          ["-s", "-X", "POST", "https://api.github.com/graphql",
           "-H", "Content-Type: application/json",
           "-H", "User-Agent: BountyManager",
           "-d", body],
          { maxBuffer: 256 * 1024 * 1024 }
        ).toString()
      );
    } catch (e) {
      last = { transport: String(e).slice(0, 200) };
    }
    if (last.errors) throw new Error("GraphQL errors, run aborted: " + JSON.stringify(last.errors).slice(0, 1000));
    if (last.data && last.data.node) return last.data.node.items;
    console.error(`attempt ${attempt} failed: ${JSON.stringify(last).slice(0, 300)}`);
  }
  throw new Error("GraphQL failed after 3 attempts, run aborted");
}

function fetchBoard() {
  const nodes = [];
  let cursor = null;
  let totalCount = null;
  while (true) {
    const items = gqlPage(cursor);
    totalCount = items.totalCount;
    nodes.push(...items.nodes);
    if (!items.pageInfo.hasNextPage) break;
    cursor = items.pageInfo.endCursor;
  }
  if (nodes.length !== totalCount) throw new Error(`fetched ${nodes.length} of ${totalCount} items, run aborted`);
  return { nodes, totalCount };
}

function statusOf(n) {
  const fv = n.fieldValues.nodes.find(v => v.__typename === "ProjectV2ItemFieldSingleSelectValue" && v.field && v.field.name === "Status");
  return fv ? fv.name : "no status";
}

function norm(n) {
  const c = n.content;
  if (!c) throw new Error(`item ${n.id} has no readable content, run aborted`);
  const status = statusOf(n);
  const stage = stageNo(status) || "n/a";
  if (c.__typename === "DraftIssue") {
    return { key: `draft:${n.id}`, itemId: n.id, status, stage, type: "Draft", repo: null, number: null,
      title: c.title, state: "DRAFT", stateReason: null, url: null, author: null, assignees: [], labels: [],
      parent: null, isDraft: null, reviewDecision: null, links: [], comments: null };
  }
  const isPR = c.__typename === "PullRequest";
  const links = isPR
    ? (c.closingIssuesReferences.nodes || []).map(x => x.url)
    : (c.closedByPullRequestsReferences.nodes || []).map(x => x.url);
  return {
    key: c.url, itemId: n.id, status, stage, type: isPR ? "PullRequest" : "Issue",
    repo: c.repository.nameWithOwner, number: c.number, title: c.title, state: c.state,
    stateReason: c.stateReason || null, url: c.url, author: c.author ? c.author.login : null,
    assignees: c.assignees.nodes.map(x => x.login).sort(),
    labels: c.labels.nodes.map(x => x.name).sort(),
    parent: isPR || !c.parent ? null : c.parent.url,
    isDraft: isPR ? c.isDraft : null,
    reviewDecision: isPR ? c.reviewDecision || null : null,
    links: links.sort(),
    comments: c.comments.totalCount,
  };
}

function loadBaseline() {
  const dirs = fs.existsSync(SNAPS)
    ? fs.readdirSync(SNAPS).filter(d => fs.existsSync(path.join(SNAPS, d, "board.json"))).sort()
    : [];
  if (dirs.length) {
    const last = dirs[dirs.length - 1];
    return { name: last, records: JSON.parse(fs.readFileSync(path.join(SNAPS, last, "board.json"), "utf8")).items };
  }
  const raw = JSON.parse(fs.readFileSync(FULL_BASELINE, "utf8"));
  return { name: "2026-10-23 full scan (snapshot/2026-10-23/raw, 10:36 UTC)", records: raw.map(norm) };
}

const FIELDS = ["status", "state", "stateReason", "title", "assignees", "labels", "parent", "isDraft", "reviewDecision", "links"];
const esc = s => (s === null || s === undefined ? "" : String(s)).replace(/\|/g, "\\|").replace(/\n/g, " ");
const label = r => (r.repo ? `${r.repo.split("/")[1]}#${r.number}` : `draft ${r.itemId.slice(-6)}`);
const show = v => (Array.isArray(v) ? (v.length ? v.join(", ") : "none") : v === null || v === undefined ? "none" : String(v));

function run() {
  const { nodes, totalCount } = fetchBoard();
  const records = nodes.map(norm);
  const keys = new Set();
  for (const r of records) {
    if (keys.has(r.key)) throw new Error(`duplicate key ${r.key}, run aborted`);
    keys.add(r.key);
  }

  const now = new Date();
  const stamp = now.toISOString().slice(0, 16).replace(":", "") + "Z";
  const dir = path.join(SNAPS, stamp);
  fs.mkdirSync(dir, { recursive: true });

  const base = loadBaseline();
  const oldBy = new Map(base.records.map(r => [r.key, r]));
  const newBy = new Map(records.map(r => [r.key, r]));
  const added = records.filter(r => !oldBy.has(r.key));
  const removed = base.records.filter(r => !newBy.has(r.key));
  const changed = [];
  for (const r of records) {
    const o = oldBy.get(r.key);
    if (!o) continue;
    const diffs = FIELDS.filter(f => JSON.stringify(o[f]) !== JSON.stringify(r[f]));
    if (diffs.length) changed.push({ r, o, diffs });
  }

  const order = ["To be organized", ...STAGES.map(s => s.board), "Blocked", "no status"];
  const rank = s => { const i = order.indexOf(s); return i === -1 ? 99 : i; };
  records.sort((a, b) => rank(a.status) - rank(b.status) || (a.repo || "").localeCompare(b.repo || "") || (a.number || 0) - (b.number || 0));

  const counts = {};
  for (const r of records) counts[r.status] = (counts[r.status] || 0) + 1;

  fs.writeFileSync(path.join(dir, "board.json"), JSON.stringify({
    runAt: now.toISOString(), totalCount, fetched: records.length, baseline: base.name, items: records,
  }, null, 2));

  const boardMd = [
    `# GoodDollar project #5, board snapshot ${stamp}`,
    "",
    `Items: ${records.length} (GitHub totalCount ${totalCount}). Source: project #5 items only. No repo scan.`,
    "",
    "| Status | Count |", "|---|---|",
    ...order.filter(s => counts[s]).map(s => `| ${s} | ${counts[s]} |`),
    "",
    "| Status | Stage | Item | State | Title | Assignees | Parent |",
    "|---|---|---|---|---|---|---|",
    ...records.map(r => `| ${esc(r.status)} | ${r.stage} | ${esc(label(r))} | ${esc(r.state)}${r.isDraft ? " (draft)" : ""} | ${esc(r.title)} | ${esc(show(r.assignees))} | ${esc(r.parent ? r.parent.split("/").slice(-3).join("/") : "")} |`),
    "",
  ].join("\n");
  fs.writeFileSync(path.join(dir, "board.md"), boardMd);

  const L = [];
  L.push(`# Board delta ${stamp}`, "");
  L.push(`Compared with: ${base.name}.`, "");
  L.push(`- Items now: ${records.length} (GitHub totalCount ${totalCount}); before: ${base.records.length}`);
  L.push(`- Added to board: ${added.length}`);
  L.push(`- Removed from board: ${removed.length}`);
  L.push(`- Status changed: ${changed.filter(c => c.diffs.includes("status")).length}`);
  L.push(`- Other field changes: ${changed.filter(c => c.diffs.some(d => d !== "status")).length}`, "");

  L.push("## Status changes", "", "| Item | From | To | Title |", "|---|---|---|---|");
  for (const c of changed.filter(c => c.diffs.includes("status")))
    L.push(`| ${esc(label(c.r))} | ${esc(c.o.status)} | ${esc(c.r.status)} | ${esc(c.r.title)} |`);
  L.push("");

  L.push("## Removed from board (shown as removed, not silently dropped)", "");
  for (const o of removed) L.push(`- ${label(o)} (last status: ${o.status}, ${o.state}) ${o.title}`);
  L.push("");

  L.push("## Added to board", "");
  for (const r of added) L.push(`- ${label(r)} (${r.status}, ${r.state}) ${r.title}`);
  L.push("");

  L.push("## Other field changes", "");
  for (const c of changed.filter(c => c.diffs.some(d => d !== "status"))) {
    const parts = c.diffs.filter(d => d !== "status").map(d => `${d}: ${show(c.o[d])} -> ${show(c.r[d])}`);
    L.push(`- ${label(c.r)}: ${parts.join("; ")}`);
  }
  L.push("");
  fs.writeFileSync(path.join(dir, "delta.md"), L.join("\n"));

  console.log(JSON.stringify({ dir, items: records.length, totalCount, added: added.length, removed: removed.length, statusChanged: changed.filter(c => c.diffs.includes("status")).length, baseline: base.name }, null, 2));
}

run();
