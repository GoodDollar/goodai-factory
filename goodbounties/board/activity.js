// Read-only incremental activity for board items and their linked issues/PRs. Writes activity/<stamp>/ and advances state.json per repo only when that repo's read completes.
const fs = require("fs");
const path = require("path");
const { gql } = require("./lib.js");
const { TL_ISSUE, TL_PR, TYPES_I, TYPES_P } = require("./tl.js");

const ROOT = __dirname;
const SNAPS = path.join(ROOT, "snapshots");
const OUT = path.join(ROOT, "activity");
const STATE_FILE = path.join(OUT, "state.json");
const FIRST_WINDOW_MS = 7 * 24 * 3600e3;
const OVERLAP_MS = 10 * 60e3;
const SUGGEST_CAP = 100;

const COMMENT = "... on IssueComment{createdAt url author{login}}";
const REVIEW = "... on PullRequestReview{submittedAt url state author{login}}";
const COMMIT = "... on PullRequestCommit{commit{oid url messageHeadline committedDate author{user{login}}}}";
const ISSUE_TYPES = [...TYPES_I, "ISSUE_COMMENT"];
const PR_TYPES = [...TYPES_P, "ISSUE_COMMENT", "PULL_REQUEST_REVIEW", "PULL_REQUEST_COMMIT"];

const SEARCH = `query($q: String!, $since: DateTime!) {
  search(type: ISSUE, query: $q, first: 50) {
    pageInfo { hasNextPage }
    nodes {
      __typename
      ... on Issue {
        number title url state updatedAt repository { nameWithOwner }
        timelineItems(since: $since, first: 100, itemTypes: [${ISSUE_TYPES.join(",")}]) {
          totalCount
          nodes { ${TL_ISSUE} ${COMMENT} }
        }
      }
      ... on PullRequest {
        number title url state isDraft reviewDecision updatedAt repository { nameWithOwner }
        closingIssuesReferences(first: 10) { nodes { number repository { nameWithOwner } } }
        commits(last: 1) { nodes { commit { oid statusCheckRollup { state } } } }
        timelineItems(since: $since, first: 100, itemTypes: [${PR_TYPES.join(",")}]) {
          totalCount
          nodes { ${TL_PR} ${COMMENT} ${REVIEW} ${COMMIT} }
        }
      }
    }
  }
}`;

const iso = ms => new Date(ms).toISOString();
const ghDate = ms => iso(ms).replace(/\.\d{3}Z$/, "+00:00");
const keyOf = (repo, number) => `${repo.toLowerCase()}#${number}`;
const shortRepo = repo => repo.split("/")[1];
const label = (repo, number) => `${shortRepo(repo)}#${number}`;
const ghUrl = (repo, number, typename) => `https://github.com/${repo}/${typename === "PullRequest" ? "pull" : "issues"}/${number}`;
const when = t => (t ? new Date(t).toISOString().slice(0, 16).replace("T", " ") + " UTC" : "unknown time");
const refLabel = s => (s && s.repository ? label(s.repository.nameWithOwner, s.number) : "?");

function normEvent(e) {
  const t = e.__typename;
  const at = e.createdAt || e.submittedAt || (e.commit && e.commit.committedDate) || null;
  const by = (e.actor && e.actor.login) || (e.author && e.author.login)
    || (e.commit && e.commit.author && e.commit.author.user && e.commit.author.user.login) || null;
  let detail = "";
  if (t === "AssignedEvent" || t === "UnassignedEvent") detail = `assignee ${e.assignee && e.assignee.login}`;
  else if (t === "LabeledEvent" || t === "UnlabeledEvent") detail = `label ${e.label.name}`;
  else if (t === "ReviewRequestedEvent") detail = `review requested from ${(e.requestedReviewer && (e.requestedReviewer.login || e.requestedReviewer.slug)) || "?"}`;
  else if (t === "PullRequestReview") detail = `review ${e.state}`;
  else if (t === "PullRequestCommit") detail = e.commit.messageHeadline;
  else if (t === "CrossReferencedEvent") detail = `referenced from ${refLabel(e.source)}`;
  else if (t === "ClosedEvent") detail = `closed${e.closer ? " by " + refLabel(e.closer) : ""}`;
  else if (t === "MergedEvent") detail = `merged into ${e.mergeRefName}`;
  else if (t === "IssueComment") detail = "comment";
  return { type: t, at, by, detail, url: e.url || (e.commit && e.commit.url) || null };
}

