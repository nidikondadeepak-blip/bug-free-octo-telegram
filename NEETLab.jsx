import { useState, useEffect, useRef, useMemo } from "react";
import {
  Atom,
  FlaskConical,
  Dna,
  ImagePlus,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  X,
  Check,
  ArrowRight,
  Trophy,
} from "lucide-react";

/* ---------------------------------------------------------------- */
/* Subject identity — every accent, tag and quiz question keys off  */
/* one of these three, so "colourful" always means "on-subject".    */
/* ---------------------------------------------------------------- */
const SUBJECTS = {
  physics: {
    label: "Physics",
    color: "#4FA8FF",
    soft: "#EAF4FF",
    icon: Atom,
    tag: "physics-laboratory",
  },
  chemistry: {
    label: "Chemistry",
    color: "#FF5D5D",
    soft: "#FFEDEC",
    icon: FlaskConical,
    tag: "chemistry",
  },
  biology: {
    label: "Biology",
    color: "#22C878",
    soft: "#E8FBF1",
    icon: Dna,
    tag: "butterfly",
  },
};

const ANIMAL_TAGS = ["frog", "peacock", "chameleon", "butterfly", "coral-reef", "owl", "parrot"];
const CHEM_TAGS = ["chemistry", "laboratory", "crystal", "molecule", "beaker", "periodic-table"];

const QUIZ_BANK = {
  physics: [
    { q: "A body moving in a circle at constant speed has acceleration directed:", options: ["Away from the centre", "Along the tangent", "Towards the centre", "It has no acceleration"], correct: 2 },
    { q: "The SI unit of electric resistance is the:", options: ["Farad", "Ohm", "Henry", "Weber"], correct: 1 },
    { q: "Work done is zero when force and displacement are:", options: ["Parallel", "Anti-parallel", "Perpendicular", "At 45°"], correct: 2 },
    { q: "Which mirror is used as a rear-view mirror in vehicles?", options: ["Concave", "Convex", "Plane", "Cylindrical"], correct: 1 },
    { q: "Escape velocity from Earth's surface is about:", options: ["7.9 km/s", "9.8 km/s", "11.2 km/s", "3 x 10^5 km/s"], correct: 2 },
  ],
  chemistry: [
    { q: "Which gas is liberated when zinc reacts with dilute HCl?", options: ["Oxygen", "Hydrogen", "Chlorine", "Carbon dioxide"], correct: 1 },
    { q: "The number of electrons in the outermost shell of a noble gas (except He) is:", options: ["2", "4", "6", "8"], correct: 3 },
    { q: "pH of a neutral solution at 25°C is:", options: ["0", "7", "14", "1"], correct: 1 },
    { q: "Which of these is an example of an aldol reaction product?", options: ["Ester", "Ether", "Beta-hydroxy carbonyl", "Amide"], correct: 2 },
    { q: "Isotopes of an element differ in the number of:", options: ["Protons", "Electrons", "Neutrons", "Valence electrons"], correct: 2 },
  ],
  biology: [
    { q: "The powerhouse of the cell is the:", options: ["Nucleus", "Ribosome", "Mitochondrion", "Golgi body"], correct: 2 },
    { q: "Human beings excrete nitrogenous waste mainly as:", options: ["Ammonia", "Urea", "Uric acid", "Creatinine"], correct: 1 },
    { q: "Xylem is mainly responsible for the transport of:", options: ["Food", "Water and minerals", "Hormones", "Oxygen"], correct: 1 },
    { q: "The blood group known as the universal donor is:", options: ["A", "B", "AB", "O negative"], correct: 3 },
    { q: "DNA replication is described as:", options: ["Conservative", "Semi-conservative", "Dispersive", "Random"], correct: 1 },
  ],
};

function imgUrl(tag, seed) {
  return `https://loremflickr.com/640/440/${tag}?random=${seed}`;
}

/* ---------------------------------------------------------------- */

