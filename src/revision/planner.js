// Decides which subtopics go into each Independent Study block.
//
// Order: every red, then every amber, then every green, finishing a first pass
// before the first exam. Any time left goes round again in the same order.
// Subtopics with no rating haven't been taught yet, so they are never scheduled;
// time for them is included in the forecast, and rating one puts it in the queue.
//
// Nothing about the plan is stored. It is rebuilt from ratings and ticked-off
// sessions, so a missed session or a changed rating reshuffles it by itself.
import { COURSES } from "./topics.js";

export const DEFAULT_MINUTES = { r: 90, a: 45, g: 20 };
export const RATINGS = ["r", "a", "g"];
export const RATING_NAME = { r: "Red", a: "Amber", g: "Green" };

// AQA's June 2027 dates. Students can change them.
export const EXAMS = [
  { id: "eco-1", course: "eco", paper: 1, date: "2027-05-10", start: "09:00", minutes: 120 },
  { id: "eco-2", course: "eco", paper: 2, date: "2027-05-17", start: "13:30", minutes: 120 },
  { id: "eco-3", course: "eco", paper: 3, date: "2027-06-07", start: "09:00", minutes: 120 },
  { id: "acc-1", course: "acc", paper: 1, date: "2027-05-17", start: "09:00", minutes: 180 },
  { id: "acc-2", course: "acc", paper: 2, date: "2027-05-24", start: "09:00", minutes: 180 },
  { id: "fm-1", course: "fm", paper: 1, date: "2027-05-20", start: "13:30", minutes: 120 },
  { id: "fm-2", course: "fm", paper: 2, date: "2027-05-25", start: "13:30", minutes: 120 },
  { id: "fm-3", course: "fm", paper: 3, date: "2027-06-10", start: "13:30", minutes: 120 },
];

export const ITEMS = new Map();
for (const course of COURSES) {
  for (const group of course.groups) {
    for (const topic of group.topics) {
      for (const item of topic.items) {
        ITEMS.set(item.id, { ...item, topic, course: course.id, order: ITEMS.size });
      }
    }
  }
}
export const courseName = (id) => COURSES.find((c) => c.id === id)?.name || id;

export const activeCourses = (data) => data.revision?.courses || [];

export function examsFor(data) {
  const courses = activeCourses(data);
  const saved = data.revision?.exams || {};
  return EXAMS
    .filter((e) => courses.includes(e.course))
    .map((e) => ({ ...e, ...saved[e.id], label: `${courseName(e.course)} Paper ${e.paper} exam` }))
    .sort((a, b) => (a.date + a.start < b.date + b.start ? -1 : 1));
}

// Which courses a study subject revises: an explicit link, else its name, else
// (for the generic "Independent Study" entry) all of them.
export function coursesForSubject(subject, courses) {
  if (subject.course) return courses.filter((c) => c === subject.course);
  const label = (subject.label || "").toLowerCase();
  if (/independent study|^revision$|^study$/.test(label)) return courses;
  const named = /further|^fm$/.test(label) ? "fm" : /account/.test(label) ? "acc" : /econ/.test(label) ? "eco" : null;
  return courses.filter((c) => c === named);
}

// Last day a study subject is worth scheduling: the day before its final exam.
// Null means no limit (it isn't linked to a course here).
export function subjectEndsOn(subject, data) {
  const linked = coursesForSubject(subject, activeCourses(data));
  if (!linked.length) return null;
  return examsFor(data).filter((e) => linked.includes(e.course)).map((e) => e.date).sort().pop() || null;
}

const STEPS = { r: 2, a: 1, g: 1 }; // a red gets a learning session, then an exam-question one
const stepMinutes = (rating, minutes) => minutes[rating] / STEPS[rating];
const RANK = { r: 0, a: 1, g: 2 };
const ALMOST = 0.2; // a step that is 80% done counts as done
const stepsDone = (units) => Math.floor(units + ALMOST);

// Sessions already ticked off for each item since it got its current rating.
// A changed rating starts again at that level: red → amber earns an amber session.
export function progressFrom(completions, ratings) {
  const progress = {};
  for (const done of Object.values(completions || {})) {
    for (const part of done.topics || []) {
      const rating = ratings[part.id];
      if (!rating?.r || (done.at || 0) < rating.t) continue;
      progress[part.id] = (progress[part.id] || 0) + part.units;
    }
  }
  return progress;
}

const stage = (rating, units) => {
  const steps = stepsDone(units);
  return { round: Math.floor(steps / STEPS[rating]), step: steps % STEPS[rating], partial: units - steps > 0.01 };
};
const taskName = (rating, { round, step }) => {
  if (round > 0) return "Revisit with exam questions";
  if (rating === "r") return step === 0 ? "Learn it" : "Exam questions";
  return rating === "a" ? "Practise it" : "Quick check";
};

const compare = (a, b) => {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
  return 0;
};

/**
 * @param days  every day from today to the last exam, in order: { iso, blocks }
 * @returns blocks: { "iso__blockId": [{ id, min, units, task }] } plus a forecast
 */
