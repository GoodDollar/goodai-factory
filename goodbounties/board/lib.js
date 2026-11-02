const { execFileSync } = require("child_process");
function gqlOnce(query, variables) {
  const out = execFileSync("curl", ["-s", "--max-time", "150", "-X", "POST", "https://api.github.com/graphql",
    "-H", "Content-Type: application/json", "-H", "User-Agent: BountyManager",
    "-d", JSON.stringify({ query, variables })], { maxBuffer: 512 * 1024 * 1024 }).toString();
  try { return JSON.parse(out); } catch (e) { return { errors: [{ message: "non-json: " + out.slice(0, 120) }] }; }
}
function gql(query, variables) {
  let r;
  for (let a = 1; a <= 6; a++) {
    r = gqlOnce(query, variables);
    if (!(r.errors && !r.data)) return r;
    const msg = JSON.stringify(r.errors);
    console.error("retry", a, msg.slice(0, 160));
    execFileSync("sleep", [String(4 * a)]);
  }
  return r;
}
module.exports = { gql };
