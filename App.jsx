import { useState, useEffect, useRef } from “react”;

const GYM_WARMUP = [
{ name: “Jumping Jacks”, duration: 45, reps: null, cue: “Full range, land soft”, emoji: “⚡” },
{ name: “Arm Circles”, duration: 30, reps: null, cue: “Big circles, both directions”, emoji: “🌀” },
{ name: “Hip Circles”, duration: 30, reps: null, cue: “Hands on hips, loose”, emoji: “🔄” },
{ name: “Leg Swings”, duration: 30, reps: null, cue: “Hold something, front & back”, emoji: “🦵” },
{ name: “Bodyweight Squat”, duration: 40, reps: null, cue: “Chest up, knees out”, emoji: “🏋️” },
{ name: “Inchworm”, duration: 40, reps: null, cue: “Walk hands out, push up optional”, emoji: “🐛” },
{ name: “Cat-Cow Stretch”, duration: 30, reps: null, cue: “Breathe in on cow, out on cat”, emoji: “🐈” },
{ name: “World’s Greatest Stretch”, duration: 45, reps: null, cue: “Each side, feel the hip flexor”, emoji: “🌍” },
{ name: “Ankle Circles”, duration: 20, reps: null, cue: “Both feet, nice and slow”, emoji: “⭕” },
{ name: “High Knees”, duration: 30, reps: null, cue: “Drive those knees up!”, emoji: “🔥” },
];

const HOME_WARMUP = [
{ name: “Deep Breath & Reach”, duration: 20, reps: null, cue: “Inhale arms up, exhale fold”, emoji: “🌬️” },
{ name: “Neck Rolls”, duration: 25, reps: null, cue: “Gentle, ear to shoulder”, emoji: “🙆” },
{ name: “Shoulder Shrugs”, duration: 20, reps: null, cue: “Up to ears, hold, release”, emoji: “🤷” },
{ name: “Chest Opener”, duration: 25, reps: null, cue: “Clasp hands behind back, open up”, emoji: “💪” },
{ name: “Standing Side Bend”, duration: 30, reps: null, cue: “Each side, feel the stretch”, emoji: “🌿” },
{ name: “Hip Flexor Lunge”, duration: 35, reps: null, cue: “Knee down, sink & breathe”, emoji: “🦿” },
{ name: “Pigeon Stretch”, duration: 40, reps: null, cue: “Each hip, melt into it”, emoji: “🕊️” },
{ name: “Spinal Twist”, duration: 30, reps: null, cue: “Seated or lying, each side”, emoji: “🔃” },
{ name: “Child’s Pose”, duration: 35, reps: null, cue: “Arms long, breathe into your back”, emoji: “🧘” },
{ name: “Downward Dog”, duration: 30, reps: null, cue: “Pedal heels, relax your neck”, emoji: “🐕” },
];

const TOTAL_REST = 10;