export function buildPlan({ data, ratings, days }) {
  const courses = activeCourses(data);
  const minutes = { ...DEFAULT_MINUTES, ...data.revision?.minutes };
  const exams = examsFor(data);
  const examsStart = exams[0]?.date || null;
  const progress = progressFrom(data.completions, ratings);
  const pools = Object.fromEntries(
    (data.profile.studySubjects || []).map((s) => [s.id, coursesForSubject(s, courses)])
  );

  const rated = [];
  const untaught = [];
  for (const item of ITEMS.values()) {
    if (!courses.includes(item.course)) continue;
    const r = ratings[item.id]?.r;
    if (!r) { untaught.push(item); continue; }
    const dates = exams.filter((e) => e.course === item.course && item.topic.papers.includes(e.paper)).map((e) => e.date);
    rated.push({ item, r, dates, units: progress[item.id] || 0, coveredOn: null });
  }
  for (const x of rated) if (stage(x.r, x.units).round > 0) x.coveredOn = "done";

  // Work still needed for the first pass, before any planning uses it up.
  const need = Object.fromEntries(courses.map((c) => [c, 0]));
  for (const x of rated) if (!x.coveredOn) need[x.item.course] += (STEPS[x.r] - x.units) * stepMinutes(x.r, minutes);
  const reserve = Object.fromEntries(courses.map((c) => [c, untaught.filter((i) => i.course === c).length * minutes.a]));

  const given = Object.fromEntries(courses.map((c) => [c, 0]));
  const capacity = {}; // study minutes before the first exam, per study subject
  const blocks = {};

  for (const day of days) {
    for (const block of day.blocks) {
      if (block.category !== "Independent Study") continue;
      const pool = pools[block.subjectId] || [];
      if (!pool.length || (data.completions || {})[`${day.iso}__${block.id}`]) continue;
      const length = block.end - block.start;
      if (day.iso < examsStart) capacity[block.subjectId] = (capacity[block.subjectId] || 0) + length;

      const parts = [];
      let left = length;
      while (left > 0) {
        if (parts.length && left < 15) { parts[parts.length - 1].min += left; break; }
        let best = null;
        let bestKey = null;
        for (const x of rated) {
          if (!pool.includes(x.item.course) || parts.some((p) => p.id === x.item.id)) continue;
          const next = x.dates.find((d) => d > day.iso);
          if (!next) continue; // its last exam has been
          const s = stage(x.r, x.units);
          const key = [
            day.iso >= examsStart ? next : "", // once exams begin, the next paper comes first
            s.round, RANK[x.r], s.step, s.partial ? 0 : 1,
            pool.length > 1 ? given[x.item.course] : 0, // share mixed time between courses
            x.dates[0], x.item.order,
          ];
          if (!best || compare(key, bestKey) < 0) { best = x; bestKey = key; }
        }
        if (!best) break;
        const s = stage(best.r, best.units);
        const per = stepMinutes(best.r, minutes);
        const target = stepsDone(best.units) + 1;
        const wanted = Math.max(10, Math.round((target - best.units) * per));
        const min = Math.min(wanted, left);
        const units = min >= wanted ? target - best.units : min / per;
        parts.push({ id: best.item.id, min, units, task: taskName(best.r, s) });
        best.units += units;
        given[best.item.course] += min;
        left -= min;
        if (!best.coveredOn && stage(best.r, best.units).round > 0) best.coveredOn = day.iso;
      }
      if (parts.length) blocks[`${day.iso}__${block.id}`] = parts;
    }
  }

  const inTime = (x) => x.coveredOn && (x.coveredOn === "done" || x.coveredOn < examsStart);
  const summary = Object.fromEntries(RATINGS.map((r) => {
    const list = rated.filter((x) => x.r === r);
    const dates = list.map((x) => x.coveredOn).filter((d) => d && d !== "done").sort();
    return [r, {
      total: list.length,
      done: list.filter((x) => x.coveredOn === "done").length,
      late: list.filter((x) => !inTime(x)).length,
      finishOn: list.length && list.every((x) => x.coveredOn) ? dates.pop() || "done" : null,
    }];
  }));

  // Hours a week each study subject would need for its courses, untaught topics included.
  const weeks = Math.max(1, days.filter((d) => d.iso < examsStart).length / 7);
  const subjects = (data.profile.studySubjects || []).filter((s) => pools[s.id].length).map((s) => {
    const sharing = (c) => Object.values(pools).filter((p) => p.includes(c)).length;
    const needed = pools[s.id].reduce((sum, c) => sum + (need[c] + reserve[c]) / sharing(c), 0);
    const available = capacity[s.id] || 0;
    return {
      id: s.id, label: s.label, needed, available,
      hoursNow: Number(s.hoursPerWeek) || 0,
      hoursNeeded: Math.ceil((needed / 60 / weeks) * 2) / 2,
      short: needed > available,
    };
  });

  const total = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  return {
    blocks, summary, subjects, examsStart, exams,
    untaught: untaught.map((i) => i.id),
    ratedMinutes: total(need), untaughtMinutes: total(reserve), availableMinutes: total(capacity),
    unscheduled: courses.filter((c) => !Object.values(pools).some((p) => p.includes(c))),
  };
}
