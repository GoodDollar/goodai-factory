const fs = require("fs");
const path = require("path");
const RAW = path.join(__dirname, "raw");
const BOARD = require(path.join(__dirname, "..", "raw", "board_items.json"));
const REPOS = ["GoodWeb3-Mono", "GoodProtocolUI", "GoodServer", "GoodProtocol", "GoodSDKs", "GoodWidget", "GoodWallet", "GoodCollective"];
const NOW = Date.parse("2026-10-23T00:00:00Z");
const days = (t) => (t ? Math.floor((NOW - Date.parse(t)) / 86400000) : null);
const COPILOT = "Copilot";
const { ACTIVE_BOARD: ACTIVE_STAGES } = require("./stages");

const data = {};
for (const r of REPOS) data[r] = JSON.parse(fs.readFileSync(path.join(RAW, `${r}.json`), "utf8"));

const byKey = new Map();
const all = [];
for (const r of REPOS) {
  for (const kind of ["issues", "prs"]) {
    for (const n of data[r][kind].nodes) {
      const row = { repo: r, kind: kind === "issues" ? "Issue" : "PR", n, key: `${r}#${n.number}` };
      byKey.set(row.key, row);
      all.push(row);
    }
  }
}
const boardRows = BOARD.filter((i) => i.content && i.content.repository).map((i) => {
  const v = i.fieldValues.nodes.find((x) => x.field && x.field.name === "Status");
  return {
    key: `${i.content.repository.nameWithOwner.replace("GoodDollar/", "")}#${i.content.number}`,
    type: i.content.__typename,
    status: v ? v.name : "(none)",
    boardState: i.content.state,
    boardAssignees: ((i.content.assignees && i.content.assignees.nodes) || []).map((a) => a.login).sort(),
    boardLabels: (i.content.labels.nodes || []).map((l) => l.name),
    itemUpdatedAt: i.updatedAt,
    title: i.content.title,
  };
});
const boardKeys = new Set(boardRows.map((b) => b.key));

const logins = (c) => ((c && c.nodes) || []).map((x) => x.login).filter(Boolean).sort();
const lastAct = (row) => {
  const n = row.n;
  const ts = [n.updatedAt];
  if (n.comments && n.comments.nodes.length) ts.push(n.comments.nodes[n.comments.nodes.length - 1].createdAt);
  if (n.timelineItems && n.timelineItems.nodes.length) ts.push(n.timelineItems.nodes[n.timelineItems.nodes.length - 1].createdAt);
  return ts.filter(Boolean).sort().pop();
};
const lastAssignEvent = (n) => {
  const ev = ((n.timelineItems && n.timelineItems.nodes) || []).filter((e) => e.__typename === "AssignedEvent" || e.__typename === "UnassignedEvent");
  return ev.length ? ev[ev.length - 1] : null;
};

const out = [];
const h = (s) => out.push(`\n## ${s}\n`);
const line = (s) => out.push(s);
const table = (head, rows) => {
  line(`| ${head.join(" | ")} |`);
  line(`|${head.map(() => "---").join("|")}|`);
  for (const r of rows) line(`| ${r.join(" | ")} |`);
};

h("1. Repo inventory (all states, full scan)");
const inv = [];
for (const r of REPOS) {
  const I = data[r].issues.nodes, P = data[r].prs.nodes;
  const comments = [...I, ...P].reduce((x, n) => x + (n.comments ? n.comments.nodes.length : 0), 0);
  const tl = [...I, ...P].reduce((x, n) => x + (n.timelineItems ? n.timelineItems.nodes.length : 0), 0);
  const subParents = I.filter((n) => n.subIssues && n.subIssues.nodes.length).length;
  const subChildren = I.filter((n) => n.parent).length;
  inv.push([r, I.length, I.filter((n) => n.state === "OPEN").length, I.filter((n) => n.state === "CLOSED").length, P.length, P.filter((n) => n.state === "OPEN").length, P.filter((n) => n.state === "MERGED").length, P.filter((n) => n.state === "CLOSED").length, comments, tl, subParents, subChildren, data[r].labels.length]);
}
table(["Repo", "Issues", "Open", "Closed", "PRs", "Open", "Merged", "Closed unmerged", "Comments", "Timeline events", "Issues with sub-issues", "Issues with parent", "Labels"], inv);

