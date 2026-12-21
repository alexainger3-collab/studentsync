import React, { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Check, ChevronDown, ChevronRight, Upload } from "lucide-react";
import { COLORS } from "../theme.jsx";
import { COURSES, METHODS } from "./topics.js";
import { DEFAULT_MINUTES, ITEMS, RATINGS, RATING_NAME, courseName, coursesForSubject } from "./planner.js";

const RAG = { r: "#F0647A", a: "#F2B33D", g: "#4CC38A" };
const DAY = 24 * 60 * 60 * 1000;

const niceDate = (iso) =>
  new Date(`${iso}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const hours = (min) => `${Math.round((min / 60) * 2) / 2}h`;
const daysUntil = (iso, todayISO) => Math.round((new Date(`${iso}T12:00`) - new Date(`${todayISO}T12:00`)) / DAY);

const card = { background: COLORS.panel, border: `1px solid ${COLORS.hair}`, borderRadius: 12, padding: 16 };
const heading = { margin: 0, color: COLORS.textLight, fontSize: 17 };
const muted = { color: COLORS.textMuted, fontSize: 13, margin: 0, lineHeight: 1.5 };
const bare = { background: "none", border: 0, padding: 0, cursor: "pointer", color: COLORS.textLight, fontFamily: "inherit", textAlign: "left" };
const plainButton = {
  background: "transparent", border: `1px solid ${COLORS.hair}`, color: COLORS.textLight, borderRadius: 8,
  padding: "8px 12px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
};
const link = { color: COLORS.textLight, textUnderlineOffset: 3 };
const list = { listStyle: "none", margin: 0, padding: 0 };

function RagButtons({ item, ratings, onRate }) {
  const current = ratings[item.id]?.r || "";
  return (
    <div role="group" aria-label={`Rating for ${item.name}`} style={{ display: "flex", gap: 5, flexShrink: 0 }}>
      {RATINGS.map((r) => (
        <button key={r} type="button" aria-pressed={current === r} aria-label={RATING_NAME[r]}
          onClick={() => onRate(item.id, current === r ? "" : r)}
          style={{
            width: 36, height: 36, borderRadius: 999, cursor: "pointer", fontWeight: 700, fontSize: 12, fontFamily: "inherit",
            border: `2px solid ${RAG[r]}`,
            background: current === r ? RAG[r] : "transparent",
            color: current === r ? COLORS.ink : RAG[r],
          }}>
          {r.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function PastPapers({ itemId }) {
  const [questions, setQuestions] = useState(null);
  useEffect(() => {
    let live = true;
    import("./pastPapers.js").then((m) => { if (live) setQuestions(m.questionsFor(itemId)); });
    return () => { live = false; };
  }, [itemId]);
  if (!questions) return <p style={muted}>Loading questions…</p>;
  if (!questions.length) return <p style={muted}>No past paper question on this in the papers used here.</p>;
  return (
    <ul style={{ ...list, fontSize: 13 }}>
      {questions.map((q) => (
        <li key={q.id} style={{ display: "flex", flexWrap: "wrap", gap: "2px 12px", padding: "7px 0", borderTop: `1px solid ${COLORS.hair}`, color: COLORS.textLight }}>
          <a href={q.url} target="_blank" rel="noopener noreferrer" style={{ ...link, fontWeight: 600 }}>{q.name}</a>
          <span style={{ flex: "1 1 180px" }}>{q.about}</span>
          {q.marks && <span style={{ color: COLORS.textMuted }}>{q.marks} mark{q.marks === 1 ? "" : "s"}</span>}
          {q.insert && <a href={q.insert} target="_blank" rel="noopener noreferrer" style={link}>Extracts</a>}
          <a href={q.markScheme} target="_blank" rel="noopener noreferrer" style={link}>Mark scheme</a>
        </li>
      ))}
    </ul>
  );
}

function HowToRevise({ topic }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <p style={{ ...muted, color: COLORS.textLight }}>{topic.tip}</p>
      <ul style={{ ...muted, paddingLeft: 18, marginTop: 6 }}>
        {topic.methods.map((m) => (
          <li key={m}><strong style={{ color: COLORS.textLight }}>{METHODS[m].name}:</strong> {METHODS[m].how}</li>
        ))}
      </ul>
    </div>
  );
}

/* The subtopics inside one Independent Study block, shown on the Today page. */
export function SessionTopics({ parts, ratings, onRate, isDone }) {
  const [open, setOpen] = useState(null);
  return (
    <ul style={{ ...list, width: "100%" }}>
      {parts.map((p) => {
        const item = ITEMS.get(p.id);
        if (!item) return null;
        const isOpen = open === p.id;
        const Chevron = isOpen ? ChevronDown : ChevronRight;
        return (
          <li key={p.id} style={{ borderTop: `1px solid ${COLORS.hair}`, padding: "9px 0" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : p.id)}
                style={{ ...bare, flex: "1 1 200px", minWidth: 0, display: "flex", gap: 8 }}>
                <Chevron size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{item.code ? `${item.code} ` : ""}{item.name}</span>
                  <span style={{ display: "block", fontSize: 12, color: COLORS.textMuted }}>
                    {courseName(item.course)} · {item.topic.name} · {p.task}, {p.min} min
                  </span>
                </span>
              </button>
              <RagButtons item={item} ratings={ratings} onRate={onRate} />
            </div>
            {isOpen && (
              <div style={{ padding: "10px 0 0 23px" }}>
                {item.formula && <p style={{ ...muted, color: COLORS.textLight, marginBottom: 8 }}>{item.formula}</p>}
                <HowToRevise topic={item.topic} />
                <PastPapers itemId={p.id} />
              </div>
            )}
          </li>
        );
      })}
      {isDone && <li style={muted}>Done. If any of these feel stronger or weaker now, change the rating and the plan will follow.</li>}
    </ul>
  );
}

function PlanSummary({ plan, todayISO, onUseHours, onShowUntaught }) {
  const { summary, examsStart, untaught, unscheduled } = plan;
  const short = plan.subjects.filter((s) => s.short);
  const nothingRated = RATINGS.every((r) => !summary[r].total);
  const outlook = (s) => {
    if (!s.total) return "none";
    if (s.done === s.total) return "all covered";
    if (s.late) return `${s.late} won't fit before exams`;
    return `covered by ${niceDate(s.finishOn)}`;
  };
  const daysLeft = daysUntil(examsStart, todayISO);
  return (
    <section style={card}>
      <h2 className="ss-display" style={heading}>
        {daysLeft > 0 ? `${daysLeft} day${daysLeft === 1 ? "" : "s"} until your first exam, ${niceDate(examsStart)}` : "Your exams have started"}
      </h2>
      {nothingRated ? (
        <p style={{ ...muted, margin: "8px 0" }}>Rate some subtopics below and they'll be added to your study sessions, reds first.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, margin: "14px 0" }}>
          {RATINGS.map((r, n) => (
            <div key={r}>
              <div style={{ color: RAG[r], fontWeight: 700, fontSize: 13 }}>{n + 1}. {RATING_NAME[r]}</div>
              <div style={{ color: COLORS.textLight, fontSize: 24, fontWeight: 700 }}>
                {summary[r].done}<span style={{ fontSize: 14, color: COLORS.textMuted, fontWeight: 500 }}> of {summary[r].total} covered</span>
              </div>
              <div style={{ fontSize: 12.5, color: summary[r].late ? RAG.a : COLORS.textMuted }}>{outlook(summary[r])}</div>
            </div>
          ))}
        </div>
      )}
      {untaught.length > 0 && (
        <p style={muted}>
          {untaught.length} subtopic{untaught.length === 1 ? " isn't" : "s aren't"} rated, so {untaught.length === 1 ? "it's" : "they're"} treated
          as not taught yet and kept out of your sessions. The plan allows about {hours(plan.untaughtMinutes)} for when you reach them.{" "}
          <button type="button" onClick={onShowUntaught} style={{ ...bare, font: "inherit", textDecoration: "underline", textUnderlineOffset: 3 }}>
            Rate what you've been taught
          </button>
        </p>
      )}
      {unscheduled.length > 0 && (
        <p style={{ ...muted, color: RAG.a, marginTop: 10 }}>
          {unscheduled.map(courseName).join(" and ")} {unscheduled.length === 1 ? "has" : "have"} no study time. Add
          {unscheduled.length === 1 ? " it" : " them"} under Manage, Sleep &amp; study.
        </p>
      )}
      {short.length > 0 && (
        <div style={{ marginTop: 14, padding: 12, borderRadius: 8, background: `${RAG.a}1c`, border: `1px solid ${RAG.a}66` }}>
          <div style={{ display: "flex", gap: 8, color: COLORS.textLight, fontSize: 13.5, fontWeight: 600 }}>
            <AlertTriangle size={16} color={RAG.a} style={{ flexShrink: 0, marginTop: 1 }} />
            Not enough study time to cover everything before exams, including what you haven't been taught yet
          </div>
          <ul style={{ ...muted, margin: "8px 0 10px", paddingLeft: 24 }}>
            {short.map((s) => (
              <li key={s.id}>
                {s.label}: needs about {s.hoursNeeded}h a week. Your target is {s.hoursNow}h
                {s.hoursNow >= s.hoursNeeded ? ", but your week doesn't have enough free time for it." : "."}
              </li>
            ))}
          </ul>
          {short.some((s) => s.hoursNow < s.hoursNeeded) && (
            <button type="button" style={plainButton} onClick={() => onUseHours(short)}>Use these hours</button>
          )}
        </div>
      )}
    </section>
  );
}