function linksOf(n, self) {
  const out = [];
  const add = (ref, how) => {
    if (!ref || !ref.repository) return;
    const repo = ref.repository.nameWithOwner;
    const k = keyOf(repo, ref.number);
    if (k === self) return;
    out.push({ key: k, how, repo, number: ref.number, url: ghUrl(repo, ref.number, ref.__typename || "Issue") });
  };
  for (const c of (n.closingIssuesReferences && n.closingIssuesReferences.nodes) || []) {
    add({ ...c, __typename: "Issue" }, "closes");
  }
  for (const e of n.timelineItems.nodes.filter(Boolean)) {
    if (e.__typename === "CrossReferencedEvent") { add(e.source, "referenced"); add(e.target, "referenced"); }
    else if (e.__typename === "ConnectedEvent" || e.__typename === "DisconnectedEvent") { add(e.source, "connected"); add(e.subject, "connected"); }
  }
  const seen = new Set();
  return out.filter(l => { const id = l.key + l.how; if (seen.has(id)) return false; seen.add(id); return true; });
}

const snapDirs = fs.readdirSync(SNAPS).filter(d => fs.existsSync(path.join(SNAPS, d, "board.json"))).sort();
const snaps = snapDirs.map(d => JSON.parse(fs.readFileSync(path.join(SNAPS, d, "board.json"), "utf8")));
if (!snaps.length) throw new Error("no board snapshot; run refresh.js first");
if (snaps.some(s => isNaN(Date.parse(s.runAt)))) throw new Error("snapshot runAt is not parseable");
const latest = snaps[snaps.length - 1];

const boardItems = latest.items.filter(i => i.repo && i.number);
const boardByKey = new Map(boardItems.map(i => [keyOf(i.repo, i.number), i]));
const repos = [...new Set(boardItems.map(i => i.repo))];

const runStart = Date.now();
const state = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, "utf8")) : { lastFullRunAt: null, repos: {} };
const sinceOf = repo => (state.repos[repo] ? Date.parse(state.repos[repo]) : runStart - FIRST_WINDOW_MS);
const windowStart = Math.min(...repos.map(sinceOf));
const baseline = [...snaps].reverse().find(s => Date.parse(s.runAt) <= windowStart) || snaps[0];
const baseByKey = new Map(baseline.items.filter(i => i.repo && i.number).map(i => [keyOf(i.repo, i.number), i]));

const repoStatus = {};
const found = [];
for (const repo of repos) {
  const since = sinceOf(repo);
  const r = gql(SEARCH, { q: `repo:${repo} updated:>=${ghDate(since)} sort:updated-asc`, since: iso(since) });
  const res = r.data && r.data.search;
  if (r.errors || !res) {
    repoStatus[repo] = { status: "failed", since: iso(since), errors: (r.errors || [{ message: "no data" }]).map(e => e.message).slice(0, 3) };
    continue;
  }
  const nodes = res.nodes.filter(Boolean);
  const truncated = res.pageInfo.hasNextPage;
  if (truncated && !nodes.length) {
    repoStatus[repo] = { status: "failed", since: iso(since), errors: ["more results but empty page"] };
    continue;
  }
  repoStatus[repo] = {
    status: truncated ? "truncated" : "complete",
    since: iso(since),
    count: nodes.length,
    frontier: truncated ? nodes[nodes.length - 1].updatedAt : iso(runStart - OVERLAP_MS),
  };
  found.push(...nodes);
}

const nodes = new Map();
for (const n of found) {
  const repo = n.repository.nameWithOwner;
  const k = keyOf(repo, n.number);
  if (nodes.has(k)) continue;
  const isPR = n.__typename === "PullRequest";
  const head = isPR && n.commits.nodes[0] && n.commits.nodes[0].commit;
  const events = n.timelineItems.nodes.filter(Boolean).map(normEvent).sort((a, b) => (a.at || "").localeCompare(b.at || ""));
  nodes.set(k, {
    key: k, repo, number: n.number, isPR, title: n.title, url: n.url, state: n.state,
    isDraft: isPR ? n.isDraft : null,
    reviewDecision: isPR ? n.reviewDecision : null,
    ci: head ? (head.statusCheckRollup ? head.statusCheckRollup.state : "none") : null,
    updatedAt: n.updatedAt,
    events,
    timelineFull: n.timelineItems.nodes.length >= 100,
    links: linksOf(n, k),
  });
}