h("2. Board vs repo: status vs state (repo truth)");
const sk = (b) => b.key;
const mismatchStatus = [];
for (const b of boardRows) {
  const row = byKey.get(sk(b));
  if (!row) { mismatchStatus.push([b.key, b.status, "NOT FOUND in scan", "-"]); continue; }
  const st = row.n.state;
  if (st !== "OPEN" && b.status !== "Done") mismatchStatus.push([b.key, b.status, st, logins(row.n.assignees).join(",") || "-"]);
  if (st === "OPEN" && b.status === "Done") mismatchStatus.push([b.key, b.status, st, logins(row.n.assignees).join(",") || "-"]);
}
line(`Board items: ${boardRows.length}. Board/repo state conflicts: ${mismatchStatus.length}`);
table(["Item", "Board status", "Repo state", "Repo assignees"], mismatchStatus);

h("3. Board vs repo: assignees (board field vs repo truth)");
const assignMismatch = [];
for (const b of boardRows) {
  const row = byKey.get(b.key);
  if (!row) continue;
  const repoA = logins(row.n.assignees);
  if (JSON.stringify(repoA) !== JSON.stringify(b.boardAssignees)) assignMismatch.push([b.key, b.status, row.n.state, b.boardAssignees.join(",") || "-", repoA.join(",") || "-"]);
}
line(`Items where board assignees differ from repo assignees: ${assignMismatch.length}`);
table(["Item", "Board status", "Repo state", "Board assignees", "Repo assignees"], assignMismatch);

h("4. Board vs repo: labels");
const tierRe = /^GoodBounties/;
const tierOffBoard = all.filter((r) => r.n.labels.nodes.some((l) => tierRe.test(l.name)) && !boardKeys.has(r.key));
line(`Repo items carrying a GoodBounties label but not on board: ${tierOffBoard.length}`);
table(["Item", "State", "Labels", "Title"], tierOffBoard.map((r) => [r.key, r.n.state, r.n.labels.nodes.map((l) => l.name).filter((x) => tierRe.test(x)).join(", "), r.n.title.replace(/\|/g, "/").slice(0, 70)]));
const onBoardNoLabel = boardRows.filter((b) => !b.boardLabels.some((l) => tierRe.test(l)) && byKey.get(b.key) && !byKey.get(b.key).n.labels.nodes.some((l) => tierRe.test(l.name)));
line(`Board items with no GoodBounties label in repo: ${onBoardNoLabel.length}`);
const futureOff = all.filter((r) => r.n.labels.nodes.some((l) => l.name === "Future GoodBounty") && !boardKeys.has(r.key) && r.n.state === "OPEN");
line(`"Future GoodBounty" open, not on board: ${futureOff.length}`);
table(["Item", "Title"], futureOff.map((r) => [r.key, r.n.title.slice(0, 80)]));