function PlanSettings({ data, plan, onSave }) {
  const minutes = { ...DEFAULT_MINUTES, ...data.revision?.minutes };
  const setExam = (exam, change) => onSave({
    ...data.revision,
    exams: { ...data.revision?.exams, [exam.id]: { date: exam.date, start: exam.start, ...change } },
  });
  return (
    <details style={card}>
      <summary style={{ cursor: "pointer", color: COLORS.textLight, fontWeight: 600, fontSize: 14 }}>Exam dates and session lengths</summary>
      <p style={{ ...muted, margin: "10px 0" }}>Dates are AQA's for June 2027. Check them, and the start times, against your own exam timetable.</p>
      <div style={{ display: "grid", gap: 8 }}>
        {plan.exams.map((e) => (
          <div key={e.id} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ flex: "1 1 170px", fontSize: 13, color: COLORS.textLight }}>{e.label}</span>
            <input key={`d${e.date}`} type="date" className="ss-input" style={{ width: 160 }} aria-label={`${e.label} date`} defaultValue={e.date}
              onBlur={(ev) => { if (ev.target.value && ev.target.value !== e.date) setExam(e, { date: ev.target.value }); }} />
            <input key={`t${e.start}`} type="time" className="ss-input" style={{ width: 120 }} aria-label={`${e.label} start time`} defaultValue={e.start}
              onBlur={(ev) => { if (ev.target.value && ev.target.value !== e.start) setExam(e, { start: ev.target.value }); }} />
          </div>
        ))}
      </div>
      <p style={{ ...muted, margin: "16px 0 8px" }}>Minutes for each subtopic. A red is split into a learning session and an exam-question session.</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {RATINGS.map((r) => (
          <label key={r} style={{ fontSize: 13, color: RAG[r], fontWeight: 600 }}>
            {RATING_NAME[r]}
            <input key={minutes[r]} type="number" min="10" max="240" step="5" className="ss-input" style={{ width: 90, display: "block", marginTop: 4 }} defaultValue={minutes[r]}
              onBlur={(ev) => {
                const value = Math.min(240, Math.max(10, Math.round(Number(ev.target.value)) || DEFAULT_MINUTES[r]));
                ev.target.value = value;
                if (value !== minutes[r]) onSave({ ...data.revision, minutes: { ...minutes, [r]: value } });
              }} />
          </label>
        ))}
      </div>
    </details>
  );
}

