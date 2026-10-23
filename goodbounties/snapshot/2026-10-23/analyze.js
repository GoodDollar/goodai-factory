const fs = require("fs");
const path = require("path");

const RAW = path.join(__dirname, "raw");
const items = require(path.join(RAW, "board_items.json"));
const repos = require(path.join(RAW, "repos_open.json"));
const NOW = Date.parse("2026-10-23T00:00:00Z");

const days = (t) => (t ? Math.floor((NOW - Date.parse(t)) / 86400000) : null);
const statusOf = (it) => {
  const v = it.fieldValues.nodes.find((n) => n.field && n.field.name === "Status");
  return v ? v.name : "(none)";
};
const logins = (nodes) => (nodes || []).map((n) => n.login).join(",") || "-";
const key = (repo, n) => `${repo}#${n}`;

const boardRows = items
  .filter((i) => i.content && i.content.repository)
  .map((i) => ({
    key: key(i.content.repository.nameWithOwner, i.content.number),
    type: i.content.__typename,
    state: i.content.state,
    status: statusOf(i),
    title: i.content.title,
    assignees: logins(i.content.assignees && i.content.assignees.nodes),
    labels: (i.content.labels.nodes || []).map((l) => l.name),
    updatedDays: days(i.updatedAt),
  }));

const boardKeys = new Set(boardRows.map((r) => r.key));
const openIssues = [];
const openPRs = [];
for (const [r, v] of Object.entries(repos)) {
  for (const i of v.issues) openIssues.push({ repo: `GoodDollar/${r}`, ...i });
  for (const p of v.prs) openPRs.push({ repo: `GoodDollar/${r}`, ...p });
}

const out = [];
const h = (s) => out.push(`\n## ${s}\n`);
const line = (s) => out.push(s);

const statusOrder = ["Prepare AI Task", "Ready-For-Assignment", "In Progress", "In Review", "QA-Needed", "Deploy and Verify", "Blocked", "Done", "(none)"];
const byStatus = {};
for (const r of boardRows) {
  byStatus[r.status] = byStatus[r.status] || { total: 0, open: 0, noAssignee: 0, stale90: 0 };
  const g = byStatus[r.status];
  g.total++;
  if (r.state === "OPEN") g.open++;
  if (r.assignees === "-") g.noAssignee++;
  if (r.updatedDays > 90) g.stale90++;
}
h("Board status (project #5, 170 items)");
line("| Status | Items | Open in repo | No assignee | Not updated >90d |");
line("|---|---|---|---|---|");
for (const s of statusOrder) {
  const g = byStatus[s];
  if (g) line(`| ${s} | ${g.total} | ${g.open} | ${g.noAssignee} | ${g.stale90} |`);
}

const byRepo = {};
for (const r of boardRows) {
  const repo = r.key.split("#")[0];
  byRepo[repo] = (byRepo[repo] || 0) + 1;
}
h("Board items by repo vs open items in repo");
line("| Repo | Board items | Open issues in repo | Open PRs in repo | Open repo issues not on board | Open repo PRs not on board |");
line("|---|---|---|---|---|---|");
for (const name of Object.keys(repos)) {
  const full = `GoodDollar/${name}`;
  const oi = openIssues.filter((i) => i.repo === full);
  const op = openPRs.filter((p) => p.repo === full);
  line(
    `| ${name} | ${byRepo[full] || 0} | ${oi.length} | ${op.length} | ${oi.filter((i) => !boardKeys.has(key(full, i.number))).length} | ${op.filter((p) => !boardKeys.has(key(full, p.number))).length} |`
  );
}

h("Conflict: board says closed/merged, but status is not Done");
const closedNotDone = boardRows.filter((r) => r.state !== "OPEN" && r.status !== "Done");
line(`Count: ${closedNotDone.length}`);
line("| Item | Board status | Repo state | Assignees | Board updated (days) |");
line("|---|---|---|---|---|");
for (const r of closedNotDone) line(`| ${r.key} | ${r.status} | ${r.state} | ${r.assignees} | ${r.updatedDays} |`);