h("5. Board vs repo: links (PR closes issue)");
const linkRows = [];
for (const b of boardRows) {
  const row = byKey.get(b.key);
  if (!row || row.kind !== "Issue") continue;
  const prs = (row.n.closedByPullRequestsReferences && row.n.closedByPullRequestsReferences.nodes) || [];
  const openPr = prs.filter((p) => p.state === "OPEN");
  const mergedPr = prs.filter((p) => p.state === "MERGED");
  if (openPr.length || (b.status === "In Progress" && !prs.length)) linkRows.push([b.key, b.status, row.n.state, prs.map((p) => `${p.repository.nameWithOwner.replace("GoodDollar/", "")}#${p.number}(${p.state})`).join(" ") || "none"]);
}
line(`Board items with open linked PR or In Progress without linked PR: ${linkRows.length}`);
table(["Item", "Board status", "Repo state", "Linked PRs"], linkRows);
const prNoBoard = all.filter((r) => r.kind === "PR" && r.n.state === "OPEN" && (r.n.closingIssuesReferences.nodes || []).some((c) => boardKeys.has(`${c.repository.nameWithOwner.replace("GoodDollar/", "")}#${c.number}`)));
line(`Open PRs that close a board issue: ${prNoBoard.length}`);
table(["PR", "Closes board item(s)", "Draft", "Review decision", "Last update (days)"], prNoBoard.map((r) => [r.key, (r.n.closingIssuesReferences.nodes || []).map((c) => `${c.repository.nameWithOwner.replace("GoodDollar/", "")}#${c.number}`).join(" "), r.n.isDraft, r.n.reviewDecision || "-", days(r.n.updatedAt)]));

h("6. Sub-issue structure");
const subOff = [];
for (const r of all.filter((x) => x.kind === "Issue" && x.n.subIssues && x.n.subIssues.nodes.length)) {
  for (const c of r.n.subIssues.nodes) {
    const ck = `${c.repository.nameWithOwner.replace("GoodDollar/", "")}#${c.number}`;
    if (boardKeys.has(r.key) !== boardKeys.has(ck)) subOff.push([r.key, boardKeys.has(r.key) ? "on board" : "off board", ck, boardKeys.has(ck) ? "on board" : "off board", c.state]);
  }
}
line(`Parent/child pairs where exactly one side is on the board: ${subOff.length}`);
table(["Parent", "Parent board", "Child", "Child board", "Child state"], subOff.slice(0, 200));
const orphanChildren = all.filter((r) => r.kind === "Issue" && r.n.parent && !boardKeys.has(r.key) && r.n.state === "OPEN");
line(`Open issues with a parent (sub-issue) not on board: ${orphanChildren.length}`);

h("7. Activity vs board stage");
const stale = boardRows.filter((b) => ACTIVE_STAGES.includes(b.status) && byKey.get(b.key) && byKey.get(b.key).n.state === "OPEN");
const rows7 = stale.map((b) => {
  const row = byKey.get(b.key);
  return [b.key, b.status, boardRows.length && days(lastAct(row)), logins(row.n.assignees).join(",") || "-", (row.n.comments ? row.n.comments.totalCount : 0), b.title.replace(/\|/g, "/").slice(0, 60)];
});
line(`Open board items in active stages with last activity (days): ${rows7.length}`);
table(["Item", "Board stage", "Last activity (days)", "Assignees", "Comments", "Title"], rows7.sort((a, b) => (b[2] || 0) - (a[2] || 0)));
const prepActive = boardRows.filter((b) => b.status === "Prepare AI Task" && b.boardState === "OPEN" && byKey.get(b.key) && days(lastAct(byKey.get(b.key))) <= 14);
line(`Prepare AI Task, open, with repo activity in last 14 days: ${prepActive.length}`);
table(["Item", "Last activity (days)", "Assignees", "Title"], prepActive.map((b) => [b.key, days(lastAct(byKey.get(b.key))), logins(byKey.get(b.key).n.assignees).join(",") || "-", b.title.replace(/\|/g, "/").slice(0, 70)]));

h("8. Assignment history (last assignment event, board items)");
const recentAssign = boardRows.filter((b) => byKey.get(b.key) && lastAssignEvent(byKey.get(b.key).n)).map((b) => {
  const e = lastAssignEvent(byKey.get(b.key).n);
  return [b.key, b.status, e.__typename === "AssignedEvent" ? "assigned" : "unassigned", (e.assignee && e.assignee.login) || "-", (e.actor && e.actor.login) || "-", e.createdAt.slice(0, 10)];
});
table(["Item", "Board stage", "Last event", "Assignee", "Actor", "Date"], recentAssign.slice(0, 200));

