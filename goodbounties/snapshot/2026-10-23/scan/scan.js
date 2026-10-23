const { gql } = require("./lib.js");
const { TL_ISSUE, TL_PR, TYPES_I, TYPES_P } = require("./tl.js");
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "raw");
fs.mkdirSync(OUT, { recursive: true });
const ONLY = process.argv[2] ? process.argv[2].split(",") : null;
const REPOS = ["GoodWeb3-Mono", "GoodProtocolUI", "GoodServer", "GoodProtocol", "GoodSDKs", "GoodWidget", "GoodWallet", "GoodCollective"];

const PAGE = process.env.PAGE || "50";
const PI = "pageInfo{hasNextPage endCursor}";
const COMMENTS = `comments(first:100, after:$c){ totalCount ${PI} nodes{ id author{login} createdAt updatedAt body } }`;
const TIMELINE = (kind) => `timelineItems(first:100, after:$c, itemTypes:[${(kind === "Issue" ? TYPES_I : TYPES_P).join(",")}]){ totalCount ${PI} nodes{ ${kind === "Issue" ? TL_ISSUE : TL_PR} } }`;
const SUBS = `subIssues(first:100, after:$c){ totalCount ${PI} nodes{ number title state repository{nameWithOwner} } }`;
const LABELS = `labels(first:100, after:$c){ totalCount ${PI} nodes{ name } }`;
const ASSIGNEES = `assignees(first:100, after:$c){ totalCount ${PI} nodes{ login } }`;
const REVIEWS = `reviews(first:100, after:$c){ totalCount ${PI} nodes{ id author{login} state submittedAt body } }`;

const SEL = {
  comments: () => COMMENTS,
  timelineItems: (kind) => TIMELINE(kind),
  labels: () => LABELS,
  assignees: () => ASSIGNEES,
  subIssues: () => SUBS,
  reviews: () => REVIEWS,
};

const ROOT_COMMON = `number title state url createdAt updatedAt closedAt author{login} body
  assignees(first:30){ totalCount ${PI} nodes{ login } }
  labels(first:50){ totalCount ${PI} nodes{ name } }
  ${COMMENTS.replace("$c", "$c_none").replace(/\$c_none/g, "null")}`;

function issueSelection() {
  return `id number title state stateReason url createdAt updatedAt closedAt author{login} body
    assignees(first:30){ totalCount ${PI} nodes{ login } }
    labels(first:50){ totalCount ${PI} nodes{ name } }
    milestone{ title }
    parent{ number repository{ nameWithOwner } }
    subIssuesSummary{ total completed percentCompleted }
    subIssues(first:50){ totalCount ${PI} nodes{ number title state repository{nameWithOwner} } }
    closedByPullRequestsReferences(first:20){ nodes{ number state url repository{nameWithOwner} } }
    comments(first:100){ totalCount ${PI} nodes{ id author{login} createdAt updatedAt body } }
    timelineItems(first:100, itemTypes:[${TYPES_I.join(",")}]){ totalCount ${PI} nodes{ ${TL_ISSUE} } }`;
}
function prSelection() {
  return `id number title state url isDraft createdAt updatedAt closedAt mergedAt author{login} body
    baseRefName headRefName reviewDecision additions deletions changedFiles
    mergedBy{ login }
    assignees(first:30){ totalCount ${PI} nodes{ login } }
    labels(first:50){ totalCount ${PI} nodes{ name } }
    reviewRequests(first:30){ totalCount nodes{ requestedReviewer{ ... on User{login} ... on Team{slug} } } }
    reviews(first:100){ totalCount ${PI} nodes{ id author{login} state submittedAt body } }
    closingIssuesReferences(first:20){ nodes{ number state url repository{nameWithOwner} } }
    comments(first:100){ totalCount ${PI} nodes{ id author{login} createdAt updatedAt body } }
    timelineItems(first:100, itemTypes:[${TYPES_P.join(",")}]){ totalCount ${PI} nodes{ ${TL_PR} } }`;
}

