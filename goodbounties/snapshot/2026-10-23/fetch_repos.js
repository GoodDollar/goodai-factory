const { execFileSync } = require("child_process");
const fs = require("fs");

const OUT = "/workspace/agent/goodbounties/snapshot/2026-10-23/raw";
fs.mkdirSync(OUT, { recursive: true });

const REPOS = [
  "GoodWeb3-Mono", "GoodProtocolUI", "GoodServer", "GoodProtocol",
  "GoodSDKs", "GoodWidget", "GoodWallet", "GoodCollective",
];

const ISSUES_QUERY = `
query($owner: String!, $name: String!, $cursor: String) {
  repository(owner: $owner, name: $name) {
    issues(states: OPEN, first: 25, after: $cursor, orderBy: {field: UPDATED_AT, direction: DESC}) {
      pageInfo { hasNextPage endCursor }
      nodes {
        number title state url createdAt updatedAt
        author { login }
        assignees(first: 10) { nodes { login } }
        labels(first: 20) { nodes { name } }
        milestone { title }
        parent { number repository { nameWithOwner } }
        subIssuesSummary { total completed }
        subIssues(first: 30) { nodes { number state repository { nameWithOwner } } }
        comments(last: 8) { totalCount nodes { author { login } createdAt body } }
        closedByPullRequestsReferences(first: 10) { nodes { number state url repository { nameWithOwner } } }
      }
    }
  }
}`;

const PRS_QUERY = `
query($owner: String!, $name: String!, $cursor: String) {
  repository(owner: $owner, name: $name) {
    pullRequests(states: OPEN, first: 25, after: $cursor, orderBy: {field: UPDATED_AT, direction: DESC}) {
      pageInfo { hasNextPage endCursor }
      nodes {
        number title state url createdAt updatedAt isDraft
        author { login }
        assignees(first: 10) { nodes { login } }
        labels(first: 20) { nodes { name } }
        baseRefName headRefName
        reviewDecision
        reviewRequests(first: 10) { nodes { requestedReviewer { ... on User { login } ... on Team { slug } } } }
        latestOpinionatedReviews(first: 10) { nodes { author { login } state submittedAt } }
        closingIssuesReferences(first: 10) { nodes { number url state repository { nameWithOwner } } }
        comments(last: 8) { totalCount nodes { author { login } createdAt body } }
        commits(last: 1) { nodes { commit { committedDate } } }
      }
    }
  }
}`;

function gqlOnce(query, variables) {
  const body = JSON.stringify({ query, variables });
  const out = execFileSync(
    "curl",
    ["-s", "-X", "POST", "https://api.github.com/graphql",
     "-H", "Content-Type: application/json",
     "-H", "User-Agent: BountyManager",
     "-d", body],
    { maxBuffer: 256 * 1024 * 1024 }
  );
  return JSON.parse(out.toString());
}

function gql(query, variables) {
  let r;
  for (let attempt = 1; attempt <= 5; attempt++) {
    r = gqlOnce(query, variables);
    if (!(r.errors && !r.data)) return r;
    console.error("retry", attempt, JSON.stringify(r.errors).slice(0, 200));
  }
  return r;
}

function paginate(query, owner, name, field) {
  let cursor = null;
  const all = [];
  while (true) {
    const r = gql(query, { owner, name, cursor });
    if (r.errors) console.error(owner + "/" + name, "errors", JSON.stringify(r.errors).slice(0, 300));
    const conn = r.data.repository[field];
    all.push(...conn.nodes);
    if (!conn.pageInfo.hasNextPage) break;
    cursor = conn.pageInfo.endCursor;
  }
  return all;
}

const result = {};
for (const name of REPOS) {
  const issues = paginate(ISSUES_QUERY, "GoodDollar", name, "issues");
  const prs = paginate(PRS_QUERY, "GoodDollar", name, "pullRequests");
  result[name] = { issues, prs };
  console.log(`${name}: ${issues.length} open issues, ${prs.length} open PRs`);
}
fs.writeFileSync(`${OUT}/repos_open.json`, JSON.stringify(result, null, 1));
console.log("wrote repos_open.json");