h("9. Assignment cap (2 active per person)");
const count = (filterFn, label) => {
  const c = {};
  for (const r of all) {
    if (!filterFn(r)) continue;
    for (const a of logins(r.n.assignees)) c[a] = (c[a] || 0) + 1;
  }
  return c;
};
const repoOpenIssues = count((r) => r.kind === "Issue" && r.n.state === "OPEN", "repo");
const repoOpenPRs = count((r) => r.kind === "PR" && r.n.state === "OPEN", "repo prs");
const boardActive = {};
for (const b of boardRows) {
  if (!ACTIVE_STAGES.includes(b.status) || b.boardState === "CLOSED") continue;
  for (const a of b.boardAssignees) boardActive[a] = (boardActive[a] || 0) + 1;
}
const people = new Set([...Object.keys(repoOpenIssues), ...Object.keys(repoOpenPRs), ...Object.keys(boardActive)]);
const capRows = [...people].map((p) => [p, repoOpenIssues[p] || 0, repoOpenPRs[p] || 0, boardActive[p] || 0]).sort((a, b) => b[3] - a[3] || b[1] - a[1]);
line(`Columns: repo open issues assigned, repo open PRs assigned, board active-stage items assigned (open or merged). Copilot is listed for reference.`);
table(["Person", "Repo open issues", "Repo open PRs", "Board active-stage items"], capRows);

h("10. Open PRs: review and linkage");
const openPR = all.filter((r) => r.kind === "PR" && r.n.state === "OPEN");
const noLink = openPR.filter((r) => !(r.n.closingIssuesReferences.nodes || []).length);
const noReviewReq = openPR.filter((r) => !r.n.isDraft && (!r.n.reviewRequests || !r.n.reviewRequests.nodes.length) && !(r.n.reviews && r.n.reviews.nodes.length));
line(`Open PRs: ${openPR.length}; draft ${openPR.filter((r) => r.n.isDraft).length}; not linked to an issue ${noLink.length}; non-draft with no reviewer request and no review ${noReviewReq.length}`);
const ageBuckets = { "<=7d": 0, "8-30d": 0, "31-90d": 0, ">90d": 0 };
for (const r of openPR) { const d = days(lastAct(r)); ageBuckets[d <= 7 ? "<=7d" : d <= 30 ? "8-30d" : d <= 90 ? "31-90d" : ">90d"]++; }
line(`Open PR last activity: ${JSON.stringify(ageBuckets)}`);

h("11. Activity by login (comments + reviews, last 30 and 90 days)");
const act = {};
for (const r of all) {
  for (const c of (r.n.comments && r.n.comments.nodes) || []) {
    const d = days(c.createdAt); if (d == null || !c.author) continue;
    act[c.author.login] = act[c.author.login] || { c30: 0, c90: 0, r90: 0 };
    if (d <= 30) act[c.author.login].c30++;
    if (d <= 90) act[c.author.login].c90++;
  }
  for (const rv of (r.n.reviews && r.n.reviews.nodes) || []) {
    const d = days(rv.submittedAt); if (d == null || !rv.author) continue;
    act[rv.author.login] = act[rv.author.login] || { c30: 0, c90: 0, r90: 0 };
    if (d <= 90) act[rv.author.login].r90++;
  }
}
table(["Login", "Comments 30d", "Comments 90d", "Reviews 90d"], Object.entries(act).sort((a, b) => b[1].c90 + b[1].r90 - (a[1].c90 + a[1].r90)).slice(0, 40).map(([k, v]) => [k, v.c30, v.c90, v.r90]));

h("12. Board items not found in repo scan");
const notFound = boardRows.filter((b) => !byKey.has(b.key));
line(`Count: ${notFound.length}`);
table(["Item", "Board status"], notFound.map((b) => [b.key, b.status]));

fs.writeFileSync(path.join(__dirname, "analysis.md"), out.join("\n") + "\n");
console.log("wrote analysis.md");