export default function NEETLab() {
  const [activeSubject, setActiveSubject] = useState("biology");
  const subject = SUBJECTS[activeSubject];

  return (
    <div className="min-h-screen bg-[#0F0F14] text-white font-[Inter]">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      <Nav subject={subject} />
      <Hero activeSubject={activeSubject} setActiveSubject={setActiveSubject} />
      <PhotoNotes />
      <QuizSection />
      <TimerSection />
      <Footer />
    </div>
  );
}

/* ---------------------------------- NAV ---------------------------------- */
function Nav({ subject }) {
  return (
    <div className="sticky top-0 z-30 backdrop-blur-md bg-[#0F0F14]/80 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-display font-700 text-lg">
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-500"
            style={{ background: subject.color }}
          >
            <Sparkles size={16} className="text-black" />
          </span>
          NEET<span style={{ color: subject.color }}>Lab</span>
        </div>
        <div className="hidden sm:flex items-center gap-6 text-sm text-white/60 font-medium">
          <a href="#notes" className="hover:text-white transition-colors">Notes</a>
          <a href="#quiz" className="hover:text-white transition-colors">MCQs</a>
          <a href="#timer" className="hover:text-white transition-colors">Timer</a>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- HERO ---------------------------------- */
function Hero({ activeSubject, setActiveSubject }) {
  const subject = SUBJECTS[activeSubject];
  return (
    <div className="relative overflow-hidden">
      <div
        key={activeSubject}
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 animate-[fadeIn_0.7s_ease]"
        style={{ backgroundImage: `url(${imgUrl(subject.tag, activeSubject)})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F14]/70 via-[#0F0F14]/85 to-[#0F0F14]" />
      <style>{`@keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }`}</style>

      <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-24">
        <div className="flex gap-2 mb-8">
          {Object.entries(SUBJECTS).map(([key, s]) => {
            const Icon = s.icon;
            const active = key === activeSubject;
            return (
              <button
                key={key}
                onClick={() => setActiveSubject(key)}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all"
                style={{
                  borderColor: active ? s.color : "rgba(255,255,255,0.15)",
                  background: active ? s.color : "transparent",
                  color: active ? "#0F0F14" : "rgba(255,255,255,0.7)",
                }}
              >
                <Icon size={15} /> {s.label}
              </button>
            );
          })}
        </div>

        <h1 className="font-display text-5xl sm:text-6xl font-700 leading-[1.05] max-w-2xl">
          Study smarter.
          <br />
          Score like a topper.
          <br />
          <span style={{ color: subject.color }}>{subject.label} today.</span>
        </h1>
        <p className="mt-6 max-w-lg text-white/70 text-base leading-relaxed">
          Turn your photos into vivid revision notes, drill topic-wise MCQs, and hold
          your focus with a timer built for long NEET study sessions.
        </p>
        <div className="mt-8 flex gap-3">
          <a
            href="#notes"
            className="px-6 py-3 rounded-full font-semibold text-sm text-[#0F0F14] transition-transform hover:scale-105"
            style={{ background: subject.color }}
          >
            Start a note
          </a>
          <a
            href="#quiz"
            className="px-6 py-3 rounded-full font-semibold text-sm border border-white/20 hover:bg-white/10 transition-colors"
          >
            Try 5 MCQs
          </a>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ PHOTO NOTES ------------------------------ */
function PhotoNotes() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "Krebs cycle — quick recall",
      subject: "biology",
      body: "8 steps, starts with citrate, produces 3 NADH + 1 FADH2 + 1 ATP per turn.",
      bgType: "animal",
      bgTag: "butterfly",
      seed: 101,
    },
    {
      id: 2,
      title: "Electrophilic substitution",
      subject: "chemistry",
      body: "Benzene ring, arenium ion intermediate, ortho/para vs meta directors.",
      bgType: "chem",
      bgTag: "crystal",
      seed: 202,
    },
  ]);
  const [showModal, setShowModal] = useState(false);

  function addNote(note) {
    setNotes((prev) => [{ ...note, id: Date.now(), seed: Math.floor(Math.random() * 9999) }, ...prev]);
    setShowModal(false);
  }

  return (
    <section id="notes" className="max-w-6xl mx-auto px-6 py-20">
      <SectionHeader
        eyebrow="Photo notes"
        title="Notes that look as good as they read"
        desc="Snap your own photo, or pick a vivid animal or chemistry backdrop — every note gets its own colour."
      />

      <button
        onClick={() => setShowModal(true)}
        className="mb-8 flex items-center gap-2 px-5 py-3 rounded-2xl border-2 border-dashed border-white/20 text-white/70 hover:border-white/40 hover:text-white transition-colors"
      >
        <ImagePlus size={18} /> New photo note
      </button>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {notes.map((n) => (
          <NoteCard key={n.id} note={n} />
        ))}
      </div>

      {showModal && <NoteModal onClose={() => setShowModal(false)} onSave={addNote} />}
    </section>
  );
}

function NoteCard({ note }) {
  const s = SUBJECTS[note.subject];
  const Icon = s.icon;
  const bg =
    note.bgType === "upload"
      ? note.bgTag
      : note.bgType === "color"
      ? null
      : imgUrl(note.bgTag, note.seed);

  return (
    <div className="relative rounded-2xl overflow-hidden h-64 group">
      {bg ? (
        <img src={bg} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${s.color}, #0F0F14)` }} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
      <div
        className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-[#0F0F14]"
        style={{ background: s.color }}
      >
        <Icon size={12} /> {s.label}
      </div>
      <div className="absolute bottom-0 p-4">
        <h3 className="font-display font-600 text-lg leading-tight">{note.title}</h3>
        <p className="text-sm text-white/75 mt-1 line-clamp-2">{note.body}</p>
      </div>
    </div>
  );
}

function NoteModal({ onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [subject, setSubject] = useState("biology");
  const [bgType, setBgType] = useState("animal");
  const [bgTag, setBgTag] = useState(ANIMAL_TAGS[0]);
  const [uploadUrl, setUploadUrl] = useState(null);
  const fileRef = useRef(null);

  function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadUrl(reader.result);
      setBgType("upload");
    };
    reader.readAsDataURL(file);
  }

  function save() {
    if (!title.trim()) return;
    onSave({
      title,
      body: body || "No details added yet.",
      subject,
      bgType,
      bgTag: bgType === "upload" ? uploadUrl : bgTag,
    });
  }

  const tagOptions = bgType === "chem" ? CHEM_TAGS : ANIMAL_TAGS;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="bg-[#17171F] border border-white/10 rounded-3xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display font-600 text-xl">New photo note</h3>
          <button onClick={onClose} className="text-white/50 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <label className="text-xs font-semibold text-white/50 uppercase tracking-wide">Subject</label>
        <div className="flex gap-2 mt-2 mb-4">
          {Object.entries(SUBJECTS).map(([key, s]) => (
            <button
              key={key}
              onClick={() => setSubject(key)}
              className="px-3 py-1.5 rounded-full text-xs font-medium border"
              style={{
                borderColor: subject === key ? s.color : "rgba(255,255,255,0.15)",
                background: subject === key ? s.color : "transparent",
                color: subject === key ? "#0F0F14" : "rgba(255,255,255,0.7)",
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title — e.g. Ohm's law recap"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm mb-3 outline-none focus:border-white/30"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Key points to remember..."
          rows={3}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm mb-4 outline-none focus:border-white/30 resize-none"
        />

        <label className="text-xs font-semibold text-white/50 uppercase tracking-wide">Background</label>
        <div className="flex gap-2 mt-2 mb-3 flex-wrap">
          {[
            { key: "animal", label: "Animal photo" },
            { key: "chem", label: "Chemistry photo" },
            { key: "upload", label: "Upload my photo" },
            { key: "color", label: "Solid colour" },
          ].map((opt) => (
            <button
              key={opt.key}
              onClick={() => {
                setBgType(opt.key);
                if (opt.key === "chem") setBgTag(CHEM_TAGS[0]);
                if (opt.key === "animal") setBgTag(ANIMAL_TAGS[0]);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                bgType === opt.key ? "bg-white text-[#0F0F14] border-white" : "border-white/15 text-white/70"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {(bgType === "animal" || bgType === "chem") && (
          <div className="grid grid-cols-4 gap-2 mb-4">
            {tagOptions.map((tag) => (
              <button
                key={tag}
                onClick={() => setBgTag(tag)}
                className={`h-14 rounded-lg overflow-hidden border-2 ${
                  bgTag === tag ? "border-white" : "border-transparent"
                }`}
              >
                <img src={imgUrl(tag, tag)} alt={tag} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {bgType === "upload" && (
          <div className="mb-4">
            <button
              onClick={() => fileRef.current?.click()}
              className="w-full h-28 rounded-xl border-2 border-dashed border-white/20 flex items-center justify-center text-white/50 text-sm overflow-hidden"
            >
              {uploadUrl ? (
                <img src={uploadUrl} alt="upload preview" className="w-full h-full object-cover" />
              ) : (
                "Tap to choose a photo"
              )}
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          </div>
        )}

        <button
          onClick={save}
          className="w-full py-3 rounded-xl font-semibold text-sm text-[#0F0F14] transition-transform hover:scale-[1.02]"
          style={{ background: SUBJECTS[subject].color }}
        >
          Save note
        </button>
      </div>
    </div>
  );
}

/* --------------------------------- QUIZ --------------------------------- */
function QuizSection() {
  const [subject, setSubject] = useState("physics");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const questions = QUIZ_BANK[subject];
  const s = SUBJECTS[subject];
  const q = questions[index];

  function pick(i) {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correct) setScore((v) => v + 1);
  }

  function next() {
    if (index + 1 < questions.length) {
      setIndex((v) => v + 1);
      setSelected(null);
    } else {
      setDone(true);
    }
  }

  function restart(newSubject) {
    setSubject(newSubject);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  }

  return (
    <section id="quiz" className="max-w-6xl mx-auto px-6 py-20">
      <SectionHeader
        eyebrow="Topic MCQs"
        title="Five questions, straight to the point"
        desc="Pick a subject and test yourself — feedback lands the second you answer."
      />

      <div className="flex gap-2 mb-8">
        {Object.entries(SUBJECTS).map(([key, sub]) => {
          const Icon = sub.icon;
          return (
            <button
              key={key}
              onClick={() => restart(key)}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border"
              style={{
                borderColor: subject === key ? sub.color : "rgba(255,255,255,0.15)",
                background: subject === key ? sub.color : "transparent",
                color: subject === key ? "#0F0F14" : "rgba(255,255,255,0.7)",
              }}
            >
              <Icon size={15} /> {sub.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl border border-white/10 p-6 sm:p-8 bg-white/[0.03]">
        {!done ? (
          <>
            <div className="flex items-center justify-between mb-6 text-xs font-mono text-white/40">
              <span>QUESTION {index + 1} / {questions.length}</span>
              <span>SCORE {score}</span>
            </div>
            <h3 className="font-display text-xl font-600 mb-6">{q.q}</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {q.options.map((opt, i) => {
                const isCorrect = selected !== null && i === q.correct;
                const isWrong = selected === i && i !== q.correct;
                return (
                  <button
                    key={i}
                    onClick={() => pick(i)}
                    className="text-left px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between transition-colors"
                    style={{
                      borderColor: isCorrect ? s.color : isWrong ? "#FF5D5D" : "rgba(255,255,255,0.12)",
                      background: isCorrect ? `${s.color}22` : isWrong ? "#FF5D5D22" : "transparent",
                    }}
                  >
                    {opt}
                    {isCorrect && <Check size={16} color={s.color} />}
                    {isWrong && <X size={16} color="#FF5D5D" />}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <button
                onClick={next}
                className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-[#0F0F14]"
                style={{ background: s.color }}
              >
                {index + 1 < questions.length ? "Next question" : "See score"} <ArrowRight size={15} />
              </button>
            )}
          </>
        ) : (
          <div className="text-center py-8">
            <Trophy size={36} color={s.color} className="mx-auto mb-4" />
            <h3 className="font-display text-2xl font-700 mb-2">
              {score} / {questions.length} correct
            </h3>
            <p className="text-white/60 text-sm mb-6">
              {score === questions.length ? "Clean sweep — nice work." : "Review the topic and try again."}
            </p>
            <button
              onClick={() => restart(subject)}
              className="px-5 py-2.5 rounded-full font-semibold text-sm text-[#0F0F14]"
              style={{ background: s.color }}
            >
              Retake {s.label}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* -------------------------------- TIMER -------------------------------- */
function TimerSection() {
  const [mode, setMode] = useState("focus"); // focus | break
  const [subjectKey, setSubjectKey] = useState("physics");
  const durations = { focus: 25 * 60, break: 5 * 60 };
  const [secondsLeft, setSecondsLeft] = useState(durations.focus);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);
  const s = SUBJECTS[subjectKey];

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((v) => {
          if (v <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            return 0;
          }
          return v - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  function switchMode(m) {
    setMode(m);
    setRunning(false);
    setSecondsLeft(durations[m]);
  }

  function reset() {
    setRunning(false);
    setSecondsLeft(durations[mode]);
  }

  const total = durations[mode];
  const progress = 1 - secondsLeft / total;
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);
  const angle = progress * 360 - 90;
  const dotX = 110 + radius * Math.cos((angle * Math.PI) / 180);
  const dotY = 110 + radius * Math.sin((angle * Math.PI) / 180);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <section id="timer" className="max-w-6xl mx-auto px-6 py-20">
      <SectionHeader
        eyebrow="Study timer"
        title="Stay in orbit, one focus block at a time"
        desc="25 minutes of focus, 5 minutes to reset. Pick the subject you're studying and let the ring track it."
      />

      <div className="flex flex-col items-center">
        <div className="flex gap-2 mb-8">
          {Object.entries(SUBJECTS).map(([key, sub]) => {
            const Icon = sub.icon;
            return (
              <button
                key={key}
                onClick={() => setSubjectKey(key)}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border"
                style={{
                  borderColor: subjectKey === key ? sub.color : "rgba(255,255,255,0.15)",
                  background: subjectKey === key ? sub.color : "transparent",
                  color: subjectKey === key ? "#0F0F14" : "rgba(255,255,255,0.7)",
                }}
              >
                <Icon size={15} /> {sub.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-[220px] h-[220px]">
          <svg width="220" height="220" className="-rotate-90">
            <circle cx="110" cy="110" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
            <circle
              cx="110"
              cy="110"
              r={radius}
              fill="none"
              stroke={s.color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div
            className="absolute w-3.5 h-3.5 rounded-full shadow-lg"
            style={{ left: dotX - 7, top: dotY - 7, background: s.color, boxShadow: `0 0 12px ${s.color}` }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-4xl font-700 tabular-nums">{mm}:{ss}</span>
            <span className="text-xs text-white/40 uppercase tracking-widest mt-1">{mode}</span>
          </div>
        </div>

        <div className="flex gap-2 mt-8">
          <button
            onClick={() => switchMode("focus")}
            className={`px-4 py-2 rounded-full text-xs font-semibold ${mode === "focus" ? "bg-white text-[#0F0F14]" : "border border-white/15 text-white/60"}`}
          >
            Focus 25
          </button>
          <button
            onClick={() => switchMode("break")}
            className={`px-4 py-2 rounded-full text-xs font-semibold ${mode === "break" ? "bg-white text-[#0F0F14]" : "border border-white/15 text-white/60"}`}
          >
            Break 5
          </button>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() => setRunning((r) => !r)}
            className="w-12 h-12 rounded-full flex items-center justify-center text-[#0F0F14]"
            style={{ background: s.color }}
          >
            {running ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          </button>
          <button
            onClick={reset}
            className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- SHARED -------------------------------- */
function SectionHeader({ eyebrow, title, desc }) {
  return (
    <div className="mb-10 max-w-xl">
      <span className="text-xs font-mono uppercase tracking-widest text-white/40">{eyebrow}</span>
      <h2 className="font-display text-3xl sm:text-4xl font-700 mt-2 mb-3">{title}</h2>
      <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="max-w-6xl mx-auto px-6 text-center text-xs text-white/30 font-mono">
        NEETLab — built for the 2026 NEET aspirant.
      </div>
    </footer>
  );
}
