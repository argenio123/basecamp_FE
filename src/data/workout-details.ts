// Long-form copy and per-step photos for the class pages (/classes/styles/[slug]), laid out like a development
// page: "What it is" lead + session-focus card, then "How a session runs" (sticky photo + step list). Step photos live in
// /public/images/programs/steps/<slug>-<n>.jpg (n = 1–4, generated to the brand book photography brief).

export type WorkoutDetail = {
  /** Three-line statement shown at the headline size (≤27 characters per line). */
  statement: readonly [string, string, string];
  /** "What it is" lead paragraph. */
  lead: string;
  /** One short detail per session focus (same order as WorkoutType.outcomes), shown when its row is opened. */
  gains: readonly [string, string, string];
  /** One sentence per session step, in the same order as WorkoutType.session. */
  steps: readonly string[];
  /** Facility zone where the class runs (the "Continue into" band). */
  zone: { title: string; href: string; image: string; imageAlt: string; width: number; height: number };
};

const TRAINING_ZONE = { title: "Training zones", href: "/facilities/training", image: "/images/facilities/facility-render-a1-2.jpg", imageAlt: "Render of the BaseCamp CamSur training building", width: 1807, height: 802 };
const OUTDOOR_ZONE = { title: "Outdoor training facility", href: "/facilities/training", image: "/images/facilities/facility-landscape.jpg", imageAlt: "The open-air training field beside BaseCamp CamSur", width: 1920, height: 1080 };

