import { test } from "node:test";
import assert from "node:assert/strict";
import { ITEMS, buildPlan, coursesForSubject, progressFrom, subjectEndsOn } from "./planner.js";

const eco = [...ITEMS.values()].filter((i) => i.course === "eco").map((i) => i.id);
const subject = { id: "s1", label: "Economics", hoursPerWeek: 10, course: "eco" };
const makeData = (extra = {}) => ({ profile: { studySubjects: [subject] }, completions: {}, revision: { courses: ["eco"] }, ...extra });
const makeDays = (from, count, minutes = 90, subjectId = "s1") => Array.from({ length: count }, (_, n) => {
  const iso = new Date(Date.parse(`${from}T12:00Z`) + n * 864e5).toISOString().slice(0, 10);
  return { iso, blocks: [{ id: "b", category: "Independent Study", subjectId, start: 600, end: 600 + minutes }] };
});
const rate = (r, ids, t = 1) => Object.fromEntries(ids.map((id) => [id, { r, t }]));
const sequence = (plan) => Object.values(plan.blocks).flat();

test("every red, then every amber, then every green, whatever order they're rated in", () => {
  const ratings = { ...rate("g", eco.slice(0, 6)), ...rate("r", eco.slice(6, 12)), ...rate("a", eco.slice(12, 18)) };
  const order = sequence(buildPlan({ data: makeData(), ratings, days: makeDays("2027-01-04", 60) }));
  const firstPass = order.filter((p) => !p.task.startsWith("Revisit")).map((p) => ratings[p.id].r).join("");
  assert.match(firstPass, /^r+a+g+$/);
  assert.equal(new Set(order.map((p) => p.id)).size, 18);
});

test("reds get a learning session and then an exam-question session", () => {
  const order = sequence(buildPlan({ data: makeData(), ratings: rate("r", eco.slice(0, 3)), days: makeDays("2027-01-04", 3) }));
  assert.deepEqual(order.map((p) => p.task), ["Learn it", "Learn it", "Learn it", "Exam questions", "Exam questions", "Exam questions"]);
});

test("unrated subtopics are never scheduled but are allowed for", () => {
  const plan = buildPlan({ data: makeData(), ratings: { ...rate("a", eco.slice(0, 2)), ...rate("", [eco[5]]) }, days: makeDays("2027-01-04", 40) });
  assert.deepEqual([...new Set(sequence(plan).map((p) => p.id))].sort(), eco.slice(0, 2).sort());
  assert.equal(plan.untaught.length, eco.length - 2);
  assert.equal(plan.untaughtMinutes, (eco.length - 2) * 45);
});

test("a newly taught red goes straight to the front", () => {
  const days = makeDays("2027-01-04", 40);
  const before = rate("a", eco.slice(0, 10));
  const plan = buildPlan({ data: makeData(), ratings: { ...before, ...rate("r", [eco[50]], 5) }, days });
  assert.equal(sequence(plan)[0].id, eco[50]);
});

test("ticked-off work isn't repeated; a changed rating starts again at that level", () => {
  const completions = { x: { iso: "2027-01-03", at: 100, topics: [{ id: eco[0], min: 45, units: 1 }] } };
  assert.equal(progressFrom(completions, rate("a", [eco[0]], 50))[eco[0]], 1);
  assert.equal(progressFrom(completions, rate("g", [eco[0]], 200))[eco[0]], undefined);
  const plan = buildPlan({ data: makeData({ completions }), ratings: rate("a", eco.slice(0, 2), 50), days: makeDays("2027-01-04", 1) });
  assert.equal(sequence(plan)[0].id, eco[1]);
  assert.equal(plan.summary.a.done, 1);
});

test("nothing is scheduled after its last exam", () => {
  const paper1 = [...ITEMS.values()].filter((i) => i.course === "acc" && i.topic.papers.join() === "1").map((i) => i.id);
  const data = { ...makeData(), profile: { studySubjects: [{ ...subject, course: "acc" }] }, revision: { courses: ["acc"] } };
  const plan = buildPlan({ data, ratings: rate("r", paper1), days: makeDays("2027-05-10", 14) });
  assert.ok(Object.keys(plan.blocks).every((key) => key.slice(0, 10) < "2027-05-17"));
  assert.equal(subjectEndsOn(data.profile.studySubjects[0], data), "2027-05-24");
});

test("every block is filled exactly", () => {
  const ratings = { ...rate("r", eco.slice(0, 9)), ...rate("a", eco.slice(9, 30)), ...rate("g", eco.slice(30, 60)) };
  for (const minutes of [20, 50, 75, 90]) {
    const plan = buildPlan({ data: makeData(), ratings, days: makeDays("2027-01-04", 80, minutes) });
    for (const parts of Object.values(plan.blocks)) assert.equal(parts.reduce((n, p) => n + p.min, 0), minutes);
  }
});

test("too little time is reported, with the hours needed", () => {
  const plan = buildPlan({ data: makeData(), ratings: rate("r", eco), days: makeDays("2027-04-26", 28) });
  assert.ok(plan.subjects[0].short && plan.subjects[0].hoursNeeded > 60);
  assert.ok(plan.summary.r.late > 0);
});

test("study subjects are matched to courses by link, name, or the generic entry", () => {
  const all = ["fm", "acc", "eco"];
  assert.deepEqual(coursesForSubject({ label: "Independent Study" }, all), all);
  assert.deepEqual(coursesForSubject({ label: "A level Economics" }, all), ["eco"]);
  assert.deepEqual(coursesForSubject({ label: "Chemistry" }, all), []);
});