function ItemRow({ item, ratings, onRate, onRevised, nextOn, revisedToday }) {
  const [open, setOpen] = useState(false);
  const r = ratings[item.id]?.r || "";
  return (
    <li style={{ borderTop: `1px solid ${COLORS.hair}`, padding: "9px 0 9px 10px", borderLeft: `3px solid ${r ? RAG[r] : "transparent"}` }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} style={{ ...bare, flex: 1, minWidth: 0 }}>
          <span style={{ fontSize: 13.5 }}>{item.code && <strong style={{ color: COLORS.textMuted, marginRight: 6 }}>{item.code}</strong>}{item.name}</span>
          <span style={{ display: "block", fontSize: 12, color: COLORS.textMuted, marginTop: 1 }}>
            {!r ? "Not taught yet" : nextOn ? `Next session ${niceDate(nextOn)}` : "No session before its exam"}
          </span>
        </button>
        <RagButtons item={item} ratings={ratings} onRate={onRate} />
      </div>
      {open && (
        <div style={{ paddingTop: 10 }}>
          {item.formula && <p style={{ ...muted, color: COLORS.textLight, marginBottom: 8 }}>{item.formula}</p>}
          {r && (
            <button type="button" style={{ ...plainButton, marginBottom: 10 }} onClick={() => onRevised(item.id)}>
              {revisedToday ? "Revised today (undo)" : "I revised this today"}
            </button>
          )}
          <PastPapers itemId={item.id} />
        </div>
      )}
    </li>
  );
}

