// Filipino draft of src/data/workout-details.ts. Statement lines keep the English limit of ≤27 characters per line
// (headline size). Zone hrefs, images and sizes are identical to the English file. stepImage() has no text: use the
// English module.
import type { ClassSpace, MovementGuide, PlanDay, PlanKind, PlanLevel, WorkoutDetail } from "@/data/workout-details";

const TRAINING_ZONE = { title: "Mga training zone", href: "/facilities/training", image: "/images/facilities/facility-render-a1-2.jpg", imageAlt: "Render ng training building ng BaseCamp CamSur", width: 1807, height: 802 };
const OUTDOOR_ZONE = { title: "Outdoor training facility", href: "/facilities/training", image: "/images/facilities/facility-landscape.jpg", imageAlt: "Ang open-air training field sa tabi ng BaseCamp CamSur", width: 1920, height: 1080 };

export const WORKOUT_DETAILS: Record<string, WorkoutDetail> = {
  "skierg-conditioning": {
    statement: ["Hinge. Pull. Reset.", "I-practice ang cadence.", "Gawin ang intervals."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa SkiErg setup, cadence practice at 1,000 m efforts. TBC pa ang final class format, facilitator at tracking details.",
    gains: ["Hinge-and-pull setup, na nakatuon sa pagkakasunod ng bawat bahagi ng stroke.", "Cadence practice gamit ang napiling stroke rate at machine display.", "Full-body intervals na may work at reset periods ayon sa final class plan."],
    steps: [
      "I-practice ang hinge, hila at reset sa tabi ng makina sa magaan na pace.",
      "Hanapin ang stroke rate na kaya mong panatilihin: tuloy-tuloy na hila, swabeng paghinga, iisang numero sa monitor.",
      "Gawin ang maiikling effort at 1,000 m pieces ayon sa kumpirmadong session plan.",
      "Tapusin sa magaan na reset at i-record ang session kung kasama ang tracking.",
    ],
    zone: TRAINING_ZONE,
  },
  "sled-push": {
    statement: ["Itakda ang angle.", "I-practice ang hakbang.", "Gawin ang 50 m."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa sled setup, body-angle practice at 50 m push intervals. TBC pa ang final load, facilitator at class format.",
    gains: ["Body-angle setup bago gumalaw ang sled.", "Loaded step practice gamit ang load na pinili para sa kumpirmadong session.", "50 m intervals na may work at reset periods ayon sa final class plan."],
    steps: [
      "Itakda ang anggulo ng katawan: kamay sa poles, mababa ang balakang, tuwid na linya mula ulo hanggang sakong.",
      "I-practice ang maiikling tulak habang pinananatili ang napiling body position.",
      "Gawin ang loaded 50 m pushes sa load na nakumpirma para sa session.",
      "Maglakad-lakad, huminga, at mag-reset bago ang susunod na set o station.",
    ],
    zone: OUTDOOR_ZONE,
  },
  "sled-pull": {
    statement: ["Itakda ang stance.", "Salitan ang kamay.", "Gawin ang 50 m."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa sled-pull setup, hand-over-hand rhythm at 50 m intervals. TBC pa ang final load, facilitator at class format.",
    gains: ["Brace-position practice bago simulan ang bawat pull.", "Hand-over-hand rhythm gamit ang lubid at napiling sled load.", "Loaded pulls na nakatuon sa stance at direksiyon ng sled."],
    steps: [
      "Mag-brace sa mababang athletic stance: masikip ang core, nakatanim ang paa, hawak ang lubid.",
      "I-practice ang repeatable hand-over-hand rhythm gamit ang lubid.",
      "Gawin ang loaded pulls sa distansyang nakatakda sa kumpirmadong session plan.",
      "Huminto, i-reset ang equipment, at maghanda para sa susunod na round.",
    ],
    zone: OUTDOOR_ZONE,
  },
  "burpee-broad-jumps": {
    statement: ["Itakda ang landing.", "Ulitin ang sequence.", "Gawin ang 80 m."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa landing setup, burpee-jump rhythm at 80 m intervals. TBC pa ang final facilitator at class format.",
    gains: ["Landing setup bago pagdugtungin ang mga galaw.", "Burpee-jump rhythm na pina-practice bilang repeatable sequence.", "Distance intervals gamit ang lane length na nakumpirma para sa session."],
    steps: [
      "Mag-practice ng malambot at kontroladong landing, at ng chest-to-floor burpee sa sarili mong pace.",
      "Pagdugtungin ang mga burpee sa rhythm na kaya mong ulitin, hininga sa hininga.",
      "Distance sets: burpee, talon pasulong, ulit, hanggang matapos ang lane.",
      "Huminto sa dulo ng lane at mag-reset bago ang susunod na round.",
    ],
    zone: TRAINING_ZONE,
  },
  rowing: {
    statement: ["Binti. Katawan. Braso.", "Hanapin ang rhythm mo.", "Sulitin ang bawat stroke."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa rowing setup, stroke-sequence practice at 1,000 m efforts. TBC pa ang final facilitator at tracking details.",
    gains: ["Stroke-sequence practice: binti, katawan, tapos braso.", "Split at stroke-rate practice gamit ang rower display.", "1,000 m intervals na may work at reset periods ayon sa final class plan."],
    steps: [
      "Ayusin ang foot straps at i-practice ang catch, drive at return sequence.",
      "Panatilihin ang tuloy-tuloy na stroke rate: binti muna, tapos katawan, tapos braso.",
      "Gawin ang working rows at 1,000 m pieces ayon sa kumpirmadong session plan.",
      "Tapusin sa magaan na row at i-reset ang machine.",
    ],
    zone: TRAINING_ZONE,
  },
  "farmers-carry": {
    statement: ["Itakda ang pick-up.", "Maglakad na may load.", "Gawin ang 200 m."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa pick-up setup, posture practice at 200 m loaded carries. TBC pa ang final load, facilitator at class format.",
    gains: ["Pick-up at set-down setup bago ang bawat carry.", "Posture practice habang naglalakad gamit ang napiling load.", "200 m carry intervals gamit ang lane plan na nakumpirma para sa session."],
    steps: [
      "I-brace ang core at ayusin ang balikat bago ang bawat buhat.",
      "Buhatin ang mga bigat nang patag ang likod, gamit ang lakas ng binti.",
      "May kargang carries sa malayong distansya: tuwid na postura, maiikli at mabilis na hakbang, walang pagmamadali.",
      "Ibaba nang kontrolado ang mga bigat at pagpagin ang grip.",
    ],
    zone: OUTDOOR_ZONE,
  },
  "sandbag-lunges": {
    statement: ["Itakda ang bag.", "I-practice ang hakbang.", "Gawin ang 100 m."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa sandbag position, step practice at 100 m loaded-lunge intervals. TBC pa ang final load, facilitator at class format.",
    gains: ["Sandbag-position setup bago ang unang lunge.", "Step-control practice habang dala ang napiling load.", "100 m intervals gamit ang lane plan na nakumpirma para sa session."],
    steps: [
      "Ipuwesto ang sandbag sa balikat at itayo nang tuwid ang postura.",
      "I-practice ang kontroladong hakbang gamit ang movement standard na nakumpirma para sa session.",
      "Distance sets sa lane, steady ang bag at tuwid ang katawan.",
      "Ibaba ang bag at i-stretch ang balakang, quads, at glutes.",
    ],
    zone: TRAINING_ZONE,
  },
  "wall-balls": {
    statement: ["Itakda ang target.", "Ulitin ang sequence.", "Gawin ang rep sets."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa target setup, squat-throw rhythm at wall-ball rep sets. TBC pa ang final load, rep standard, facilitator at class format.",
    gains: ["Target at stance setup bago ang unang rep.", "Squat-throw rhythm na pina-practice bilang repeatable sequence.", "Rep sets gamit ang load at target na nakumpirma para sa session."],
    steps: [
      "Itakda ang taas ng target at stance bago ang unang rep.",
      "Humanap ng squat rhythm: pababa hanggang lalim, itulak pataas, saluhin, at ulitin.",
      "Gawin ang rep sets gamit ang standard na nakumpirma para sa session.",
      "Huminto, i-reset ang equipment, at tapusin ang session.",
    ],
    zone: TRAINING_ZONE,
  },
};

/* ---------- Mga movement guide ---------- */
export const MOVEMENT_GUIDES: Record<string, MovementGuide> = {
  "skierg-conditioning": {
    steps: [
      { title: "Umabot nang mataas", cue: "Tumayo nang isang braso ang layo sa makina, mataas ang handles, tuwid ang braso at bahagyang nakabaluktot ang tuhod." },
      { title: "Hila at hinge", cue: "Ibaba ang handles gamit ang likod habang naka-hinge ang balakang. Nananatiling tuwid ang braso." },
      { title: "Tapusin nang mababa", cue: "Lumampas ang kamay sa balakang, dibdib sa ibabaw ng tuhod, bigat sa sakong." },
      { title: "Braso muna pabalik", cue: "Hayaang tumaas ang handles, saka tumayo nang tuwid at umabot para sa susunod na hila." },
    ],
    watch: ["Maagang pagbaluktot ng braso: humila mula sa likod, hindi sa biceps.", "Pag-squat imbes na hinge: paatras ang balakang at bahagya lang ang baluktot ng tuhod."],
    strength: "Lakas ng likod at core",
  },
  "sled-push": {
    steps: [
      { title: "Hawak at sandal", cue: "Kamay sa poles, tuwid ang braso, mababa ang balakang. Sumandal hanggang sa sled na ang may bigat mo." },
      { title: "Isang tuwid na linya", cue: "Ulo, balakang at sakong sa likod sa iisang linya; patag ang likod at nakatingin sa lane." },
      { title: "Itulak ang tuhod", cue: "Maiikli at mabibilis na hakbang: itulak pabalik ang sahig at idaan ang tuhod sa ilalim ng balakang." },
      { title: "Lampasan ang linya", cue: "Manatiling mababa sa buong distansya at tumayo lang kapag nakalampas na ang sled sa linya." },
    ],
    watch: ["Pagtaas ng balakang, na ginagawang buhat ang tulak.", "Mahahaba at mabagal na hakbang na nagpapahinto sa sled."],
    strength: "Lakas ng binti",
  },
  "sled-pull": {
    steps: [
      { title: "Brace nang mababa", cue: "Magkaiba ang puwesto ng paa, nakabaluktot ang tuhod, mahigpit ang core; tuwid ang lubid mula sled hanggang kamay." },
      { title: "Umabot nang mahaba", cue: "Iabot ang isang kamay sa lubid habang hawak ng isa ang tensiyon sa balakang." },
      { title: "Hilahin sa balakang", cue: "Itulak pabalik ang siko at hilahin ang lubid hanggang balakang, saka umabot gamit ang kabilang kamay." },
      { title: "Umatras at ulitin", cue: "Kapag naubusan ng espasyo, umatras at itabi ang nahilang lubid." },
    ],
    watch: ["Pagtayo nang tuwid: manatiling mababa para magtulungan ang binti at likod.", "Pagkagusot ng lubid sa paa: ilayo ang tumpok sa daraanan mo."],
    strength: "Lakas ng likod at kapit",
  },
  "burpee-broad-jumps": {
    steps: [
      { title: "Dibdib sa sahig", cue: "Kamay sa sahig, paa paatras, at bumaba hanggang dumikit ang dibdib sa sahig." },
      { title: "Paa sa kamay", cue: "Itulak pataas at italon ang dalawang paa sa ilalim ng balakang, lumapag sa mababang squat." },
      { title: "Tumalon pasulong", cue: "Iduyan ang braso at tumalon pasulong gamit ang dalawang paa; sa balakang galing ang layo." },
      { title: "Lumapag nang malambot", cue: "Lumapag sa dalawang paa nang nakabaluktot ang tuhod, saka ilapag ang kamay para sa susunod na rep." },
    ],
    watch: ["Paglapag nang tuwid ang binti: ibaluktot ang tuhod para saluhin ang talon.", "Paglapag ng kamay nang malayo sa paa, na nagpapahaba sa susunod na rep."],
    strength: "Lakas ng binti at core",
  },
  rowing: {
    steps: [
      { title: "Ang catch", cue: "Patayo ang lulod, tuwid ang braso, bahagyang nakahilig pasulong mula sa balakang." },
      { title: "Binti muna", cue: "Itulak gamit ang paa habang tuwid ang braso at binti ang gumagawa." },
      { title: "Ang finish", cue: "Bahagyang sumandal pabalik at hilahin ang handle sa ibabang tadyang, lampas sa katawan ang siko." },
      { title: "Bumalik nang sunod-sunod", cue: "Braso palayo, katawan pasulong, saka ibaluktot ang tuhod at dumulas pabalik sa catch." },
    ],
    watch: ["Paghila gamit ang braso bago matapos ang binti.", "Pagbaluktot ng tuhod bago makalampas ang handle pabalik."],
    strength: "Lakas ng binti at likod",
  },
  "farmers-carry": {
    steps: [
      { title: "Hinge para bumuhat", cue: "Handles sa tabi ng paa: balakang paatras, patag ang likod, mahigpit na hawak at tumayo gamit ang binti." },
      { title: "Tumayo nang tuwid", cue: "Baba ang balikat, tadyang sa ibabaw ng balakang, tuwid ang braso sa tagiliran." },
      { title: "Maiikli at mabilis na hakbang", cue: "Maglakad nang maiikling hakbang, hindi gumagalaw ang handles at nakatingin sa harap." },
      { title: "Ibaba nang kontrolado", cue: "Huminto, mag-hinge gaya ng pagbuhat, at ilapag ang handles sa halip na ibagsak." },
    ],
    watch: ["Pagkiling sa isang tabi o pagtaas ng balikat.", "Pagbaluktot ng likod sa pagbuhat o paglapag ng handles."],
    strength: "Lakas ng kapit at core",
  },
  "sandbag-lunges": {
    steps: [
      { title: "Bag sa balikat", cue: "Ipatong ang bag sa itaas na likod, hawak ito ng kamay, nakataas ang dibdib." },
      { title: "Humakbang pasulong", cue: "Humakbang nang mahaba at ilapag nang patag ang paa sa harap, kasinlapad ng balakang mula sa paa sa likod." },
      { title: "Ibaba ang tuhod sa likod", cue: "Bumaba nang diretso hanggang dumikit sa sahig ang tuhod sa likod; halos patayo ang lulod sa harap." },
      { title: "Itulak pataas", cue: "Itulak gamit ang paa sa harap para tumayo, saka humakbang gamit ang kabilang binti." },
    ],
    watch: ["Pagbagsak papasok ng tuhod sa harap: panatilihin ito sa gitna ng paa.", "Pagyuko sa ilalim ng bag: panatilihing tuwid ang katawan."],
    strength: "Lakas ng isang binti",
  },
  "wall-balls": {
    steps: [
      { title: "Bola sa dibdib", cue: "Humarap sa pader nang isang braso ang layo, kasinlapad ng balikat ang paa, hawak ang bola sa dibdib." },
      { title: "Squat hanggang lalim", cue: "Umupo hanggang bumaba ang balakang sa ilalim ng tuhod, siko sa ilalim ng bola." },
      { title: "Itulak at ihagis", cue: "Tumayo nang malakas at gamitin ang tulak na iyon para ihagis ang bola sa target." },
      { title: "Saluhin at bumaba", cue: "Saluhin ang bola nang mataas at sabayan ito pababa sa susunod na squat." },
    ],
    watch: ["Paghagis gamit lang ang braso: ang binti ang nagpapalipad sa bola.", "Paghinto sa itaas sa pagitan ng reps: saluhin at diretso sa squat."],
    strength: "Lakas sa squat at balikat",
  },
};

/* ---------- Lingguhang training plan ---------- */
const REST: PlanDay = { kind: "rest", title: "Pahinga", detail: "Maglakad o mag-stretch nang magaan." };
const RECOVERY: PlanDay = { kind: "recovery", title: "Recovery", detail: "Sauna at ice bath, o buong araw na pahinga." };

export const WEEKLY_PLAN: { levels: PlanLevel[]; kinds: Record<PlanKind, string> } = {
  levels: [
    {
      id: "starter", label: "Starter", summary: "Dalawang klase at isang magaan na session: para sa unang buwan mo.",
      days: [
        { kind: "class", title: "Klase ng {station}", detail: "Alamin ang mga hakbang, saka isang magaan na unang block." },
        REST,
        { kind: "mobility", title: "Mobility", detail: "20 minuto para sa balakang, likod at balikat." },
        { kind: "class", title: "Klase ng {station}", detail: "Ang main sets sa tuloy-tuloy na effort." },
        REST,
        { kind: "cardio", title: "Magaang cardio", detail: "30 minuto sa bilis na kaya mo pang makipag-usap." },
        RECOVERY,
      ],
    },
    {
      id: "regular", label: "Regular", summary: "Tatlong klase at isang strength day: para sa tuloy-tuloy na pag-usad.",
      days: [
        { kind: "class", title: "Klase ng {station}", detail: "Technique, saka ang main sets." },
        { kind: "strength", title: "{strength}", detail: "Gym session na sumusuporta sa station." },
        { kind: "cardio", title: "Magaang cardio", detail: "30 hanggang 40 minuto sa bilis na kaya mong makipag-usap." },
        { kind: "class", title: "Klase ng {station}", detail: "Intervals sa mas mabigat na effort." },
        REST,
        { kind: "class", title: "Isa pang station class", detail: "Ipares ang station na ito sa isa pa." },
        RECOVERY,
      ],
    },
    {
      id: "race", label: "Race prep", summary: "Tatlong klase at dalawang training day: para sa mga linggo bago ang race.",
      days: [
        { kind: "class", title: "Klase ng {station}", detail: "Technique at race-pace sets." },
        { kind: "cardio", title: "Run intervals", detail: "Maiikling ulit sa race pace na may buong pahinga." },
        { kind: "strength", title: "{strength}", detail: "Mas mabibigat na set, mas kaunting reps." },
        { kind: "class", title: "Klase ng {station}", detail: "Mas mahahabang set, mas maiikling pahinga." },
        { kind: "mobility", title: "Mobility", detail: "20 minuto, saka magaang jog." },
        { kind: "class", title: "Station circuit", detail: "Takbo sa pagitan ng mga station sa race effort." },
        RECOVERY,
      ],
    },
  ],
  kinds: { class: "Klase sa BaseCamp", strength: "Strength", cardio: "Cardio", mobility: "Mobility", recovery: "Recovery", rest: "Pahinga" },
};

/* ---------- Kung saan ginaganap ang bawat klase ---------- */
export const CLASS_SPACE: Record<string, ClassSpace> = {
  "skierg-conditioning": { room: "gym", kit: "4 SkiErg sa cardio line" },
  "sled-push": { room: "crossfit", kit: "4 competition sled at custom na 25 m push track" },
  "sled-pull": { room: "crossfit", kit: "4 competition sled na may pull rope" },
  "burpee-broad-jumps": { room: "crossfit", kit: "Walang equipment: ang bukas na sahig ng functional area" },
  rowing: { room: "gym", kit: "8 Concept2 RowErg" },
  "farmers-carry": { room: "crossfit", kit: "4 pares ng farmers-carry handles" },
  "sandbag-lunges": { room: "crossfit", kit: "8 sandbag (10, 20 at 30 kg)" },
  "wall-balls": { room: "crossfit", kit: "20 wall ball (6 hanggang 14 kg)" },
};

export const CLASS_SPACE_COMMON = {
  changing: "Lockers at showers sa unang palapag, mula sa pagbubukas.",
  after: "Sauna at ice bath, mula sa pagbubukas.",
};