export const WORKOUT_DETAILS: Record<string, WorkoutDetail> = {
  "skierg-conditioning": {
    statement: ["Hinge. Pull. Reset.", "Practise the cadence.", "Work through intervals."],
    lead: "A planned HYROX-style station concept built around SkiErg setup, cadence practice and 1,000 m efforts. Final class format, facilitator and tracking details are TBC.",
    gains: ["Hinge-and-pull setup, with attention to the order of each part of the stroke.", "Cadence practice using a chosen stroke rate and the machine display.", "Full-body intervals with work and reset periods set by the final class plan."],
    steps: [
      "Practise the hinge, pull, and reset beside the machine at an easy pace.",
      "Find a stroke rate you can hold: steady pulls, smooth breathing, one number on the monitor.",
      "Complete short efforts and 1,000 m pieces according to the confirmed session plan.",
      "Finish with an easy reset and record the session if tracking is included.",
    ],
    zone: TRAINING_ZONE,
  },
  "sled-push": {
    statement: ["Set the angle.", "Practise each step.", "Work through 50 m."],
    lead: "A planned HYROX-style station concept built around sled setup, body-angle practice and 50 m push intervals. Final loads, facilitator and class format are TBC.",
    gains: ["Body-angle setup before the sled begins moving.", "Loaded step practice using a load selected for the confirmed session.", "50 m intervals with work and reset periods set by the final class plan."],
    steps: [
      "Set the body angle: hands on the poles, hips low, a straight line from head to heel.",
      "Practise short pushes while keeping the selected body position.",
      "Complete loaded 50 m pushes at the load confirmed for the session.",
      "Walk it off, breathe, and reset before the next set or the next station.",
    ],
    zone: OUTDOOR_ZONE,
  },
  "sled-pull": {
    statement: ["Set the stance.", "Hand over hand.", "Move through 50 m."],
    lead: "A planned HYROX-style station concept built around sled-pull setup, hand-over-hand rhythm and 50 m intervals. Final loads, facilitator and class format are TBC.",
    gains: ["Brace-position practice before each pull begins.", "Hand-over-hand rhythm using the rope and selected sled load.", "Loaded pulls with attention to stance and the sled's path."],
    steps: [
      "Brace in a low athletic stance: core tight, feet planted, rope in hand.",
      "Practise a repeatable hand-over-hand rhythm with the rope.",
      "Complete loaded pulls over the distance set in the confirmed session plan.",
      "Pause, reset the equipment, and prepare for the next round.",
    ],
    zone: OUTDOOR_ZONE,
  },
  "burpee-broad-jumps": {
    statement: ["Set the landing.", "Repeat the sequence.", "Work through 80 m."],
    lead: "A planned HYROX-style station concept built around landing setup, burpee-jump rhythm and 80 m intervals. Final facilitator and class format are TBC.",
    gains: ["Landing setup before linking the movements together.", "Burpee-jump rhythm practised as a repeatable sequence.", "Distance intervals using the lane length confirmed for the session."],
    steps: [
      "Practice a soft, controlled landing, and a chest-to-floor burpee at your own pace.",
      "Link burpees into a rhythm you can repeat, breath by breath.",
      "Distance sets: burpee, jump forward, repeat, until the lane is done.",
      "Pause at the end of the lane and reset before the next round.",
    ],
    zone: TRAINING_ZONE,
  },
  rowing: {
    statement: ["Legs. Body. Arms.", "Find your rhythm.", "Make every stroke count."],
    lead: "A planned HYROX-style station concept built around rowing setup, stroke-sequence practice and 1,000 m efforts. Final facilitator and tracking details are TBC.",
    gains: ["Stroke-sequence practice: legs, body, then arms.", "Split and stroke-rate practice using the rower display.", "1,000 m intervals with work and reset periods set by the final class plan."],
    steps: [
      "Set the foot straps and practise the catch, drive and return sequence.",
      "Hold a steady stroke rate: legs first, then body, then arms.",
      "Complete working rows and 1,000 m pieces according to the confirmed session plan.",
      "Finish with an easy row and reset the machine.",
    ],
    zone: TRAINING_ZONE,
  },
  "farmers-carry": {
    statement: ["Set the pick-up.", "Walk with the load.", "Work through 200 m."],
    lead: "A planned HYROX-style station concept built around pick-up setup, posture practice and 200 m loaded carries. Final loads, facilitator and class format are TBC.",
    gains: ["Pick-up and set-down setup before each carry.", "Posture practice while walking with the selected load.", "200 m carry intervals using the lane plan confirmed for the session."],
    steps: [
      "Brace the core and set the shoulders before every lift.",
      "Pick up the weights with a flat back, driving through the legs.",
      "Loaded carries over distance: tall posture, short quick steps, no rushing.",
      "Set the weights down with control and shake out the grip.",
    ],
    zone: OUTDOOR_ZONE,
  },
  "sandbag-lunges": {
    statement: ["Set the bag.", "Practise each step.", "Work through 100 m."],
    lead: "A planned HYROX-style station concept built around sandbag position, step practice and 100 m loaded-lunge intervals. Final loads, facilitator and class format are TBC.",
    gains: ["Sandbag-position setup before the first lunge.", "Step-control practice while carrying the selected load.", "100 m intervals using the lane plan confirmed for the session."],
    steps: [
      "Position the sandbag across the shoulders and set an upright posture.",
      "Practise controlled steps using the movement standard confirmed for the session.",
      "Distance sets down the lane, keeping the bag steady, and the torso tall.",
      "Drop the bag and stretch the hips, quads, and glutes.",
    ],
    zone: TRAINING_ZONE,
  },
  "wall-balls": {
    statement: ["Set the target.", "Repeat the sequence.", "Work through rep sets."],
    lead: "A planned HYROX-style station concept built around target setup, squat-throw rhythm and wall-ball rep sets. Final load, rep standard, facilitator and class format are TBC.",
    gains: ["Target and stance setup before the first rep.", "Squat-throw rhythm practised as a repeatable sequence.", "Rep sets using the load and target confirmed for the session."],
    steps: [
      "Set the target height and stance before the first rep.",
      "Find a squat rhythm: down to depth, drive up, catch, and go again.",
      "Complete rep sets using the standard confirmed for the session.",
      "Pause, reset the equipment, and finish the session.",
    ],
    zone: TRAINING_ZONE,
  },
};

export const stepImage = (slug: string, index: number) => `/images/programs/steps/${slug}-${index + 1}.jpg`;

/* ---------- Movement guides (illustrated, src/components/programs/MovementGuide.tsx) ---------- */
/** Four technique steps per station, in the order of its pictograms (src/components/programs/movement-figures.ts),
 *  plus two common faults. `strength`: the gym work that supports the station, used by the weekly plan. */
export type MovementGuide = {
  steps: readonly { title: string; cue: string }[];
  watch: readonly string[];
  strength: string;
};

