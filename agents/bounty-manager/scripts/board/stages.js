// Board Status option names (GoodDollar project #5) mapped to the manager-brief lifecycle.
// Sources: references/manager-brief-visualization.png; admin messages 22, 24, 28, 30 (2026-10-22).
// Blocked is a label, not a stage (admin msg 30): the workstream keeps its stage.
const STAGES = [
  { no: "01", board: "Prepare AI Task", name: "Prepare AI Task" },
  { no: "02", board: "Ready for Assignment", old: "Ready-For-Assignment", name: "Ready for Assignment" },
  { no: "03", board: "In Progress", name: "In Progress" },
  { no: "04", board: "In Review", name: "In Review" },
  { no: "05", board: "QA Needed", old: "QA-Needed", name: "QA Needed" },
  { no: "06", board: "Prepare for Deployment", name: "Prepare for Deployment" },
  { no: "07", board: "Deploy & Verify", old: "Deploy and Verify", name: "Deploy & Verify" },
  { no: "08", board: "Done", name: "Done" },
];
const BLOCKED = "Blocked";
const ACTIVE_BOARD = ["In Progress", "In Review", "QA Needed", "Prepare for Deployment", "Deploy & Verify"];
const stageNo = board => { const s = STAGES.find(x => x.board === board || x.old === board); return s ? s.no : null; };
const MAIN_BRANCHES = new Set(["main", "master"]);
module.exports = { STAGES, BLOCKED, ACTIVE_BOARD, MAIN_BRANCHES, stageNo };
