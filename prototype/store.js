// CampusHelp prototype data layer — browser localStorage only (simulated backend).
const CH_KEY = "campushelp.requests.v1";
const CH_CATEGORIES = ["IT Support", "Classroom Maintenance", "Library Assistance", "Administrative Services"];
const CH_PRIORITIES = ["High", "Medium", "Low"];
const CH_STATUSES = ["Open", "In Progress", "Completed"];
const CH_STAFF = ["Unassigned", "IT Desk", "Maintenance Team", "Library Desk", "Registrar Office"];

const CH_SEED = [
  { id: "CH-2026-0001", studentId: "U20261001", category: "IT Support", priority: "High", location: "Lab 204", description: "Projector in Lab 204 does not connect to the laptop.", status: "Completed", assignee: "IT Desk", history: [["Open", "2026-12-01 09:10"], ["In Progress", "2026-12-01 10:02"], ["Completed", "2026-12-01 13:40"]] },
  { id: "CH-2026-0002", studentId: "U20261044", category: "Library Assistance", priority: "Low", location: "Library, 2nd floor", description: "Request to extend the loan of two textbooks.", status: "In Progress", assignee: "Library Desk", history: [["Open", "2026-12-02 11:20"], ["In Progress", "2026-12-03 09:00"]] },
  { id: "CH-2026-0003", studentId: "U20261090", category: "Classroom Maintenance", priority: "Medium", location: "Room 112", description: "Air conditioner is leaking water.", status: "Open", assignee: "Unassigned", history: [["Open", "2026-12-04 15:45"]] },
];

function chNow() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function chLoad() {
  const raw = localStorage.getItem(CH_KEY);
  if (!raw) {
    localStorage.setItem(CH_KEY, JSON.stringify(CH_SEED));
    return structuredClone(CH_SEED);
  }
  return JSON.parse(raw);
}

function chSave(list) {
  localStorage.setItem(CH_KEY, JSON.stringify(list));
}

function chNextId(list) {
  const year = new Date().getFullYear();
  const max = list
    .map((r) => r.id)
    .filter((id) => id.startsWith(`CH-${year}-`))
    .map((id) => Number(id.split("-")[2]))
    .reduce((a, b) => Math.max(a, b), 0);
  return `CH-${year}-${String(max + 1).padStart(4, "0")}`;
}

function chCreate(data) {
  const list = chLoad();
  const request = { ...data, id: chNextId(list), status: "Open", assignee: "Unassigned", history: [["Open", chNow()]] };
  list.push(request);
  chSave(list);
  return request;
}

function chFind(id) {
  return chLoad().find((r) => r.id.toUpperCase() === String(id).trim().toUpperCase()) || null;
}

function chUpdate(id, changes) {
  const list = chLoad();
  const r = list.find((x) => x.id === id);
  if (!r) return null;
  if (changes.status && changes.status !== r.status) r.history.push([changes.status, chNow()]);
  Object.assign(r, changes);
  chSave(list);
  return r;
}

function chReset() {
  localStorage.removeItem(CH_KEY);
}