const anchors = new Map();
const push = (bk, role, node, via) => {
  if (!anchors.has(bk)) anchors.set(bk, new Map());
  const m = anchors.get(bk);
  const id = `${role}|${node.key}`;
  if (!m.has(id)) m.set(id, { role, node, via: [] });
  if (via && !m.get(id).via.includes(via)) m.get(id).via.push(via);
};
for (const node of nodes.values()) {
  if (boardByKey.has(node.key)) push(node.key, "self", node, null);
  for (const l of node.links) {
    if (boardByKey.has(l.key)) push(l.key, node.isPR ? "linked PR" : "linked issue", node, l.how);
  }
}

const srcOut = s => ({
  role: s.role, via: s.via.join(", ") || null, key: s.node.key, url: s.node.url, label: label(s.node.repo, s.node.number),
  title: s.node.title, isPR: s.node.isPR, state: s.node.state, ci: s.node.ci, reviewDecision: s.node.reviewDecision,
  events: s.node.events, eventsTotal: s.node.eventsTotal, timelineFull: s.node.timelineFull,
});

const boardReports = boardItems.map(item => {
  const k = keyOf(item.repo, item.number);
  const srcs = [...(anchors.get(k) || new Map()).values()].map(srcOut);
  const eventCount = srcs.reduce((n, s) => n + s.events.length, 0);
  const lastAt = srcs.flatMap(s => s.events.map(e => e.at)).filter(Boolean).sort().pop() || null;
  const base = baseByKey.get(k);
  const statusChanged = !base || base.status !== item.status;
  const rs = repoStatus[item.repo];
  const coverage = rs.status === "complete" ? "complete" : rs.status === "truncated" ? "partial (more updates after this run)" : "unknown (read failed)";
  return {
    key: k, label: label(item.repo, item.number), title: item.title, url: item.url, repo: item.repo,
    status: item.status, baselineStatus: base ? base.status : null, statusChanged,
    eventCount, lastAt, coverage, sources: srcs,
  };
});

const linkedNotOnBoard = [...nodes.values()]
  .filter(n => !boardByKey.has(n.key) && n.links.some(l => boardByKey.has(l.key)))
  .map(n => {
    const byBoard = new Map();
    for (const l of n.links.filter(l => boardByKey.has(l.key))) {
      if (!byBoard.has(l.key)) byBoard.set(l.key, { label: label(l.repo, l.number), url: l.url, hows: [] });
      byBoard.get(l.key).hows.push(l.how);
    }
    return { label: label(n.repo, n.number), url: n.url, title: n.title, isPR: n.isPR, state: n.state, linksTo: [...byBoard.values()] };
  });

const suggested = [...nodes.values()]
  .filter(n => !boardByKey.has(n.key) && !n.links.some(l => boardByKey.has(l.key)))
  .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""))
  .slice(0, SUGGEST_CAP)
  .map(n => ({ label: label(n.repo, n.number), url: n.url, title: n.title, isPR: n.isPR, state: n.state, updatedAt: n.updatedAt }));

const failedRepos = Object.entries(repoStatus).filter(([, s]) => s.status === "failed");
const partialTimelines = [...nodes.values()].filter(n => n.timelineFull).map(n => ({ label: label(n.repo, n.number), url: n.url, shown: n.events.length }));
const allComplete = Object.values(repoStatus).every(s => s.status === "complete");

const stamp = iso(runStart).slice(0, 16).replace(":", "") + "Z";
const runDir = path.join(OUT, stamp);

const withActivityNoChange = boardReports.filter(b => b.eventCount > 0 && !b.statusChanged);
const withActivityChanged = boardReports.filter(b => b.eventCount > 0 && b.statusChanged);
const quiet = boardReports.filter(b => b.eventCount === 0 && b.coverage === "complete");
const notChecked = boardReports.filter(b => b.eventCount === 0 && b.coverage !== "complete");

