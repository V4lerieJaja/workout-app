import { useState } from "react";

const palette = {
  bg: "#FDF6F0",
  accent1: "#E8A598", // warm coral
  accent2: "#C47F8C", // mauve rose
  accent3: "#A3C4A8", // sage green
  accent4: "#D4A8C7", // soft lilac
  accent5: "#F2C98A", // warm gold
  text: "#3A2E2E",
  muted: "#8A7070",
};

// ---------- EXERCISE LIBRARY (machine, how-to, benefits) ----------
const EX = {
  hipThrust: {
    machine: "Smith Machine",
    howTo: [
      "Sit on the floor with upper back against a padded bench, bar loaded on Smith Machine racked over hips.",
      "Feet flat, shoulder-width, knees bent ~90°.",
      "Drive through heels, push hips up until body forms a straight line from shoulders to knees.",
      "Squeeze glutes hard at the top for 1 second, then lower with control.",
    ],
    benefits: "The #1 glute-building move — targets glute max directly with heavy load while keeping stress off the lower back.",
  },
  legPress: {
    machine: "Leg Press Machine",
    howTo: [
      "Sit in the machine, back flat against the pad.",
      "Place feet high and wide on the platform.",
      "Lower the platform until knees reach ~90°, keeping knees in line with toes.",
      "Press through heels to extend — don't lock knees at the top.",
    ],
    benefits: "High/wide foot placement shifts the work into glutes and hamstrings instead of quads — great for lower-body shaping.",
  },
  rdl: {
    machine: "Dumbbells",
    howTo: [
      "Hold a dumbbell in each hand in front of thighs.",
      "Soft bend in knees, hinge at the hips and push them back.",
      "Lower weights along your legs until you feel a stretch in the hamstrings.",
      "Squeeze glutes to drive hips forward and stand back up.",
    ],
    benefits: "Builds the glute-hamstring tie-in for a lifted look and strengthens the posterior chain, which helps posture too.",
  },
  kbSwing: {
    machine: "Kettlebell",
    howTo: [
      "Stand with feet shoulder-width apart, kettlebell on the floor in front.",
      "Hinge and grip the bell, hike it back between your legs.",
      "Snap hips forward explosively to swing the bell to chest height.",
      "Let it swing back down and repeat the hinge — power comes from hips, not arms.",
    ],
    benefits: "Explosive hip drive builds glute power AND burns calories fast — a two-for-one for fat loss and shaping.",
  },
  gluteBridgeHold: {
    machine: "Mat (Bodyweight)",
    howTo: [
      "Lie on your back, knees bent, feet flat on floor close to glutes.",
      "Push through heels to lift hips until body is in a straight line.",
      "Hold at the top, squeezing glutes as hard as possible.",
      "Keep ribs down and avoid overarching the lower back.",
    ],
    benefits: "Isometric hold builds glute endurance and mind-muscle connection — great glute 'activator' before heavier lifts.",
  },
  latPulldown: {
    machine: "Lat Pulldown Machine",
    howTo: [
      "Grip the bar wider than shoulder-width, sit with thighs secured under pads.",
      "Lean back slightly, chest up.",
      "Pull the bar down to upper chest, driving elbows down and back.",
      "Control the bar back up to a full stretch.",
    ],
    benefits: "Builds a defined back and shoulder taper, which visually narrows the waist for a more hourglass silhouette.",
  },
  cableRow: {
    machine: "Cable / Functional Trainer",
    howTo: [
      "Sit facing the machine, feet on platform, knees slightly bent.",
      "Grip the handle, arms extended.",
      "Pull handle to your torso, squeezing shoulder blades together.",
      "Extend arms back out with control, keeping back flat throughout.",
    ],
    benefits: "Strengthens upper back and improves posture — a strong back makes the waist and glutes look more prominent.",
  },
  shoulderPress: {
    machine: "Shoulder Press Machine (yellow)",
    howTo: [
      "Sit with back against pad, handles at shoulder height.",
      "Press handles up and slightly together until arms are extended (not locked).",
      "Lower with control back to shoulder height.",
    ],
    benefits: "Toned shoulders create a visual line that makes the waist look smaller — great for feminine upper-body shape.",
  },
  bicepCurl: {
    machine: "Dumbbells",
    howTo: [
      "Stand holding a dumbbell in each hand, arms extended, elbows close to sides.",
      "Curl weights up toward shoulders without swinging.",
      "Squeeze at the top, then lower slowly over 3 seconds.",
    ],
    benefits: "Slow negatives sculpt lean, toned arm definition without adding bulk.",
  },
  tricepPushdown: {
    machine: "Cable / Functional Trainer",
    howTo: [
      "Stand facing the cable machine with a bar or rope attachment overhead.",
      "Keep elbows pinned to your sides.",
      "Push the attachment down until arms are fully extended.",
      "Slowly return to start, keeping elbows still.",
    ],
    benefits: "Targets the back of the arm — key for that 'lean and toned' look with no jiggle.",
  },
  plank: {
    machine: "Mat (Bodyweight)",
    howTo: [
      "Rest on forearms and toes, elbows under shoulders.",
      "Keep body in a straight line from head to heels.",
      "Brace your core like you're about to be tapped in the stomach.",
      "Keep hips level — don't let them sag or pike up.",
    ],
    benefits: "Builds deep core strength that flattens and tightens the stomach without any spine-flexing crunch movement.",
  },
  deadBug: {
    machine: "Mat (Bodyweight)",
    howTo: [
      "Lie on your back, arms reaching up, knees bent at 90° above hips.",
      "Press lower back into the floor.",
      "Slowly extend one arm and the opposite leg toward the floor.",
      "Return to start and switch sides, keeping lower back pressed down the entire time.",
    ],
    benefits: "Trains deep abdominal control, which is one of the most effective ways to flatten a bloated-looking stomach.",
  },
  reverseCrunch: {
    machine: "Mat (Bodyweight)",
    howTo: [
      "Lie on your back, hands by your sides, knees bent to 90°.",
      "Curl your hips up off the floor toward your ribs.",
      "Lower with control — don't let momentum swing your legs.",
    ],
    benefits: "Isolates the lower abs, the area many find hardest to tighten — helps flatten and shrink the lower belly.",
  },
  birdDog: {
    machine: "Mat (Bodyweight)",
    howTo: [
      "Start on hands and knees, back flat.",
      "Extend one arm forward and the opposite leg back simultaneously.",
      "Keep hips square — don't let them rotate.",
      "Return and switch sides.",
    ],
    benefits: "Builds core stability and balance while lightly engaging glutes — great low-impact activation move.",
  },
  fireHydrant: {
    machine: "Mat (Bodyweight)",
    howTo: [
      "Start on hands and knees.",
      "Keeping knee bent at 90°, lift one leg out to the side like a dog at a fire hydrant.",
      "Lift from the hip, not by twisting your back.",
      "Lower slowly and switch sides.",
    ],
    benefits: "Targets the glute medius (side of the glute) — this is what creates 'hip dips' fill and roundness from the side.",
  },
  donkeyKick: {
    machine: "Mat (Bodyweight)",
    howTo: [
      "Start on hands and knees.",
      "Flex your foot and kick one leg straight back and up, leading with the heel.",
      "Squeeze the glute hard at the top.",
      "Lower with control and switch sides.",
    ],
    benefits: "Isolates the glute max at the top of the movement — perfect for that 'lift' at the bottom of the glute.",
  },
  sideLyingLegRaise: {
    machine: "Mat (Bodyweight)",
    howTo: [
      "Lie on your side, legs stacked, bottom arm supporting your head.",
      "Keep top leg straight, toes pointing slightly down.",
      "Lift the top leg up toward the ceiling without rotating your hips back.",
      "Lower slowly and repeat, then switch sides.",
    ],
    benefits: "Sculpts the outer glute/hip for a rounder shape from the front and shrinks the appearance of hip dips.",
  },
  sidePlank: {
    machine: "Mat (Bodyweight)",
    howTo: [
      "Lie on your side, prop up on your forearm, elbow under shoulder.",
      "Stack feet and lift hips so body forms a straight line.",
      "Hold, keeping hips high — don't let them drop.",
    ],
    benefits: "Targets obliques (side waist muscles), which helps carve in the waistline for a more defined silhouette.",
  },
  bulgarianSplitSquat: {
    machine: "Bench + Dumbbells",
    howTo: [
      "Stand a couple feet in front of a bench, place one foot behind you on the bench.",
      "Lower your back knee toward the floor, front knee bending to ~90°.",
      "Keep front knee behind your toes and chest upright.",
      "Push through the front heel to stand back up.",
    ],
    benefits: "One of the best single-leg glute builders — also improves balance and evens out any left/right strength differences.",
  },
  cableKickback: {
    machine: "Cable / Functional Trainer",
    howTo: [
      "Attach an ankle cuff to a low cable pulley, secure around your ankle.",
      "Face the machine, hold on for support, slight forward lean.",
      "Kick the working leg straight back, squeezing the glute at the top.",
      "Return with control — don't let the weight yank your leg back.",
    ],
    benefits: "Constant cable tension isolates the glute through the whole range — great finisher for a 'burn' and shape.",
  },
  gobletSquat: {
    machine: "Kettlebell",
    howTo: [
      "Hold a kettlebell close to your chest with both hands.",
      "Feet slightly wider than shoulder-width, toes turned out a touch.",
      "Sit down and back into a deep squat, elbows brushing inside knees.",
      "Drive through heels to stand back up.",
    ],
    benefits: "Builds glutes and quads while the front-loaded weight keeps your torso upright — beginner-friendly and joint-safe.",
  },
  dbSquat: {
    machine: "Dumbbells",
    howTo: [
      "Hold a dumbbell in each hand at your sides.",
      "Feet shoulder-width apart, chest up.",
      "Sit hips back and down into a squat.",
      "Drive through heels to stand, squeezing glutes at the top.",
    ],
    benefits: "A fast, full-body-friendly move for circuits — burns calories while still building glutes and legs.",
  },
  walkingLunge: {
    machine: "Bodyweight (or DBs)",
    howTo: [
      "Step forward into a long stride.",
      "Lower until back knee nearly touches the floor, front knee over ankle.",
      "Push off the front foot to bring the back leg through into the next lunge.",
      "Keep torso tall throughout.",
    ],
    benefits: "The long stride emphasizes the glutes over the quads, and the continuous walking pattern torches extra calories.",
  },
  treadmillWalk: {
    machine: "Treadmill",
    howTo: [
      "Set an incline of 6–12% for extra glute/calorie burn, or flat for easy recovery.",
      "Walk at a brisk pace where you can still talk but feel your heart rate up.",
      "Keep posture tall, avoid holding the handrails.",
    ],
    benefits: "Low-impact cardio that burns fat without adding stress to joints — incline walking also lightly works glutes.",
  },
  outdoorWalk: {
    machine: "No equipment needed",
    howTo: [
      "Walk outside at a brisk, comfortable pace.",
      "Aim to keep a pace where you're breathing harder but can still hold a conversation.",
    ],
    benefits: "Active recovery — burns calories and boosts mood/circulation without adding fatigue that interferes with lifting days.",
  },
};

