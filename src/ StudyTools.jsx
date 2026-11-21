import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Plus, X, Check, Shuffle } from "lucide-react";
import "./tools.css";

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

const WHEEL_COLORS = ["#ebc9dd", "#d7e3c5", "#eee2a5", "#d1e0ef", "#dfd2ec"];

const DEFAULT_SUBJECTS = [
  "DBMS",
  "Maths",
  "Physics",
  "Chemistry",
  "OOPS",
  "Data Structures",
];

const IDLE_LINES = [
  "Hi! Ready when you are.",
  "Small steps still count.",
  "Pick one thing. Just one.",
  "Water first, then notes?",
  "You've got this!",
];
const FOCUS_LINES = [
  "Deep breaths. You're doing great.",
  "Phone away, eyes on the page.",
  "Almost there. Keep going!",
  "One topic at a time.",
];
const BREAK_LINES = [
  "Stretch! Sip some water.",
  "Look away from the screen for a bit.",
  "Breathe in. Breathe out.",
];
const DONE_LINES = [
  "Everything's ticked off! Proud of you.",
  "All done. Treat yourself!",
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const pad = (n) => String(n).padStart(2, "0");

/* ---------- localStorage helpers (can throw in private mode) ---------- */
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

/* =========================================================
   Pomodoro Focus Room
========================================================= */
function Pomodoro({ timer }) {
  const { mode, seconds, running, sessions, toggle, reset, switchMode } = timer;
  const total = mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;
  const R = 54;
  const C = 2 * Math.PI * R;
  const progress = 1 - seconds / total;

  return (
    <div className="studio-card studio-lavender">
      <div className="studio-head">
        <span className="studio-emoji">🍅</span>
        <h3>Pomodoro Focus Room</h3>
      </div>
      <p className="studio-sub">
        25 minutes of focus. 5 minutes of breathing room.
      </p>

      <div className="pomo-modes">
        <button
          type="button"
          className={mode === "focus" ? "active" : ""}
          onClick={() => switchMode("focus")}
        >
          Focus
        </button>
        <button
          type="button"
          className={mode === "break" ? "active" : ""}
          onClick={() => switchMode("break")}
        >
          Break
        </button>
      </div>

      <div className="pomo-ring">
        <svg viewBox="0 0 130 130" aria-hidden="true">
          <circle cx="65" cy="65" r={R} className="ring-bg" />
          <circle
            cx="65"
            cy="65"
            r={R}
            className="ring-fg"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
            transform="rotate(-90 65 65)"
          />
        </svg>
        <div className="pomo-time" role="timer" aria-live="off">
          {pad(Math.floor(seconds / 60))}:{pad(seconds % 60)}
        </div>
      </div>

      <div className="pomo-controls">
        <button type="button" className="studio-btn dark" onClick={toggle}>
          {running ? <Pause size={15} /> : <Play size={15} />}
          {running ? "Pause" : "Start"}
        </button>
        <button type="button" className="studio-btn ghost" onClick={reset}>
          <RotateCcw size={15} /> Reset
        </button>
      </div>

      <div className="pomo-sessions">
        Sessions today: <strong>{sessions}</strong>
      </div>
    </div>
  );
}

/* =========================================================
   Study buddy mascot (reacts to the timer + planner)
========================================================= */
function Buddy({ mood }) {
  const [line, setLine] = useState(() => pick(IDLE_LINES));
  const [bump, setBump] = useState(0);

  const pool =
    mood === "focus"
      ? FOCUS_LINES
      : mood === "break"
      ? BREAK_LINES
      : mood === "done"
      ? DONE_LINES
      : IDLE_LINES;

  // new message whenever the mood changes
  useEffect(() => {
    setLine(pick(pool));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mood]);

  const face = {
    idle: "૮ ˶ᵔ ᵕ ᵔ˶ ა",
    focus: "૮ ˶•̀ᴗ•́˶ ა",
    break: "૮ ˶- ᵕ -˶ ა",
    done: "૮ ˶ᵔ ▽ ᵔ˶ ა",
  }[mood];

  const talk = () => {
    setBump((b) => b + 1);
    setLine((prev) => {
      const options = pool.filter((l) => l !== prev);
      return pick(options.length ? options : pool);
    });
  };

  return (
    <div className="studio-card studio-pink">
      <div className="studio-head">
        <span className="studio-emoji">🧸</span>
        <h3>Your study buddy</h3>
      </div>
      <p className="studio-sub">
        A tiny mascot cheering you on through your sessions.
      </p>

      <button type="button" className="buddy" onClick={talk} aria-label="Talk to your study buddy">
        <span key={bump} className="buddy-face">{face}</span>
      </button>
      <div className="buddy-bubble" aria-live="polite">{line}</div>
      <small className="buddy-hint">tap me for a new message</small>
    </div>
  );
}

/* =========================================================
   Daily planner
========================================================= */
function Planner({ tasks, setTasks }) {
  const [text, setText] = useState("");

  const add = (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setTasks((list) => [...list, { id: Date.now(), text: t, done: false }]);
    setText("");
  };

  const toggle = (id) =>
    setTasks((list) =>
      list.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );

  const remove = (id) => setTasks((list) => list.filter((t) => t.id !== id));

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="studio-card studio-blue">
      <div className="studio-head">
        <span className="studio-emoji">📝</span>
        <h3>Daily planner</h3>
      </div>
      <p className="studio-sub">
        Make your to-do list. Check things off. Feel good.
      </p>

      <form className="plan-form" onSubmit={add}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task…"
          maxLength={80}
          aria-label="New task"
        />
        <button type="submit" className="studio-btn dark icon" aria-label="Add task">
          <Plus size={16} />
        </button>
      </form>

      <ul className="plan-list">
        {tasks.length === 0 && (
          <li className="plan-empty">Nothing here yet. Add your first task!</li>
        )}
        {tasks.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <button
              type="button"
              className="plan-check"
              onClick={() => toggle(t.id)}
              aria-label={t.done ? "Mark as not done" : "Mark as done"}
              aria-pressed={t.done}
            >
              {t.done && <Check size={13} />}
            </button>
            <span>{t.text}</span>
            <button
              type="button"
              className="plan-remove"
              onClick={() => remove(t.id)}
              aria-label="Delete task"
            >
              <X size={14} />
            </button>
          </li>
        ))}
      </ul>

      {tasks.length > 0 && (
        <div className="plan-progress">
          {doneCount} of {tasks.length} done
          <div className="plan-bar">
            <span style={{ width: `${(doneCount / tasks.length) * 100}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   Subject roulette (SVG wheel)
========================================================= */
function Roulette() {
  const [subjects, setSubjects] = useState(() =>
    load("yukshya_subjects", DEFAULT_SUBJECTS)
  );
  const [text, setText] = useState("");
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState("");
  const timeoutRef = useRef(null);

  useEffect(() => save("yukshya_subjects", subjects), [subjects]);
  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const n = subjects.length;
  const seg = 360 / Math.max(n, 1);
  const SIZE = 220;
  const cx = SIZE / 2;
  const r = SIZE / 2 - 4;

  const point = (deg, radius) => {
    const a = (deg * Math.PI) / 180;
    return [cx + radius * Math.sin(a), cx - radius * Math.cos(a)];
  };

  const slices = useMemo(
    () =>
      subjects.map((name, i) => {
        const a0 = i * seg;
        const a1 = (i + 1) * seg;
        const [x0, y0] = point(a0, r);
        const [x1, y1] = point(a1, r);
        const d = `M ${cx} ${cx} L ${x0} ${y0} A ${r} ${r} 0 ${
          seg > 180 ? 1 : 0
        } 1 ${x1} ${y1} Z`;
        const label = name.length > 13 ? name.slice(0, 12) + "…" : name;
        return {
          d,
          label,
          center: a0 + seg / 2,
          fill: WHEEL_COLORS[i % WHEEL_COLORS.length],
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [subjects]
  );

  const spin = () => {
    if (spinning || n < 2) return;
    const index = Math.floor(Math.random() * n);
    const center = index * seg + seg / 2;
    const current = ((rotation % 360) + 360) % 360;
    const delta = (((-center - current) % 360) + 360) % 360 + 360 * 5;

    setResult("");
    setSpinning(true);
    setRotation((rot) => rot + delta);

    timeoutRef.current = setTimeout(() => {
      setSpinning(false);
      setResult(subjects[index]);
    }, 4200);
  };

  const addSubject = (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t || spinning || subjects.length >= 12) return;
    if (subjects.some((s) => s.toLowerCase() === t.toLowerCase())) return;
    setSubjects((s) => [...s, t]);
    setText("");
    setResult("");
  };

  const removeSubject = (name) => {
    if (spinning || subjects.length <= 2) return;
    setSubjects((s) => s.filter((x) => x !== name));
    setResult("");
  };

  return (
    <div className="studio-card studio-yellow">
      <div className="studio-head">
        <span className="studio-emoji">🎡</span>
        <h3>Subject roulette</h3>
      </div>
      <p className="studio-sub">Can't decide what to study? Let fate choose.</p>

      <div className="wheel-wrap">
        <div className="wheel-pointer" aria-hidden="true" />
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="wheel"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? "transform 4s cubic-bezier(0.12, 0.7, 0.1, 1)"
              : "none",
          }}
          aria-hidden="true"
        >
          {slices.map((s, i) => (
            <g key={i}>
              <path d={s.d} fill={s.fill} stroke="#f7f3eb" strokeWidth="2" />
              <text
                x={cx}
                y={cx - r * 0.6}
                transform={`rotate(${s.center} ${cx} ${cx}) rotate(-90 ${cx} ${cx - r * 0.6})`}
                textAnchor="middle"
                dominantBaseline="middle"
                className="wheel-label"
              >
                {s.label}
              </text>
            </g>
          ))}
          <circle cx={cx} cy={cx} r="13" fill="#292720" />
        </svg>
      </div>

      <button
        type="button"
        className="studio-btn dark wheel-spin"
        onClick={spin}
        disabled={spinning || n < 2}
      >
        <Shuffle size={15} /> {spinning ? "Spinning…" : "Spin the wheel"}
      </button>

      <div className="wheel-result" aria-live="polite">
        {result ? (
          <>
            Today: <strong>{result}</strong> 🎉
          </>
        ) : (
          <span>&nbsp;</span>
        )}
      </div>

      <div className="wheel-chips">
        {subjects.map((s) => (
          <span key={s} className="chip">
            {s}
            {subjects.length > 2 && (
              <button
                type="button"
                onClick={() => removeSubject(s)}
                aria-label={`Remove ${s}`}
              >
                <X size={11} />
              </button>
            )}
          </span>
        ))}
      </div>

      <form className="plan-form" onSubmit={addSubject}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a subject…"
          maxLength={24}
          aria-label="New subject"
        />
        <button type="submit" className="studio-btn dark icon" aria-label="Add subject">
          <Plus size={16} />
        </button>
      </form>
    </div>
  );
}

/* =========================================================
   All four tools, one shared state
========================================================= */
export default function StudyTools() {
  /* timer */
  const [mode, setMode] = useState("focus");
  const [seconds, setSeconds] = useState(FOCUS_SECONDS);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);

  /* planner */
  const [tasks, setTasks] = useState(() => load("yukshya_tasks", []));
  useEffect(() => save("yukshya_tasks", tasks), [tasks]);

  /* tick */
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  /* when the clock hits zero, flip focus <-> break */
  useEffect(() => {
    if (seconds > 0) return;
    if (mode === "focus") {
      setSessions((n) => n + 1);
      setMode("break");
      setSeconds(BREAK_SECONDS);
    } else {
      setMode("focus");
      setSeconds(FOCUS_SECONDS);
    }
  }, [seconds, mode]);

  /* show the countdown in the browser tab while running */
  useEffect(() => {
    const original = document.title;
    if (running) {
      document.title = `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)} · ${
        mode === "focus" ? "Focus" : "Break"
      }`;
    }
    return () => {
      document.title = original;
    };
  }, [running, seconds, mode]);

  const timer = {
    mode,
    seconds,
    running,
    sessions,
    toggle: () => setRunning((r) => !r),
    reset: () => {
      setRunning(false);
      setSeconds(mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS);
    },
    switchMode: (m) => {
      setRunning(false);
      setMode(m);
      setSeconds(m === "focus" ? FOCUS_SECONDS : BREAK_SECONDS);
    },
  };

  const allDone = tasks.length > 0 && tasks.every((t) => t.done);
  const mood = allDone
    ? "done"
    : running
    ? mode === "focus"
      ? "focus"
      : "break"
    : "idle";

  return (
    <div className="studio-grid">
      <Pomodoro timer={timer} />
      <Buddy mood={mood} />
      <Planner tasks={tasks} setTasks={setTasks} />
      <Roulette />
    </div>
  );
}