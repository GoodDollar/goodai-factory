const fs = require("fs");
const path = require("path");
const ALL = !!process.env.ALL;
const OUT = path.join(__dirname, "raw", ALL ? "history-board" : "history");
const all = JSON.parse(fs.readFileSync(path.join(OUT, "_all.json"), "utf8"));

const when = e => e.createdAt || e.committedDate || e.occurredAt || "";
const short = t => (t || "").replace("T", " ").replace("Z", "");
const trunc = s => (typeof s === "string" && s.length > 90 ? s.slice(0, 87) + "..." : s);
function flat(o, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(o)) {
    if (k === "__typename" || v === null || v === undefined) continue;
    if (typeof v === "object" && !Array.isArray(v)) flat(v, prefix + k + ".", out);
    else out[prefix + k] = Array.isArray(v) ? v.join(",") : v;
  }
  return out;
}
function details(e) {
  const f = flat(e);
  for (const k of ["createdAt", "actor.login", "committedDate", "occurredAt"]) delete f[k];
  return Object.entries(f).map(([k, v]) => `${k}=${trunc(String(v))}`).join("; ");
}
const esc = s => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");

const L = [];
const ref = i => `${i.repo}#${i.number}`;

L.push(ALL ? "# GoodBounties board item event history (all 170 items), 2026-10-23" : "# GoodBounties item event history (27 conflict items), 2026-10-22");
L.push("");
L.push("Source: GitHub GraphQL timelineItems with every event type in the schema (no itemTypes filter), including ProjectV2 status events. Raw: scan/raw/history/. Pulled by scan/history.js.");
L.push("Read-only. No writes.");
L.push("");

L.push("## Coverage");
L.push("| Item | Kind | Board status (now) | Repo state | Events fetched / total | Errors |");
L.push("|---|---|---|---|---|---|");
for (const i of all) {
  L.push(`| ${ref(i)} | ${i.kind} | ${i.boardStatus} | ${i.header ? i.header.state : "?"} | ${i.fetched}/${i.totalCount} | ${i.errors.length ? esc(i.errors.join(" / ")).slice(0, 120) : "none"} |`);
}
L.push("");

const typeCounts = {};
const typeItems = {};
for (const i of all) for (const e of i.events) {
  typeCounts[e.__typename] = (typeCounts[e.__typename] || 0) + 1;
  (typeItems[e.__typename] = typeItems[e.__typename] || new Set()).add(ref(i));
}
L.push("## Event types seen (all 27 items)");
L.push("| Event type | Count | Items |");
L.push("|---|---|---|");
for (const [t, n] of Object.entries(typeCounts).sort((a, b) => b[1] - a[1])) {
  L.push(`| ${t} | ${n} | ${[...typeItems[t]].join(", ")} |`);
}
L.push("");

const boardEvents = [];
for (const i of all) for (const e of i.events) {
  if (/ProjectV2|AddedToProject|RemovedFromProject|MovedColumns|ProjectV2ItemStatus/.test(e.__typename)) {
    boardEvents.push({ i, e });
  }
}
L.push("## Project status and membership events");
if (!boardEvents.length) L.push("None found.");
else {
  L.push("| Time (UTC) | Item | Event | Project | From | To | Actor | Automated |");
  L.push("|---|---|---|---|---|---|---|---|");
  for (const { i, e } of boardEvents.sort((a, b) => when(a.e).localeCompare(when(b.e)))) {
    const proj = (e.project && e.project.title) || "";
    L.push(`| ${short(when(e))} | ${ref(i)} | ${e.__typename} | ${esc(proj)} | ${esc(e.previousStatus ?? "")} | ${esc(e.status ?? e.column?.name ?? "")} | ${(e.actor && e.actor.login) || ""} | ${e.wasAutomated ?? ""} |`);
  }
}
L.push("");

const relTypes = /CrossReferenced|Connected|Disconnected|Closed|Reopened|SubIssue|ParentIssue|Referenced|Merged|Transferred|MarkedAsDuplicate|Renamed/;
L.push("## Relation and lifecycle events (links, closes, merges, reopens, duplicates)");
L.push("| Time (UTC) | Item | Event | Actor | Details |");
L.push("|---|---|---|---|---|");
for (const i of all) for (const e of i.events) {
  if (!relTypes.test(e.__typename)) continue;
  L.push(`| ${short(when(e))} | ${ref(i)} | ${e.__typename} | ${(e.actor && e.actor.login) || ""} | ${esc(details(e))} |`);
}
L.push("");

L.push("## Per-item chronological log");
for (const i of all) {
  L.push(`### ${ref(i)} (${i.kind}, board: ${i.boardStatus}, repo: ${i.header ? i.header.state : "?"})`);
  if (i.header) L.push(`Title: ${i.header.title}. Created ${short(i.header.createdAt)}${i.header.closedAt ? `, closed ${short(i.header.closedAt)}` : ""}${i.header.mergedAt ? `, merged ${short(i.header.mergedAt)}` : ""}.`);
  L.push("");
  L.push("| Time (UTC) | Event | Actor | Details |");
  L.push("|---|---|---|---|");
  for (const e of i.events) {
    L.push(`| ${short(when(e))} | ${e.__typename} | ${(e.actor && e.actor.login) || ""} | ${esc(details(e))} |`);
  }
  L.push("");
}

fs.writeFileSync(path.join(__dirname, ALL ? "history-board.md" : "history.md"), L.join("\n") + "\n");
console.log("wrote history.md", L.length, "lines");