export default function WarmupApp() {
const [mode, setMode] = useState(null); // null | ‘gym’ | ‘home’
const [phase, setPhase] = useState(“idle”); // idle | warmup | rest | done
const [stepIdx, setStepIdx] = useState(0);
const [timeLeft, setTimeLeft] = useState(0);
const [isPaused, setIsPaused] = useState(false);
const intervalRef = useRef(null);
const audioCtx = useRef(null);

const exercises = mode === “gym” ? GYM_WARMUP : HOME_WARMUP;
const currentExercise = exercises[stepIdx];
const totalSteps = exercises.length;

function beep(freq = 880, dur = 0.1, vol = 0.3) {
try {
if (!audioCtx.current) audioCtx.current = new (window.AudioContext || window.webkitAudioContext)();
const ctx = audioCtx.current;
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.connect(gain);
gain.connect(ctx.destination);
osc.frequency.value = freq;
gain.gain.setValueAtTime(vol, ctx.currentTime);
gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
osc.start(ctx.currentTime);
osc.stop(ctx.currentTime + dur);
} catch {}
}

function startWorkout(m) {
setMode(m);
setStepIdx(0);
setPhase(“warmup”);
setTimeLeft((m === “gym” ? GYM_WARMUP : HOME_WARMUP)[0].duration);
setIsPaused(false);
}

function reset() {
clearInterval(intervalRef.current);
setMode(null);
setPhase(“idle”);
setStepIdx(0);
setTimeLeft(0);
setIsPaused(false);
}

useEffect(() => {
if (phase === “idle” || phase === “done” || isPaused) {
clearInterval(intervalRef.current);
return;
}
intervalRef.current = setInterval(() => {
setTimeLeft(t => {
if (t <= 1) {
beep(660, 0.15);
if (phase === “warmup”) {
if (stepIdx < totalSteps - 1) {
setPhase(“rest”);
return TOTAL_REST;
} else {
setPhase(“done”);
beep(880, 0.2);
setTimeout(() => beep(1100, 0.2), 250);
return 0;
}
} else if (phase === “rest”) {
const next = stepIdx + 1;
setStepIdx(next);
setPhase(“warmup”);
beep(440, 0.1);
return exercises[next].duration;
}
}
if (t === 4 && phase === “warmup”) beep(330, 0.08, 0.15);
return t - 1;
});
}, 1000);
return () => clearInterval(intervalRef.current);
}, [phase, stepIdx, isPaused]);

const progressPct = phase === “warmup”
? ((currentExercise.duration - timeLeft) / currentExercise.duration) * 100
: phase === “rest”
? ((TOTAL_REST - timeLeft) / TOTAL_REST) * 100
: 0;

const overallPct = ((stepIdx + (phase === “rest” ? 1 : 0)) / totalSteps) * 100;

return (
<div style={{
minHeight: “100vh”,
background: “#0a0a0a”,
fontFamily: “‘Georgia’, serif”,
color: “#f0ebe0”,
display: “flex”,
flexDirection: “column”,
alignItems: “center”,
justifyContent: “center”,
padding: “24px 16px”,
position: “relative”,
overflow: “hidden”,
}}>
{/* Background grain texture */}
<div style={{
position: “fixed”, inset: 0, opacity: 0.03,
backgroundImage: “url("data:image/svg+xml,%3Csvg viewBox=‘0 0 256 256’ xmlns=‘http://www.w3.org/2000/svg’%3E%3Cfilter id=‘n’%3E%3CfeTurbulence type=‘fractalNoise’ baseFrequency=‘0.9’ numOctaves=‘4’/%3E%3C/filter%3E%3Crect width=‘100%25’ height=‘100%25’ filter=‘url(%23n)’/%3E%3C/svg%3E")”,
pointerEvents: “none”, zIndex: 0,
}} />

```
  <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 420 }}>

    {/* Header */}
    <div style={{ textAlign: "center", marginBottom: 36 }}>
      <div style={{ fontSize: 11, letterSpacing: "0.3em", color: "#888", textTransform: "uppercase", marginBottom: 8 }}>
        Daily Warmup
      </div>
      <h1 style={{
        fontSize: 28, fontWeight: "normal", margin: 0, letterSpacing: "0.05em",
        color: "#f0ebe0",
      }}>
        Move Your Body
      </h1>
    </div>

    {/* MODE SELECTION */}
    {phase === "idle" && (
      <div>
        <p style={{ textAlign: "center", color: "#aaa", fontSize: 14, marginBottom: 32, lineHeight: 1.6 }}>
          10 exercises · ~6 minutes<br />
          Pick your setting
        </p>
        <div style={{ display: "flex", gap: 16 }}>
          {[
            { key: "gym", label: "Gym", sub: "Dynamic & activate", icon: "🏋️" },
            { key: "home", label: "Home", sub: "Gentle & mobile", icon: "🏡" },
          ].map(opt => (
            <button
              key={opt.key}
              onClick={() => startWorkout(opt.key)}
              style={{
                flex: 1, padding: "28px 16px", background: "transparent",
                border: "1px solid #333", borderRadius: 4, color: "#f0ebe0",
                cursor: "pointer", textAlign: "center", transition: "all 0.2s",
                fontFamily: "inherit",
              }}
              onMouseEnter={e => { e.target.style.background = "#1a1a1a"; e.target.style.borderColor = "#f0ebe0"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "#333"; }}
            >
              <div style={{ fontSize: 32, marginBottom: 10 }}>{opt.icon}</div>
              <div style={{ fontSize: 16, marginBottom: 4 }}>{opt.label}</div>
              <div style={{ fontSize: 11, color: "#777", letterSpacing: "0.1em" }}>{opt.sub}</div>
            </button>
          ))}
        </div>

        {/* Exercise preview */}
        <div style={{ marginTop: 36 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#555", textTransform: "uppercase", marginBottom: 16, textAlign: "center" }}>
            What's coming
          </div>
          {[...GYM_WARMUP.slice(0, 4)].map((ex, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "10px 0", borderBottom: "1px solid #1a1a1a",
              fontSize: 13, color: "#666",
            }}>
              <span style={{ fontSize: 16 }}>{ex.emoji}</span>
              <span style={{ flex: 1 }}>{ex.name}</span>
              <span style={{ color: "#444" }}>{ex.duration}s</span>
            </div>
          ))}
          <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "#444" }}>
            + 6 more · different for gym & home
          </div>
        </div>
      </div>
    )}

    {/* ACTIVE WARMUP */}
    {(phase === "warmup" || phase === "rest") && (
      <div>
        {/* Overall progress bar */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#555", marginBottom: 6, letterSpacing: "0.1em" }}>
            <span>{mode === "gym" ? "GYM" : "HOME"} WARMUP</span>
            <span>{stepIdx + 1} / {totalSteps}</span>
          </div>
          <div style={{ height: 2, background: "#1e1e1e", borderRadius: 2 }}>
            <div style={{ height: "100%", background: "#f0ebe0", borderRadius: 2, width: `${overallPct}%`, transition: "width 1s linear" }} />
          </div>
        </div>

        {/* REST phase */}
        {phase === "rest" && (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{ fontSize: 13, color: "#777", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>Rest</div>
            <div style={{ fontSize: 72, fontWeight: "100", lineHeight: 1, color: "#f0ebe0", marginBottom: 16 }}>{timeLeft}</div>
            <div style={{ fontSize: 13, color: "#aaa" }}>
              Next: {exercises[stepIdx + 1]?.emoji} {exercises[stepIdx + 1]?.name}
            </div>
            <div style={{ height: 2, background: "#1e1e1e", borderRadius: 2, marginTop: 24 }}>
              <div style={{ height: "100%", background: "#555", borderRadius: 2, width: `${progressPct}%`, transition: "width 1s linear" }} />
            </div>
          </div>
        )}

        {/* EXERCISE phase */}
        {phase === "warmup" && (
          <div>
            {/* Big timer circle */}
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ position: "relative", display: "inline-block" }}>
                <svg width="180" height="180" style={{ transform: "rotate(-90deg)" }}>
                  <circle cx="90" cy="90" r="80" fill="none" stroke="#1a1a1a" strokeWidth="6" />
                  <circle
                    cx="90" cy="90" r="80" fill="none"
                    stroke="#f0ebe0" strokeWidth="6"
                    strokeDasharray={`${2 * Math.PI * 80}`}
                    strokeDashoffset={`${2 * Math.PI * 80 * (1 - progressPct / 100)}`}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dashoffset 1s linear" }}
                  />
                </svg>
                <div style={{
                  position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                }}>
                  <div style={{ fontSize: 48, fontWeight: "100", lineHeight: 1 }}>{timeLeft}</div>
                  <div style={{ fontSize: 10, color: "#555", letterSpacing: "0.1em" }}>seconds</div>
                </div>
              </div>
            </div>

            {/* Exercise info */}
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>{currentExercise.emoji}</div>
              <h2 style={{ fontSize: 22, fontWeight: "normal", margin: "0 0 8px", letterSpacing: "0.05em" }}>
                {currentExercise.name}
              </h2>
              <p style={{ fontSize: 13, color: "#888", margin: 0, fontStyle: "italic" }}>
                {currentExercise.cue}
              </p>
            </div>

            {/* Next up */}
            {stepIdx < totalSteps - 1 && (
              <div style={{
                background: "#111", border: "1px solid #1e1e1e", borderRadius: 4,
                padding: "12px 16px", display: "flex", alignItems: "center", gap: 12,
                marginBottom: 24,
              }}>
                <span style={{ fontSize: 11, color: "#444", letterSpacing: "0.15em", textTransform: "uppercase" }}>Next</span>
                <span style={{ fontSize: 14, color: "#666" }}>{exercises[stepIdx + 1].emoji} {exercises[stepIdx + 1].name}</span>
              </div>
            )}
          </div>
        )}

        {/* Controls */}
        <div style={{ display: "flex", gap: 12 }}>
          <button
            onClick={() => setIsPaused(p => !p)}
            style={{
              flex: 1, padding: "14px", background: isPaused ? "#f0ebe0" : "transparent",
              border: "1px solid #333", borderRadius: 4, color: isPaused ? "#0a0a0a" : "#f0ebe0",
              cursor: "pointer", fontSize: 14, fontFamily: "inherit", letterSpacing: "0.1em",
              transition: "all 0.2s",
            }}
          >
            {isPaused ? "Resume" : "Pause"}
          </button>
          <button
            onClick={reset}
            style={{
              padding: "14px 20px", background: "transparent",
              border: "1px solid #222", borderRadius: 4, color: "#555",
              cursor: "pointer", fontSize: 13, fontFamily: "inherit",
            }}
          >
            ✕
          </button>
        </div>
      </div>
    )}

    {/* DONE */}
    {phase === "done" && (
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 20 }}>✓</div>
        <h2 style={{ fontSize: 24, fontWeight: "normal", marginBottom: 8, letterSpacing: "0.05em" }}>
          Warmup Complete
        </h2>
        <p style={{ color: "#888", fontSize: 14, marginBottom: 40, lineHeight: 1.7 }}>
          You've woken up your body.<br />
          Time to make it count.
        </p>

        <div style={{ marginBottom: 40, padding: "20px", background: "#111", border: "1px solid #1e1e1e", borderRadius: 4 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#555", marginBottom: 12, textTransform: "uppercase" }}>Summary</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 40 }}>
            <div>
              <div style={{ fontSize: 28, fontWeight: "100" }}>10</div>
              <div style={{ fontSize: 11, color: "#666" }}>exercises</div>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: "100" }}>~6</div>
              <div style={{ fontSize: 11, color: "#666" }}>minutes</div>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: "100" }}>{mode === "gym" ? "🏋️" : "🏡"}</div>
              <div style={{ fontSize: 11, color: "#666" }}>{mode}</div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexDirection: "column" }}>
          <button
            onClick={() => startWorkout(mode)}
            style={{
              padding: "14px", background: "#f0ebe0", border: "none",
              borderRadius: 4, color: "#0a0a0a", cursor: "pointer",
              fontSize: 14, fontFamily: "inherit", letterSpacing: "0.1em",
            }}
          >
            Repeat Warmup
          </button>
          <button
            onClick={reset}
            style={{
              padding: "14px", background: "transparent",
              border: "1px solid #222", borderRadius: 4, color: "#666",
              cursor: "pointer", fontSize: 13, fontFamily: "inherit",
            }}
          >
            Back to Start
          </button>
        </div>
      </div>
    )}
  </div>
</div>
```

);
}