// ---------- DAY DATA ----------
const days = [
  {
    day: "MON", label: "Monday", theme: "Glutes & Hamstrings", emoji: "🍑",
    color: palette.accent1, bg: "#FFF0EC",
    week1: {
      warmup: [{ name: "Treadmill Walk (easy)", sets: "5 min", ex: EX.treadmillWalk }],
      sections: [{ title: "Workout", items: [
        { name: "Smith Machine Hip Thrusts ⭐⭐⭐⭐⭐", sets: "4 × 10", ex: EX.hipThrust },
        { name: "Leg Press (feet high & wide) ⭐⭐⭐⭐⭐", sets: "4 × 12", ex: EX.legPress },
        { name: "Romanian Deadlifts (DBs) ⭐⭐⭐⭐", sets: "3 × 12", ex: EX.rdl },
        { name: "Kettlebell Swings", sets: "3 × 15", ex: EX.kbSwing },
        { name: "Glute Bridge Hold", sets: "3 × 30 sec", ex: EX.gluteBridgeHold },
      ]}],
      finisher: [{ name: "Incline Treadmill Walk", sets: "15 min", ex: EX.treadmillWalk }],
    },
    week2add: "Add 2.5–5 kg OR 2 extra reps where possible",
  },
  {
    day: "TUE", label: "Tuesday", theme: "Upper Body + Core", emoji: "💪",
    color: palette.accent4, bg: "#F9F0FF",
    week1: {
      sections: [
        { title: "Upper Body", items: [
          { name: "Lat Pulldown", sets: "4 × 12", ex: EX.latPulldown },
          { name: "Seated Cable Row", sets: "3 × 12", ex: EX.cableRow },
          { name: "Shoulder Press Machine", sets: "2 × 12", ex: EX.shoulderPress },
          { name: "Dumbbell Bicep Curl", sets: "2 × 15", ex: EX.bicepCurl },
          { name: "Cable Tricep Pushdown", sets: "2 × 15", ex: EX.tricepPushdown },
        ]},
        { title: "Core 🔥", items: [
          { name: "Plank", sets: "3 × 30 sec", ex: EX.plank },
          { name: "Dead Bugs", sets: "3 × 12", ex: EX.deadBug },
          { name: "Reverse Crunches", sets: "3 × 15", ex: EX.reverseCrunch },
        ]},
      ],
      finisher: [{ name: "Treadmill Walk", sets: "15 min", ex: EX.treadmillWalk }],
    },
    week2add: "Same as Week 1",
  },
  {
    day: "WED", label: "Wednesday", theme: "Pilates & Walking", emoji: "🧘‍♀️",
    color: palette.accent3, bg: "#F0F9F2", isRecovery: true,
    week1: {
      sections: [{ title: "Mat Work — 3 Rounds", items: [
        { name: "Glute Bridges", sets: "× 20", ex: EX.gluteBridgeHold },
        { name: "Bird Dogs", sets: "× 15 each side", ex: EX.birdDog },
        { name: "Fire Hydrants", sets: "× 15 each side", ex: EX.fireHydrant },
        { name: "Donkey Kicks", sets: "× 15 each side", ex: EX.donkeyKick },
        { name: "Side-Lying Leg Raises", sets: "× 20 each side", ex: EX.sideLyingLegRaise },
      ]}],
      finisher: [{ name: "Walk", sets: "30–45 min", ex: EX.outdoorWalk }],
    },
    week2add: "Add: Side Plank 3 × 20 sec each side",
  },
  {
    day: "THU", label: "Thursday", theme: "Glute Growth Day", emoji: "🔥",
    color: palette.accent2, bg: "#FFF0F4",
    week1: {
      sections: [{ title: "Workout", items: [
        { name: "Smith Machine Hip Thrusts ⭐⭐⭐⭐⭐", sets: "5 × 8", ex: EX.hipThrust },
        { name: "Bulgarian Split Squats ⭐⭐⭐⭐⭐", sets: "3 × 10 each leg", ex: EX.bulgarianSplitSquat },
        { name: "Leg Press ⭐⭐⭐⭐⭐", sets: "4 × 10", ex: EX.legPress },
        { name: "Cable Kickbacks ⭐⭐⭐⭐", sets: "3 × 15", ex: EX.cableKickback },
        { name: "Kettlebell Goblet Squats", sets: "3 × 12", ex: EX.gobletSquat },
      ]}],
      finisher: [{ name: "Incline Walk", sets: "15 min", ex: EX.treadmillWalk }],
    },
    week2add: "Add 1 extra set of Hip Thrusts (6 × 8 total)",
  },
  {
    day: "FRI", label: "Friday", theme: "Full Body Fat Loss", emoji: "⚡",
    color: palette.accent5, bg: "#FFFAEE",
    week1: {
      sections: [{ title: "Circuit — 3 Rounds 🔄", items: [
        { name: "Kettlebell Swings", sets: "× 15", ex: EX.kbSwing },
        { name: "Dumbbell Squats", sets: "× 12", ex: EX.dbSquat },
        { name: "Lat Pulldown", sets: "× 12", ex: EX.latPulldown },
        { name: "Walking Lunges", sets: "× 20 steps", ex: EX.walkingLunge },
        { name: "Plank", sets: "× 30 sec", ex: EX.plank },
      ]}],
      finisher: [{ name: "Treadmill Walk", sets: "20 min", ex: EX.treadmillWalk }],
    },
    week2add: "Add one extra round (4 rounds total)",
  },
  {
    day: "SAT", label: "Saturday", theme: "Active Recovery Walk", emoji: "🌸",
    color: palette.accent3, bg: "#F0F9F2", isRecovery: true,
    week1: { sections: [{ title: "Walk", items: [
      { name: "Outdoor Walk", sets: "45–60 min", ex: EX.outdoorWalk },
    ]}]},
    week2add: "Same — 45–60 min walk",
  },
  {
    day: "SUN", label: "Sunday", theme: "Rest & Recover", emoji: "✨",
    color: "#B0A4C8", bg: "#F5F0FF", isRest: true,
    week1: { sections: [{ title: "Rest Day", items: [
      { name: "Sleep 💤", sets: "", ex: { machine: "No equipment needed", howTo: ["Aim for 7–9 hours."], benefits: "Muscles grow and glutes rebuild during deep sleep — this day is essential, not optional." } },
      { name: "Eat Your Protein 🥩", sets: "", ex: { machine: "No equipment needed", howTo: ["Aim for a palm-sized portion of protein at each meal."], benefits: "High protein on rest days fuels muscle repair without breaking your calorie deficit." } },
      { name: "Hydrate 💧", sets: "", ex: { machine: "No equipment needed", howTo: ["Sip water throughout the day, aim for 2–3L."], benefits: "Supports fat loss, digestion, and reduces stomach bloating." } },
    ]}]},
    week2add: "Rest",
  },
];

