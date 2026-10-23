const { execFileSync } = require("child_process");
const fs = require("fs");

const OUT = "/workspace/agent/goodbounties/snapshot/2026-10-23/raw";
fs.mkdirSync(OUT, { recursive: true });

const QUERY = `
query($cursor: String) {
  node(id: "PVT_kwDOAn88J84BIo_w") {
    ... on ProjectV2 {
      items(first: 25, after: $cursor) {
        pageInfo { hasNextPage endCursor }
        nodes {
          id
          type
          updatedAt
          isArchived
          fieldValues(first: 30) {
            nodes {
              __typename
              ... on ProjectV2ItemFieldSingleSelectValue { name field { ... on ProjectV2SingleSelectField { name } } updatedAt }
              ... on ProjectV2ItemFieldTextValue { text field { ... on ProjectV2Field { name } } updatedAt }
              ... on ProjectV2ItemFieldDateValue { date field { ... on ProjectV2Field { name } } updatedAt }
              ... on ProjectV2ItemFieldNumberValue { number field { ... on ProjectV2Field { name } } updatedAt }
              ... on ProjectV2ItemFieldIterationValue { title field { ... on ProjectV2IterationField { name } } updatedAt }
              ... on ProjectV2ItemFieldLabelValue { labels(first: 20) { nodes { name } } }
              ... on ProjectV2ItemFieldPullRequestValue { pullRequests(first: 20) { nodes { url number } } }
              ... on ProjectV2ItemFieldRepositoryValue { repository { nameWithOwner } }
              ... on ProjectV2ItemFieldUserValue { users(first: 20) { nodes { login } } }
            }
          }
          content {
            __typename
            ... on Issue {
              number title state stateReason url createdAt updatedAt closedAt
              repository { nameWithOwner }
              author { login }
              assignees(first: 20) { nodes { login } }
              labels(first: 30) { nodes { name } }
              milestone { title }
              parent { number url repository { nameWithOwner } }
              subIssuesSummary { total completed percentCompleted }
              comments { totalCount }
              closedByPullRequestsReferences(first: 10) { nodes { number url state repository { nameWithOwner } } }
            }
            ... on PullRequest {
              number title state url isDraft createdAt updatedAt closedAt mergedAt
              repository { nameWithOwner }
              author { login }
              assignees(first: 20) { nodes { login } }
              labels(first: 30) { nodes { name } }
              reviewDecision
              reviewRequests(first: 20) { nodes { requestedReviewer { ... on User { login } ... on Team { slug } } } }
              closingIssuesReferences(first: 10) { nodes { number url repository { nameWithOwner } } }
              comments { totalCount }
            }
            ... on DraftIssue { title updatedAt }
          }
        }
      }
    }
  }
}`;

function gql(variables) {
  for (let attempt = 1; attempt <= 5; attempt++) {
    const r = gqlOnce(variables);
    if (!(r.errors && !r.data)) return r;
    console.error("retry", attempt, JSON.stringify(r.errors).slice(0, 200));
  }
  return gqlOnce(variables);
}

function gqlOnce(variables) {
  const body = JSON.stringify({ query: QUERY, variables });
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

let cursor = null;
let page = 0;
const all = [];
while (true) {
  const res = gql({ cursor });
  if (res.errors) {
    console.error("errors", JSON.stringify(res.errors).slice(0, 2000));
    if (!res.data) process.exit(1);
  }
  const items = res.data.node.items;
  all.push(...items.nodes);
  page++;
  console.log(`page ${page}: ${items.nodes.length} items (total ${all.length})`);
  if (!items.pageInfo.hasNextPage) break;
  cursor = items.pageInfo.endCursor;
}

fs.writeFileSync(`${OUT}/board_items.json`, JSON.stringify(all, null, 2));
console.log("wrote", all.length, "items");