h("Conflict: board says Done, repo item still open");
for (const r of boardRows.filter((r) => r.status === "Done" && r.state === "OPEN")) {
  line(`- ${r.key} (${r.title})`);
}

h("Board Blocked items");
for (const r of boardRows.filter((r) => r.status === "Blocked")) {
  line(`- ${r.key} | ${r.state} | assignees: ${r.assignees} | updated ${r.updatedDays}d | ${r.title}`);
}

h("Active board items (In Progress, In Review, QA-Needed, Deploy and Verify) - open or merged");
const active = boardRows.filter((r) => ["In Progress", "In Review", "QA-Needed", "Deploy and Verify"].includes(r.status) && r.state !== "CLOSED");
line(`Count: ${active.length}`);
line("| Status | Item | Repo state | Assignees | Updated (days) | Title |");
line("|---|---|---|---|---|---|");
for (const r of active) line(`| ${r.status} | ${r.key} | ${r.state} | ${r.assignees} | ${r.updatedDays} | ${r.title.replace(/\|/g, "/").slice(0, 70)} |`);

h("Repo tier-labelled issues not on the board");
const tierRe = /^GoodBounties - /;
const tierNotOnBoard = openIssues.filter((i) => i.labels.nodes.some((l) => tierRe.test(l.name)) && !boardKeys.has(key(i.repo, i.number)));
line(`Count: ${tierNotOnBoard.length}`);
for (const i of tierNotOnBoard) {
  line(`- ${i.repo}#${i.number} [${i.labels.nodes.filter((l) => tierRe.test(l.name)).map((l) => l.name).join(", ")}] upd ${days(i.updatedAt)}d: ${i.title}`);
}
const futureGB = openIssues.filter((i) => i.labels.nodes.some((l) => l.name === "Future GoodBounty") && !boardKeys.has(key(i.repo, i.number)));
line(`\n"Future GoodBounty" label, open, not on board: ${futureGB.length}`);
for (const i of futureGB) line(`- ${i.repo}#${i.number}: ${i.title}`);

h("Open PRs: review state and age");
const prDecision = {};
for (const p of openPRs) prDecision[p.reviewDecision || "none"] = (prDecision[p.reviewDecision || "none"] || 0) + 1;
line(`Open PRs: ${openPRs.length}; draft: ${openPRs.filter((p) => p.isDraft).length}; no assignee (non-draft): ${openPRs.filter((p) => !p.isDraft && p.assignees.nodes.length === 0).length}`);
line(`Review decision: ${JSON.stringify(prDecision)}`);
const ageBucket = (d) => (d > 90 ? ">90d" : d > 30 ? "31-90d" : d > 7 ? "8-30d" : "<=7d");
const prAge = {};
for (const p of openPRs) prAge[ageBucket(days(p.updatedAt))] = (prAge[ageBucket(days(p.updatedAt))] || 0) + 1;
line(`Last update age: ${JSON.stringify(prAge)}`);
line(`Open PRs closing an issue (linked): ${openPRs.filter((p) => p.closingIssuesReferences.nodes.length).length}`);
line("\nNon-draft open PRs with changes requested:");
for (const p of openPRs.filter((p) => !p.isDraft && p.reviewDecision === "CHANGES_REQUESTED")) {
  line(`- ${p.repo}#${p.number} upd ${days(p.updatedAt)}d: ${p.title}`);
}

h("Open PRs that close an issue not on the board");
for (const p of openPRs) {
  for (const c of p.closingIssuesReferences.nodes) {
    const k = key(c.repository.nameWithOwner, c.number);
    if (!boardKeys.has(k)) line(`- ${p.repo}#${p.number} closes ${k} (not on board)`);
  }
}

h("Assignment pattern on board");
let entries = 0, copilot = 0;
for (const r of boardRows) {
  if (r.assignees === "-") continue;
  for (const a of r.assignees.split(",")) {
    entries++;
    if (a === "Copilot") copilot++;
  }
}
line(`Assignee entries on board: ${entries}; of which "Copilot": ${copilot}`);

fs.writeFileSync(path.join(__dirname, "analysis.md"), out.join("\n") + "\n");
console.log("wrote analysis.md");