function rootQuery(kind) {
  const conn = kind === "Issue"
    ? `issues(states:[OPEN,CLOSED], first:${PAGE}, after:$cursor, orderBy:{field:CREATED_AT, direction:ASC}){ totalCount ${PI} nodes{ ${issueSelection()} } }`
    : `pullRequests(states:[OPEN,CLOSED,MERGED], first:${PAGE}, after:$cursor, orderBy:{field:CREATED_AT, direction:ASC}){ totalCount ${PI} nodes{ ${prSelection()} } }`;
  return `query($owner:String!,$name:String!,$cursor:String){ repository(owner:$owner,name:$name){ ${conn} } }`;
}

function nodeMoreQuery(kind, field) {
  return `query($id:ID!,$c:String){ node(id:$id){ ... on ${kind}{ ${SEL[field](kind)} } } }`;
}

function drainNested(kind, id, field, first) {
  const all = [...first.nodes];
  let page = first;
  while (page.pageInfo.hasNextPage) {
    const r = gql(nodeMoreQuery(kind, field), { id, c: page.pageInfo.endCursor });
    if (!r.data || !r.data.node) { console.error("nested fail", id, field, JSON.stringify(r.errors||"").slice(0,200)); break; }
    const conn = r.data.node[field];
    all.push(...conn.nodes);
    page = conn;
  }
  return all;
}

function enrich(kind, node) {
  for (const f of ["comments", "timelineItems", "labels", "assignees", "subIssues", "reviews"]) {
    const c = node[f];
    if (!c) continue;
    if (c.pageInfo && c.pageInfo.hasNextPage) {
      const nodes = drainNested(kind, node.id, f, c);
      c.nodes = nodes;
      c.pageInfo = { hasNextPage: false, endCursor: null };
      c.drained = true;
    }
  }
  return node;
}

function fetchAll(repo, kind) {
  const field = kind === "Issue" ? "issues" : "pullRequests";
  const q = rootQuery(kind);
  let cursor = null;
  const out = [];
  let pages = 0, total = null;
  while (true) {
    const r = gql(q, { owner: "GoodDollar", name: repo, cursor });
    if (r.errors && !(r.data && r.data.repository)) { console.error(repo, kind, "root error", JSON.stringify(r.errors).slice(0, 300)); break; }
    if (r.errors) console.error(repo, kind, "partial errors", JSON.stringify(r.errors).slice(0, 300));
    const conn = r.data.repository[field];
    total = conn.totalCount;
    for (const n of conn.nodes) out.push(enrich(kind, n));
    pages++;
    if (!conn.pageInfo.hasNextPage) break;
    cursor = conn.pageInfo.endCursor;
  }
  console.log(`${repo} ${kind}: ${out.length}/${total} in ${pages} pages`);
  return { totalCount: total, nodes: out };
}

function fetchLabels(repo) {
  const q = `query($owner:String!,$name:String!,$cursor:String){ repository(owner:$owner,name:$name){ labels(first:100, after:$cursor){ totalCount ${PI} nodes{ name color description } } } }`;
  let cursor = null; const out = [];
  while (true) {
    const r = gql(q, { owner: "GoodDollar", name: repo, cursor });
    const c = r.data.repository.labels;
    out.push(...c.nodes);
    if (!c.pageInfo.hasNextPage) break;
    cursor = c.pageInfo.endCursor;
  }
  return out;
}

const started = new Date().toISOString();
for (const repo of REPOS) {
  if (ONLY && !ONLY.includes(repo)) continue;
  const t0 = Date.now();
  const labels = fetchLabels(repo);
  const issues = fetchAll(repo, "Issue");
  const prs = fetchAll(repo, "PullRequest");
  fs.writeFileSync(path.join(OUT, `${repo}.json`), JSON.stringify({ repo, fetchedAt: new Date().toISOString(), labels, issues, prs }, null, 1));
  console.log(`wrote ${repo}.json (${labels.length} labels, ${issues.nodes.length} issues, ${prs.nodes.length} PRs) in ${Math.round((Date.now()-t0)/1000)}s`);
}
console.log("done, started", started);
