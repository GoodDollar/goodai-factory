const fs = require("fs");
const path = require("path");
const a = require("./raw/history-board/_all.json");
const { BLOCKED, MAIN_BRANCHES, stageNo } = require("./stages");
const repos = {};
for (const r of ["GoodWidget","GoodSDKs","GoodWeb3-Mono","GoodProtocolUI","GoodServer","GoodProtocol","GoodWallet","GoodCollective"]) repos[r] = require("./raw/" + r + ".json");
const repoNodes = (repo, kind) => { const c = repos[repo][kind === "PullRequest" ? "prs" : "issues"]; return c ? c.nodes : []; };
const prNode = (repo, n) => repoNodes(repo, "PullRequest").find(x => x.number === n) || null;
const prInfo = (repo, n) => { const p = prNode(repo, n); if (!p) return { state: null, base: null }; return { state: p.mergedAt ? "MERGED" : p.state, base: p.baseRefName }; };
const repoOf = nwo => nwo ? nwo.split("/")[1] : null;

const rows = [];
for (const i of a) {
  const links = new Map();
  const add = (repo, n, src) => { if (!n || (repo === i.repo && n === i.number && i.kind === "PullRequest")) return; const k = `${repo}#${n}`; links.set(k, { repo, n, src }); };
  if (i.kind === "Issue") {
    const cbp = (repos[i.repo].issues.nodes.find(x => x.number === i.number) || {}).closedByPullRequestsReferences;
    for (const p of (cbp && cbp.nodes) || []) add(repoOf(p.repository.nameWithOwner), p.number, "closedBy");
  } else {
    const p = prNode(i.repo, i.number) || {};
    for (const s of (p.closingIssuesReferences && p.closingIssuesReferences.nodes) || []) add(repoOf(s.repository.nameWithOwner), s.number, "closes-issue");
  }
  for (const e of i.events) {
    if (e.__typename === "ConnectedEvent") { const pr = [e.source, e.subject].find(x => x && x.__typename === "PullRequest"); if (pr) add(repoOf(pr.repository.nameWithOwner), pr.number, "connected"); }
    if (e.__typename === "CrossReferencedEvent" && e.willCloseTarget && e.source && e.source.__typename === "PullRequest") add(repoOf(e.source.repository && e.source.repository.nameWithOwner) || i.repo, e.source.number, "xref-closes");
  }
  const prLinks = [...links.values()].filter(l => l.repo && (l.src !== "closes-issue" || i.kind === "Issue") && !(l.repo === i.repo && l.n === i.number)).map(l => ({ ...l, ...prInfo(l.repo, l.n) }));
  const linkedIssuesOfPR = i.kind === "PullRequest" ? [...links.values()].filter(l => l.src === "closes-issue") : [];
  rows.push({ i, prLinks, linkedIssuesOfPR });
}

const evidenceOf = prs => {
  const merged = prs.filter(l => l.state === "MERGED");
  if (merged.length) return merged.some(l => MAIN_BRANCHES.has(l.base)) ? "07" : "06";
  if (prs.some(l => l.state === "OPEN")) return "03-04";
  return null;
};

const cls = [];
for (const { i, prLinks, linkedIssuesOfPR } of rows) {
  const st = i.boardStatus, rs = i.header ? i.header.state : "?";
  const reason = i.header ? i.header.stateReason : null;
  const bs = stageNo(st);
  const own = i.kind === "PullRequest" ? [{ state: rs, base: (prNode(i.repo, i.number) || {}).baseRefName }] : prLinks;
  const ev = evidenceOf(own);
  const ps = prLinks.map(l => `${l.repo}#${l.n} ${l.state || "?"}${l.base ? " into " + l.base : ""}`).join(", ");
  const closes = linkedIssuesOfPR.map(l => `${l.repo}#${l.n}`).join(", ");
  let c, note;
  if (st === BLOCKED) { c = "CANNOT"; note = "Blocked is a flag, not a stage; stage before block not recorded"; }
  else if (st === "Done") { c = "CANNOT"; note = "Done = verified in production; no production evidence in GitHub"; }
  else if (!bs) { c = "CANNOT"; note = "board status not in stage map"; }
  else if (i.kind === "Issue" && rs === "CLOSED" && !ev) { c = "CANNOT"; note = `closed (${reason || "no reason"}), no merged or open linked PR; close decision needs owner`; }
  else if (ev === "07") {
    if (bs === "07") { c = "AGREE"; note = "merged into main/master; deployment not verified"; }
    else if (bs < "07") { c = "MOVE"; note = `merged into main/master; board ${st}`; }
    else { c = "CANNOT"; note = "board ahead of linked evidence"; }
  } else if (ev === "06") {
    if (bs === "06") { c = "AGREE"; note = "merged into AI PR (not main); Prepare for Deployment"; }
    else if (bs < "06") { c = "MOVE"; note = `merged into AI PR; board ${st}`; }
    else { c = "CANNOT"; note = `board ${st} ahead of linked evidence (merged into AI PR only); check parent AI PR merge into main`; }
  } else if (ev === "03-04") {
    if (bs === "03" || bs === "04") { c = "AGREE"; note = "open linked PR; PR readiness not checked"; }
    else if (bs < "03") { c = "MOVE"; note = `open linked PR; board ${st}`; }
    else { c = "CANNOT"; note = `board ${st} ahead of linked evidence (open PR only)`; }
  } else if (bs < "03") { c = "AGREE"; note = "no linked PR; not started per GitHub"; }
  else { c = "CANNOT"; note = prLinks.length ? "only closed-unmerged PRs linked; stage not evidenced" : "no linked PR; stage not evidenced in GitHub"; }
  if (closes) note += `; closes ${closes}`;
  cls.push({ ref: `${i.repo}#${i.number}`, kind: i.kind === "PullRequest" ? "PR" : "Issue", board: st, boardStage: bs, evidenceStage: ev, repoState: rs, prs: ps, cls: c, note, url: `https://github.com/GoodDollar/${i.repo}/${i.kind === "PullRequest" ? "pull" : "issues"}/${i.number}` });
}
const count = {};
for (const r of cls) count[r.cls] = (count[r.cls] || 0) + 1;
fs.writeFileSync(path.join(__dirname, "stage-classify.json"), JSON.stringify(cls, null, 1));
console.log(count);
for (const k of ["MOVE", "CANNOT", "AGREE"]) {
  console.log("\n== " + k);
  for (const r of cls.filter(x => x.cls === k)) console.log(`${r.ref} [${r.kind}] board=${r.board} evidence=${r.evidenceStage || "-"} repo=${r.repoState} prs=[${r.prs}] :: ${r.note}`);
}