const report = {
  runAt: iso(runStart), boardSnapshot: latest.runAt, baselineSnapshot: baseline.runAt, windowStart: iso(windowStart),
  allComplete, repoStatus, failedRepos: failedRepos.map(([repo, s]) => ({ repo, errors: s.errors })), partialTimelines,
  counts: { boardItems: boardItems.length, withActivityNoStatusChange: withActivityNoChange.length, withActivityStatusChanged: withActivityChanged.length, quiet: quiet.length, notChecked: notChecked.length, linkedNotOnBoard: linkedNotOnBoard.length, suggested: suggested.length },
  withActivityNoStatusChange: withActivityNoChange, withActivityStatusChanged: withActivityChanged,
  linkedNotOnBoard, suggested, quietKeys: quiet.map(b => b.label), notCheckedKeys: notChecked.map(b => b.label),
};

const eventLine = e => `  - ${when(e.at)}, ${e.by || "unknown"}: ${e.type.replace(/Event$/, "")}${e.detail ? " (" + e.detail + ")" : ""}${e.url ? " " + e.url : ""}`;
const sourceBlock = s => {
  const head = `  - ${s.role}${s.via ? " (" + s.via + ")" : ""}: ${s.isPR ? "PR" : "issue"} [${s.label}](${s.url}) ${s.title}. State ${s.state}${s.isPR ? `, CI ${s.ci || "none"}, review ${s.reviewDecision || "none"}` : ""}.`;
  const ev = s.events.slice(-5).map(eventLine);
  const more = s.events.length > 5 ? [`    (+${s.events.length - 5} earlier in window)`] : [];
  return [head, ...more, ...ev];
};
const boardBlock = b => [
  `- [${b.label}](${b.url}) ${b.title}. Board status: ${b.status}${b.statusChanged ? ` (was ${b.baselineStatus || "not on board"} at baseline)` : " (no change since baseline)"}. Events in window: ${b.eventCount}, last ${when(b.lastAt)}.`,
  ...b.sources.filter(s => s.events.length).flatMap(sourceBlock),
];

const md = [];
md.push(`# Board activity ${stamp}`, "");
md.push(`Run started ${when(runStart)}. Board snapshot ${latest.runAt}. Status baseline ${baseline.runAt} (latest snapshot at or before window start ${when(windowStart)}).`, "");
md.push("## Read status");
for (const repo of repos) {
  const s = repoStatus[repo];
  md.push(`- ${repo}: ${s.status}, from ${when(s.since)}${s.status === "failed" ? `. READ FAILED, nothing from this repo is reported; saved time kept for retry. ${s.errors.join("; ")}` : ""}${s.status === "truncated" ? ". More updates than this run covers; continues next run." : ""}`);
}
if (partialTimelines.length) md.push(`- Timeline page full (100 events, later events not read this run): ${partialTimelines.map(p => `[${p.label}](${p.url})`).join(", ")}`);
md.push("");
md.push(`## Board items with activity and no board status change (${withActivityNoChange.length})`);
md.push(...withActivityNoChange.flatMap(boardBlock), "");
md.push(`## Board items with activity and a board status change (${withActivityChanged.length})`);
md.push(...withActivityChanged.flatMap(boardBlock), "");
md.push(`## Board items with no activity in window and complete reads: ${quiet.length}`, "");
md.push(`## Not fully checked (read failed or partial, no activity seen): ${notChecked.length}`);
md.push(...notChecked.map(b => `- [${b.label}](${b.url}) ${b.title}. Coverage: ${b.coverage}.`), "");
md.push(`## Linked to a board item but not on the board (${linkedNotOnBoard.length}; admin review, nothing changed)`);
md.push(...linkedNotOnBoard.map(l => `- [${l.label}](${l.url}) ${l.title}. ${l.state}. Linked to ${l.linksTo.map(x => `[${x.label}](${x.url}) (${[...new Set(x.hows)].join(", ")})`).join(", ")}.`), "");
md.push(`## Suggested, not on the board and not linked (suggestions only, up to ${SUGGEST_CAP})`);
md.push(...suggested.map(s => `- [${s.label}](${s.url}) ${s.title}. ${s.state}, updated ${when(s.updatedAt)}.`), "");

fs.mkdirSync(runDir, { recursive: true });
fs.writeFileSync(path.join(runDir, "activity.json"), JSON.stringify(report, null, 2));
fs.writeFileSync(path.join(runDir, "activity.md"), md.join("\n") + "\n");

for (const [repo, s] of Object.entries(repoStatus)) {
  if (s.status !== "failed") state.repos[repo] = s.frontier;
}
if (allComplete) state.lastFullRunAt = iso(runStart);
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));

console.log(JSON.stringify({ stamp, allComplete, failedRepos: report.failedRepos, counts: report.counts }, null, 2));