const mustDo = [
  { name: "Smith Machine Hip Thrusts", rating: 5, note: "Mon + Thu — never skip" },
  { name: "Leg Press", rating: 5, note: "Mon + Thu" },
  { name: "Bulgarian Split Squats", rating: 5, note: "Thursday" },
  { name: "Walking / Cardio", rating: 5, note: "Every session" },
  { name: "Romanian Deadlifts", rating: 4, note: "Monday" },
  { name: "Cable Kickbacks", rating: 4, note: "Thursday" },
];

function ExerciseCard({ item, color, openKey, isOpen, onToggle }) {
  const ex = item.ex;
  return (
    <div style={{
      background: "#fff",
      borderRadius: 12,
      overflow: "hidden",
      borderLeft: `3px solid ${color}`,
      boxShadow: isOpen ? "0 4px 14px rgba(0,0,0,0.1)" : "0 1px 4px rgba(0,0,0,0.05)",
      transition: "box-shadow 0.2s",
    }}>
      <div
        onClick={onToggle}
        style={{
          padding: "12px 14px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
          cursor: "pointer",
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "sans-serif", fontSize: 14, color: palette.text, fontWeight: 600 }}>
            {item.name}
          </div>
          {ex?.machine && (
            <div style={{ fontFamily: "sans-serif", fontSize: 11, color: palette.muted, marginTop: 2 }}>
              🏋️ {ex.machine}
            </div>
          )}
        </div>
        {item.sets && (
          <div style={{
            background: `${color}22`, color, borderRadius: 8, padding: "3px 9px",
            fontSize: 12, fontFamily: "sans-serif", fontWeight: 700, whiteSpace: "nowrap",
          }}>
            {item.sets}
          </div>
        )}
        <div style={{
          fontSize: 14, color, transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform 0.2s", flexShrink: 0,
        }}>▼</div>
      </div>

      {isOpen && ex && (
        <div style={{
          padding: "0 14px 16px",
          borderTop: `1px dashed ${color}33`,
          marginTop: -2,
          animation: "fadeIn 0.2s ease",
        }}>
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 11, fontFamily: "sans-serif", fontWeight: 700, color, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>
              🏋️ Machine / Equipment
            </div>
            <div style={{ fontFamily: "sans-serif", fontSize: 13, color: palette.text }}>{ex.machine}</div>
          </div>

          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 11, fontFamily: "sans-serif", fontWeight: 700, color, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>
              📋 How To Do It
            </div>
            <ol style={{ margin: 0, paddingLeft: 20, fontFamily: "sans-serif", fontSize: 13, color: palette.text, lineHeight: 1.6 }}>
              {ex.howTo.map((step, i) => <li key={i} style={{ marginBottom: 3 }}>{step}</li>)}
            </ol>
          </div>

          <div style={{
            marginTop: 12,
            background: `${color}15`,
            borderRadius: 10,
            padding: "10px 12px",
          }}>
            <div style={{ fontSize: 11, fontFamily: "sans-serif", fontWeight: 700, color, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>
              ✨ Why It Works For You
            </div>
            <div style={{ fontFamily: "sans-serif", fontSize: 13, color: palette.text, lineHeight: 1.5 }}>{ex.benefits}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function WorkoutPlan() {
  const [selected, setSelected] = useState(0);
  const [week, setWeek] = useState(1);
  const [openItems, setOpenItems] = useState({});

  const d = days[selected];

  const toggle = (key) => {
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: palette.bg, minHeight: "100vh", padding: "0 0 40px" }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${palette.accent1} 0%, ${palette.accent2} 50%, ${palette.accent4} 100%)`,
        padding: "36px 24px 28px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        <div style={{ fontSize: 13, letterSpacing: 4, color: "rgba(255,255,255,0.8)", textTransform: "uppercase", marginBottom: 8, fontFamily: "sans-serif" }}>
          Your 2-Week Plan
        </div>
        <h1 style={{ margin: 0, color: "#fff", fontSize: 32, fontWeight: 700, letterSpacing: -0.5 }}>
          Glow Up Workout 🌸
        </h1>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, margin: "10px 0 0", fontFamily: "sans-serif" }}>
          Fat loss · Glute growth · Lean arms · Feminine proportions
        </p>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, margin: "6px 0 0", fontFamily: "sans-serif" }}>
          👆 Tap any exercise below to see how to do it + machine + benefits
        </p>
        {["🍑","💪","🔥","⚡","🌸"].map((e, i) => (
          <span key={i} style={{
            position: "absolute", opacity: 0.15, fontSize: 40,
            top: `${[10, 50, 20, 60, 30][i]}%`, left: `${[5, 88, 50, 15, 75][i]}%`,
            transform: "rotate(" + (i * 22 - 20) + "deg)", pointerEvents: "none",
          }}>{e}</span>
        ))}
      </div>

      {/* Week Toggle */}
      <div style={{ display: "flex", justifyContent: "center", gap: 12, padding: "20px 16px 8px" }}>
        {[1, 2].map(w => (
          <button key={w} onClick={() => setWeek(w)} style={{
            padding: "8px 28px", borderRadius: 50, border: "none", cursor: "pointer",
            fontFamily: "sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: 1,
            background: week === w ? palette.accent2 : "#fff",
            color: week === w ? "#fff" : palette.muted,
            boxShadow: week === w ? "0 4px 14px rgba(196,127,140,0.35)" : "0 1px 4px rgba(0,0,0,0.1)",
            transition: "all 0.2s",
          }}>
            WEEK {w}
          </button>
        ))}
      </div>

      {week === 2 && (
        <div style={{
          margin: "8px 16px",
          background: `linear-gradient(90deg, ${palette.accent4}55, ${palette.accent1}44)`,
          borderRadius: 12, padding: "10px 16px", fontSize: 13, fontFamily: "sans-serif",
          color: palette.accent2, fontWeight: 600, textAlign: "center", border: `1px solid ${palette.accent4}`,
        }}>
          📈 Week 2: Add 2.5–5 kg OR 2 extra reps per set where possible
        </div>
      )}

      {/* Day Nav */}
      <div style={{ overflowX: "auto", padding: "16px 16px 4px", display: "flex", gap: 10 }}>
        {days.map((day, i) => (
          <button key={i} onClick={() => setSelected(i)} style={{
            flexShrink: 0, width: 72, padding: "10px 6px 8px", borderRadius: 16, border: "none", cursor: "pointer",
            background: selected === i ? day.color : "#fff",
            color: selected === i ? "#fff" : palette.text,
            boxShadow: selected === i ? `0 6px 18px ${day.color}66` : "0 1px 4px rgba(0,0,0,0.08)",
            transition: "all 0.2s", fontFamily: "sans-serif",
          }}>
            <div style={{ fontSize: 20 }}>{day.emoji}</div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, marginTop: 4 }}>{day.day}</div>
            <div style={{ fontSize: 9, opacity: 0.8, marginTop: 2 }}>{day.isRest ? "REST" : day.isRecovery ? "ACTIVE" : "TRAIN"}</div>
          </button>
        ))}
      </div>

      {/* Day Card */}
      <div style={{ margin: "16px 16px 0", borderRadius: 20, overflow: "hidden", boxShadow: "0 8px 30px rgba(0,0,0,0.1)" }}>
        <div style={{
          background: `linear-gradient(135deg, ${d.color}, ${d.color}bb)`,
          padding: "20px 20px 16px", display: "flex", alignItems: "center", gap: 14,
        }}>
          <span style={{ fontSize: 40 }}>{d.emoji}</span>
          <div>
            <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11, fontFamily: "sans-serif", letterSpacing: 3, textTransform: "uppercase" }}>
              {d.label}
            </div>
            <div style={{ color: "#fff", fontSize: 20, fontWeight: 700 }}>{d.theme}</div>
          </div>
          {(d.isRest || d.isRecovery) && (
            <div style={{
              marginLeft: "auto", background: "rgba(255,255,255,0.25)", borderRadius: 20,
              padding: "4px 12px", fontSize: 11, color: "#fff", fontFamily: "sans-serif", fontWeight: 600,
            }}>
              {d.isRest ? "REST DAY" : "RECOVERY"}
            </div>
          )}
        </div>

        {week === 2 && d.week2add && (
          <div style={{
            background: `${d.color}18`, borderLeft: `4px solid ${d.color}`, padding: "10px 16px",
            fontFamily: "sans-serif", fontSize: 13, color: palette.text,
          }}>
            <span style={{ fontWeight: 700 }}>Week 2 change: </span>{d.week2add}
          </div>
        )}

        <div style={{ background: d.bg, padding: "16px" }}>
          {d.week1.warmup && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontFamily: "sans-serif", letterSpacing: 2, color: d.color, fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>
                Warm-Up
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {d.week1.warmup.map((item, i) => {
                  const key = `${selected}-warmup-${i}`;
                  return (
                    <ExerciseCard key={key} item={item} color={d.color} openKey={key}
                      isOpen={!!openItems[key]} onToggle={() => toggle(key)} />
                  );
                })}
              </div>
            </div>
          )}

          {d.week1.sections.map((section, si) => (
            <div key={si} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontFamily: "sans-serif", letterSpacing: 2, color: d.color, fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>
                {section.title}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {section.items.map((item, ii) => {
                  const key = `${selected}-${si}-${ii}`;
                  return (
                    <ExerciseCard key={key} item={item} color={d.color} openKey={key}
                      isOpen={!!openItems[key]} onToggle={() => toggle(key)} />
                  );
                })}
              </div>
            </div>
          ))}

          {d.week1.finisher && (
            <div>
              <div style={{ fontSize: 11, fontFamily: "sans-serif", letterSpacing: 2, color: d.color, fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>
                Finisher
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {d.week1.finisher.map((item, i) => {
                  const key = `${selected}-finisher-${i}`;
                  return (
                    <ExerciseCard key={key} item={item} color={d.color} openKey={key}
                      isOpen={!!openItems[key]} onToggle={() => toggle(key)} />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Must-Do */}
      <div style={{ margin: "24px 16px 0" }}>
        <div style={{
          fontSize: 11, fontFamily: "sans-serif", letterSpacing: 3, color: palette.accent2,
          fontWeight: 700, textTransform: "uppercase", marginBottom: 12, textAlign: "center",
        }}>
          ⭐ Never Skip These ⭐
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {mustDo.map((m, i) => (
            <div key={i} style={{
              background: "#fff", borderRadius: 12, padding: "12px 16px",
              display: "flex", alignItems: "center", gap: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                background: `linear-gradient(135deg, ${palette.accent1}, ${palette.accent2})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontWeight: 700, fontSize: 13, fontFamily: "sans-serif", flexShrink: 0,
              }}>
                {i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "sans-serif", fontSize: 14, fontWeight: 700, color: palette.text }}>{m.name}</div>
                <div style={{ fontSize: 11, color: palette.muted, fontFamily: "sans-serif" }}>{m.note}</div>
              </div>
              <div style={{ fontSize: 14 }}>{"⭐".repeat(m.rating)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Week at a Glance */}
      <div style={{ margin: "24px 16px 0" }}>
        <div style={{
          fontSize: 11, fontFamily: "sans-serif", letterSpacing: 3, color: palette.accent2,
          fontWeight: 700, textTransform: "uppercase", marginBottom: 12, textAlign: "center",
        }}>
          Week at a Glance
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
          {days.map((day, i) => (
            <div key={i} onClick={() => setSelected(i)} style={{
              background: selected === i ? day.color : "#fff", borderRadius: 10, padding: "8px 4px",
              textAlign: "center", cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
              transition: "all 0.2s", border: selected === i ? "none" : `1px solid ${day.color}44`,
            }}>
              <div style={{ fontSize: 16 }}>{day.emoji}</div>
              <div style={{
                fontSize: 9, fontFamily: "sans-serif", fontWeight: 700,
                color: selected === i ? "#fff" : palette.text, marginTop: 4, letterSpacing: 1,
              }}>{day.day}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Reminder */}
      <div style={{
        margin: "24px 16px 0",
        background: `linear-gradient(135deg, ${palette.accent1}22, ${palette.accent4}22)`,
        border: `1px solid ${palette.accent1}44`, borderRadius: 16, padding: "16px", textAlign: "center",
      }}>
        <div style={{ fontSize: 22, marginBottom: 6 }}>🌸 Remember</div>
        <div style={{ fontFamily: "sans-serif", fontSize: 13, color: palette.text, lineHeight: 1.7 }}>
          <b>High protein · Calorie deficit · Consistency</b><br />
          These three things matter more than any single workout.<br />
          You're building a body you love — one session at a time. 💪
        </div>
      </div>
    </div>
  );
}