const FILTERS = [["all", "All"], ["r", "Red"], ["a", "Amber"], ["g", "Green"], ["", "Not taught yet"]];

function TopicList({ courses, ratings, plan, filter, setFilter, course, setCourse, onRate, onRevised, revisedToday }) {
  const [open, setOpen] = useState(() => new Set());
  const nextOn = useMemo(() => {
    const first = {};
    for (const [key, parts] of Object.entries(plan.blocks)) {
      const iso = key.slice(0, 10);
      for (const p of parts) if (!first[p.id] || iso < first[p.id]) first[p.id] = iso;
    }
    return first;
  }, [plan]);

  // The filter uses ratings as they were when it was chosen, so a row doesn't
  // vanish the moment it's rated.
  const view = `${filter}|${course}`;
  const [snapshot, setSnapshot] = useState({ view, ratings });
  if (snapshot.view !== view) setSnapshot({ view, ratings });
  const matches = (item) => filter === "all" || (snapshot.ratings[item.id]?.r || "") === filter;

  const toggle = (id) => setOpen((o) => {
    const next = new Set(o);
    if (!next.delete(id)) next.add(id);
    return next;
  });
  const pill = (active) => ({ ...plainButton, background: active ? COLORS.textLight : "transparent", color: active ? COLORS.ink : COLORS.textLight });
  const groups = COURSES.find((c) => c.id === course).groups
    .map((g) => ({ ...g, topics: g.topics.map((t) => ({ ...t, shown: t.items.filter(matches) })).filter((t) => t.shown.length) }))
    .filter((g) => g.topics.length);

  return (
    <section style={card} id="revision-topics">
      <h2 className="ss-display" style={heading}>Your topics</h2>
      <p style={{ ...muted, margin: "4px 0 12px" }}>Once you've been taught something, rate it and it joins the plan. Tap a rating again to clear it.</p>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        {courses.map((c) => <button key={c} type="button" aria-pressed={c === course} style={pill(c === course)} onClick={() => setCourse(c)}>{courseName(c)}</button>)}
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {FILTERS.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={filter === key} style={{ ...pill(filter === key), padding: "6px 11px", fontSize: 12 }} onClick={() => setFilter(key)}>{label}</button>
        ))}
      </div>
      {!groups.length && <p style={muted}>No {courseName(course)} subtopics here.</p>}
      {groups.map((g) => (
        <div key={g.name} style={{ marginBottom: 18 }}>
          <h3 style={{ ...muted, fontWeight: 600, marginBottom: 6 }}>{g.name}</h3>
          {g.topics.map((t) => {
            const isOpen = open.has(t.id);
            const count = (r) => t.items.filter((i) => (ratings[i.id]?.r || "") === r).length;
            const Chevron = isOpen ? ChevronDown : ChevronRight;
            return (
              <div key={t.id} style={{ borderTop: `1px solid ${COLORS.hair}` }}>
                <button type="button" aria-expanded={isOpen} onClick={() => toggle(t.id)}
                  style={{ ...bare, width: "100%", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", padding: "12px 0" }}>
                  <Chevron size={16} />
                  <span style={{ flex: "1 1 180px", fontWeight: 600, fontSize: 14 }}>{/^[A-Z0-9.]+$/.test(t.code) ? `${t.code} ` : ""}{t.name}</span>
                  <span style={{ display: "flex", gap: 8, fontSize: 12 }}>
                    {RATINGS.map((r) => count(r) > 0 && <span key={r} style={{ color: RAG[r] }}>{count(r)} {RATING_NAME[r].toLowerCase()}</span>)}
                    {count("") > 0 && <span style={{ color: COLORS.textMuted }}>{count("")} not taught</span>}
                  </span>
                </button>
                {isOpen && (
                  <div style={{ paddingBottom: 12 }}>
                    <HowToRevise topic={t} />
                    <ul style={list}>
                      {t.shown.map((i) => (
                        <ItemRow key={i.id} item={i} ratings={ratings} onRate={onRate} onRevised={onRevised} nextOn={nextOn[i.id]} revisedToday={revisedToday(i.id)} />
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </section>
  );
}

export function StudyPage({ data, ratings, plan, todayISO, onRate, onSaveData, onImport, onRevised }) {
  const courses = data.revision?.courses || [];
  const [course, setCourse] = useState(null);
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");
  const current = courses.includes(course) ? course : courses[0];

  const toggleCourse = (id) => {
    const adding = !courses.includes(id);
    const next = COURSES.map((c) => c.id).filter((c) => (c === id ? adding : courses.includes(c)));
    let subjects = data.profile.studySubjects || [];
    if (adding && !subjects.some((s) => coursesForSubject(s, next).includes(id))) {
      subjects = [...subjects, { id: `subj-${id}-${Date.now()}`, label: courseName(id), hoursPerWeek: 4, course: id }];
    }
    onSaveData({ ...data, profile: { ...data.profile, studySubjects: subjects }, revision: { ...data.revision, courses: next } });
  };

  const applyHours = (short) => {
    const wanted = Object.fromEntries(short.map((s) => [s.id, Math.max(s.hoursNow, s.hoursNeeded)]));
    const studySubjects = data.profile.studySubjects.map((s) => (wanted[s.id] ? { ...s, hoursPerWeek: wanted[s.id] } : s));
    onSaveData({ ...data, profile: { ...data.profile, studySubjects } });
  };

  const importFile = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const { ratings: found = {} } = JSON.parse(await file.text());
      const known = Object.fromEntries(Object.entries(found).filter(([id]) => ITEMS.has(id)));
      const count = Object.keys(known).length;
      if (!count) throw new Error("there are no topic ratings in it");
      const next = COURSES.map((c) => c.id).filter((c) => courses.includes(c) || Object.keys(known).some((id) => ITEMS.get(id).course === c));
      if (await onImport(known, next)) setMessage(`${count} ratings imported.`);
    } catch (err) {
      setMessage(`Couldn't import that file: ${err instanceof SyntaxError ? "it isn't a ratings file" : err.message}`);
    }
  };

  const showUntaught = () => {
    setFilter("");
    document.getElementById("revision-topics")?.scrollIntoView({ block: "start" });
  };

  return (
    <div style={{ display: "grid", gap: 14, gridTemplateColumns: "minmax(0, 1fr)" }}>
      <section style={card}>
        <h2 className="ss-display" style={heading}>Independent Study plan</h2>
        <p style={{ ...muted, margin: "4px 0 12px" }}>
          Choose your subjects and rate your topics. Your study sessions then cover every red, then every amber, then every green.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          {COURSES.map((c) => {
            const on = courses.includes(c.id);
            return (
              <button key={c.id} type="button" aria-pressed={on} onClick={() => toggleCourse(c.id)}
                style={{ ...plainButton, background: on ? COLORS.panelSoft : "transparent", borderColor: on ? COLORS["Independent Study"] : COLORS.hair }}>
                {on && <Check size={13} style={{ verticalAlign: -2, marginRight: 6 }} />}AQA {c.name}
              </button>
            );
          })}
          <label style={{ ...plainButton, position: "relative", display: "inline-flex", gap: 6, alignItems: "center" }}>
            <Upload size={13} />Import ratings
            <input type="file" accept=".json,application/json" onChange={importFile} style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%" }} />
          </label>
        </div>
        {message && <p role="status" style={{ ...muted, color: COLORS.textLight, marginTop: 10 }}>{message}</p>}
      </section>

      {plan && (
        <>
          <PlanSummary plan={plan} todayISO={todayISO} onUseHours={applyHours} onShowUntaught={showUntaught} />
          <TopicList courses={courses} ratings={ratings} plan={plan} filter={filter} setFilter={setFilter} course={current} setCourse={setCourse}
            onRate={onRate} onRevised={onRevised} revisedToday={(id) => !!data.completions?.[`${todayISO}__topic-${id}`]} />
          <PlanSettings data={data} plan={plan} onSave={(revision) => onSaveData({ ...data, revision })} />
        </>
      )}
    </div>
  );
}
