const path = require("path");

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set; point it at an absolute path outside the checkout`);
  if (!path.isAbsolute(value)) throw new Error(`${name} must be an absolute path, got: ${value}`);
  return value;
}

const STATE_DIR = required("BOUNTY_STATE_DIR");
const ACTIVITY_OUT = path.join(STATE_DIR, "activity");

module.exports = {
  SNAPS: path.join(STATE_DIR, "snapshots"),
  ACTIVITY_OUT,
  ACTIVITY_STATE: path.join(ACTIVITY_OUT, "state.json"),
  LINKS_OUT: path.join(STATE_DIR, "links.md"),
  DECISION_LOG: required("BOUNTY_DECISION_LOG"),
};