export const MOVEMENT_GUIDES: Record<string, MovementGuide> = {
  "skierg-conditioning": {
    steps: [
      { title: "Reach tall", cue: "Stand an arm's length from the machine, handles high, arms long and knees soft." },
      { title: "Pull and hinge", cue: "Drive the handles down with your back as the hips hinge. The arms stay long." },
      { title: "Finish low", cue: "Hands pass the hips, chest over the knees, weight in the heels." },
      { title: "Return arms first", cue: "Let the handles rise, then stand tall and reach up for the next pull." },
    ],
    watch: ["Bending the arms too early: pull from the back, not the biceps.", "Squatting instead of hinging: the hips go back and the knees only soften."],
    strength: "Back and core strength",
  },
  "sled-push": {
    steps: [
      { title: "Grip and lean", cue: "Hands on the poles, arms long, hips low. Lean in until the sled takes your weight." },
      { title: "One straight line", cue: "Head, hips and back heel in a line, with the back flat and the eyes down the lane." },
      { title: "Drive the knees", cue: "Short, fast steps: push the floor back and bring each knee through under the hips." },
      { title: "Push past the line", cue: "Stay low for the whole distance and stand up only once the sled has crossed the line." },
    ],
    watch: ["Hips rising, which turns the push into a lift.", "Long, slow strides that let the sled stop between steps."],
    strength: "Leg strength",
  },
  "sled-pull": {
    steps: [
      { title: "Brace low", cue: "Feet staggered, knees bent, core tight, with the rope running straight from the sled to your hands." },
      { title: "Reach long", cue: "Reach one hand forward along the rope while the other holds the tension at the hip." },
      { title: "Pull to the hip", cue: "Drive the elbow back and pull the rope to the hip, then reach with the other hand." },
      { title: "Step back and repeat", cue: "When you run out of room, step back and keep the pulled rope to one side." },
    ],
    watch: ["Standing up tall: stay low so the legs and back share the pull.", "Rope tangling under the feet: keep the pile out of your path."],
    strength: "Back and grip strength",
  },
  "burpee-broad-jumps": {
    steps: [
      { title: "Chest to the floor", cue: "Hands down, feet back, and lower until the chest touches the floor." },
      { title: "Feet to the hands", cue: "Push up and jump both feet in under the hips, landing in a low squat." },
      { title: "Jump forward", cue: "Swing the arms and jump forward off both feet; the distance comes from the hips." },
      { title: "Land soft", cue: "Land on both feet with the knees bent, then place the hands for the next rep." },
    ],
    watch: ["Landing with stiff legs: bend the knees to absorb the jump.", "Hands placed far ahead of the feet, which stretches out the next rep."],
    strength: "Leg power and core",
  },
  rowing: {
    steps: [
      { title: "The catch", cue: "Shins upright, arms long, body tipped slightly forward from the hips." },
      { title: "Legs first", cue: "Push through the feet while the arms stay straight and the legs do the work." },
      { title: "The finish", cue: "Lean back slightly and pull the handle to the lower ribs, elbows past the body." },
      { title: "Recover in order", cue: "Arms away, body over, then bend the knees and slide back to the catch." },
    ],
    watch: ["Pulling with the arms before the legs have finished.", "Bending the knees before the handle has cleared them on the way back."],
    strength: "Leg and back strength",
  },
  "farmers-carry": {
    steps: [
      { title: "Hinge to pick up", cue: "Handles beside the feet: hips back, flat back, grip hard and stand up with the legs." },
      { title: "Stand tall", cue: "Shoulders down, ribs over the hips, arms long by your sides." },
      { title: "Short, quick steps", cue: "Walk with short steps, the handles still and the eyes forward." },
      { title: "Set down with control", cue: "Stop, hinge the way you picked up, and place the handles down rather than drop them." },
    ],
    watch: ["Leaning to one side or shrugging the shoulders.", "Rounding the back to pick up or set down the handles."],
    strength: "Grip and core strength",
  },
  "sandbag-lunges": {
    steps: [
      { title: "Bag on the shoulders", cue: "Sit the bag across the upper back, hands holding it in place, chest up." },
      { title: "Step forward", cue: "Take a long step and land the front foot flat, hip-width from the back foot." },
      { title: "Lower the back knee", cue: "Drop straight down until the back knee touches the floor, front shin near upright." },
      { title: "Drive up", cue: "Push through the front foot to stand, then step through with the other leg." },
    ],
    watch: ["The front knee caving in: keep it over the middle of the foot.", "Leaning forward under the bag: keep the torso tall."],
    strength: "Single-leg strength",
  },
  "wall-balls": {
    steps: [
      { title: "Ball at the chest", cue: "Face the wall an arm's length away, feet shoulder-width, ball held at the chest." },
      { title: "Squat to depth", cue: "Sit down until the hips pass below the knees, elbows under the ball." },
      { title: "Drive and throw", cue: "Stand up hard and use that drive to send the ball to the target." },
      { title: "Catch and sink", cue: "Catch the ball high and ride it straight down into the next squat." },
    ],
    watch: ["Throwing with the arms only: the legs make the ball fly.", "Pausing at the top between reps: catch straight into the squat."],
    strength: "Squat and shoulder strength",
  },
};

/* ---------- Weekly training plan (src/components/programs/WeeklyPlan.tsx) ---------- */
/** A sample week around one station class, at three levels. Not the timetable: no days are booked and no times are
 *  given. `{station}` is the class name and `{strength}` the station's MOVEMENT_GUIDES strength focus. */
export type PlanKind = "class" | "strength" | "cardio" | "mobility" | "recovery" | "rest";
export type PlanDay = { kind: PlanKind; title: string; detail: string };
export type PlanLevel = { id: string; label: string; summary: string; days: readonly PlanDay[] };

const REST: PlanDay = { kind: "rest", title: "Rest", detail: "A walk or light stretching." };
const RECOVERY: PlanDay = { kind: "recovery", title: "Recovery", detail: "Sauna and ice bath, or a full day off." };

export const WEEKLY_PLAN = {
  levels: [
    {
      id: "starter", label: "Starter", summary: "Two classes and one easy session: for your first month.",
      days: [
        { kind: "class", title: "{station} class", detail: "Learn the steps, then an easy first block." },
        REST,
        { kind: "mobility", title: "Mobility", detail: "20 minutes for the hips, back and shoulders." },
        { kind: "class", title: "{station} class", detail: "The main sets at a steady effort." },
        REST,
        { kind: "cardio", title: "Easy cardio", detail: "30 minutes at a pace you can talk through." },
        RECOVERY,
      ],
    },
    {
      id: "regular", label: "Regular", summary: "Three classes and a strength day: for steady progress.",
      days: [
        { kind: "class", title: "{station} class", detail: "Technique, then the main sets." },
        { kind: "strength", title: "{strength}", detail: "A gym session that supports the station." },
        { kind: "cardio", title: "Easy cardio", detail: "30 to 40 minutes at a conversational pace." },
        { kind: "class", title: "{station} class", detail: "Intervals at a harder effort." },
        REST,
        { kind: "class", title: "Another station class", detail: "Pair this station with a second one." },
        RECOVERY,
      ],
    },
    {
      id: "race", label: "Race prep", summary: "Three classes and two training days: for the weeks before a race.",
      days: [
        { kind: "class", title: "{station} class", detail: "Technique and race-pace sets." },
        { kind: "cardio", title: "Run intervals", detail: "Short repeats at race pace with full rests." },
        { kind: "strength", title: "{strength}", detail: "Heavier sets, fewer reps." },
        { kind: "class", title: "{station} class", detail: "Longer sets, shorter rests." },
        { kind: "mobility", title: "Mobility", detail: "20 minutes, then an easy jog." },
        { kind: "class", title: "Station circuit", detail: "Runs between stations at race effort." },
        RECOVERY,
      ],
    },
  ] satisfies PlanLevel[] as PlanLevel[],
  kinds: { class: "Class at BaseCamp", strength: "Strength", cardio: "Cardio", mobility: "Mobility", recovery: "Recovery", rest: "Rest" } satisfies Record<PlanKind, string>,
};

/* ---------- Where each class runs (ClassFactsBand.tsx) ---------- */
/** The room in the approved ground-floor design (a ROOMS key in src/data/facilities.ts) and the station's kit from
 *  the approved fit-out list (TRAINING.equipment): design targets, shown under a "Planned kit" label. */
export type ClassSpace = { room: "crossfit" | "gym"; kit: string };

export const CLASS_SPACE: Record<string, ClassSpace> = {
  "skierg-conditioning": { room: "gym", kit: "4 SkiErgs on the cardio line" },
  "sled-push": { room: "crossfit", kit: "4 competition sleds and a custom 25 m push track" },
  "sled-pull": { room: "crossfit", kit: "4 competition sleds with pull ropes" },
  "burpee-broad-jumps": { room: "crossfit", kit: "No equipment: the open floor of the functional area" },
  rowing: { room: "gym", kit: "8 Concept2 RowErgs" },
  "farmers-carry": { room: "crossfit", kit: "4 pairs of farmers-carry handles" },
  "sandbag-lunges": { room: "crossfit", kit: "8 sandbags (10, 20 and 30 kg)" },
  "wall-balls": { room: "crossfit", kit: "20 wall balls (6 to 14 kg)" },
};

/** Lines shared by every class: changing rooms and recovery, both planned for launch. */
export const CLASS_SPACE_COMMON = {
  changing: "Lockers and showers on the ground floor, from launch.",
  after: "Sauna and ice bath, from opening.",
};
