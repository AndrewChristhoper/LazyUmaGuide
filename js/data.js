// Umamusume: Pretty Derby (Global - Dec 2026 / 2nd Anniversary)
// Grandmasters: Legacies Immortal — Universal Career Planner Data

window.GM_DATA = {
  scenario: {
    name: "Grandmasters: Legacies Immortal",
    statCaps: { spd: 1500, sta: 1400, pow: 1500, gut: 1300, wit: 1300 },
    goddesses: {
      blue: {
        name: "Godolphin Barb",
        color: "Blue",
        wisdom: "Wisdom of the Sea",
        effect: "Guaranteed skill hints from every Support Card on the chosen training + large Bond boost.",
        when: "Junior Year (Turns 3–18) & early Classic to hit Orange Bond (80+) fast and farm skill hints."
      },
      yellow: {
        name: "Byerley Turk",
        color: "Yellow",
        wisdom: "Wisdom of the Earth",
        effect: "Forces ALL Support Cards on the chosen training to trigger Rainbow Training regardless of bond or type.",
        when: "Summer Camp (Jul–Aug) & stacked Level 5 facilities for massive stat explosions."
      },
      red: {
        name: "Darley Arabian",
        color: "Red",
        wisdom: "Wisdom of the Sun",
        effect: "+50 Energy, Mood -> Great, all facilities Level 6 (1 turn), and +35% Race Bonus.",
        when: "Late Dec year-end races (GUR / WBC / SWBC) or to replace Rest after Summer Camp."
      }
    }
  },

  // Global-available Support Cards (Dec 2026 / 2nd Anniversary)
  supportCards: {
    scenario: [
      { id: "progenitors", name: "[Progenitors and Guides] Three Goddesses", rarity: "SSR", type: "Group", raceBonus: 10, note: "Mandatory Scenario Link (even at 0LB). Grants selectable Insight Fragments to fix Slot #1/#5." }
    ],
    speed: [
      { id: "kitasan_spd", name: "[Fire at My Heels] Kitasan Black", rarity: "SSR", type: "Speed", raceBonus: 5, note: "BiS Speed staple: high specialty priority + Professor of Curvature." },
      { id: "pocket_spd", name: "[The Will to Overtake] Jungle Pocket", rarity: "SSR", type: "Speed", raceBonus: 10, note: "Top-tier Speed/Power stat stick with strong 10% Race Bonus." },
      { id: "laurel_spd", name: "[To Winds Untraveled] Sakura Laurel", rarity: "SSR", type: "Speed", raceBonus: 10, note: "Elite Speed card for Medium/Long builds." },
      { id: "biko_spd", name: "[Fondente Smile] Biko Pegasus", rarity: "SSR", type: "Speed", raceBonus: 5, note: "Explosive early-game bond & raw Speed training." },
      { id: "tachyon_spd", name: "[Q!=0] Agnes Tachyon", rarity: "SSR", type: "Speed", raceBonus: 10, note: "Strong Medium/Pace skills & Training Effectiveness." },
      { id: "maru_spd", name: "[Roaring Summer] Maruzensky", rarity: "SSR", type: "Speed", raceBonus: 5, note: "Best for Front Runners (Top Runner / early lead skills)." },
      { id: "tosho_sr", name: "[Wonderful ☆ Mistake] Sweep Tosho", rarity: "SR", type: "Speed", raceBonus: 5, note: "Best budget MLB SR Speed card (Charming/Training Eff)." }
    ],
    wit: [
      { id: "ramonu_wit", name: "[Hold Aloft the Blazing Torch] Mejiro Ramonu", rarity: "SSR", type: "Wit", raceBonus: 10, note: "Premier Wit SSR: huge Training Effectiveness + 10% Race Bonus + elite velocity skills." },
      { id: "cb_wit", name: "[Clear Bliss] Mr. C.B.", rarity: "SSR", type: "Wit", raceBonus: 10, note: "Top-tier Wit SSR, especially for End Closers / Long." },
      { id: "fine_wit", name: "[Gratitude] Fine Motion", rarity: "SSR", type: "Wit", raceBonus: 10, note: "Classic reliable Wit SSR with Speed Star (Pace Chaser)." },
      { id: "tachyon_wit", name: "[Trial] Agnes Tachyon", rarity: "SR", type: "Wit", raceBonus: 5, note: "Top budget MLB SR Wit card." },
      { id: "marvelous_sr", name: "[Marvelous ☆ Time] Marvelous Sunday", rarity: "SR", type: "Wit", raceBonus: 5, note: "Great F2P/MLB SR Wit option with Tail Held High." }
    ],
    stamina: [
      { id: "creek_sta", name: "[Piece of Mind] Super Creek", rarity: "SSR", type: "Stamina", raceBonus: 5, note: "BiS Stamina for Swinging Maestro (universal gold recovery)." },
      { id: "cafe_sta", name: "[Shadowed] Manhattan Cafe", rarity: "SSR", type: "Stamina", raceBonus: 5, note: "Strong Long-distance Stamina alternative." },
      { id: "mcqueen_sta", name: "[The Proud Queen] Mejiro McQueen", rarity: "SSR", type: "Stamina", raceBonus: 5, note: "F2P Club/Story SSR option for Cooldown / Stamina." }
    ],
    power: [
      { id: "vodka_pow", name: "[Wild Rider] Vodka", rarity: "SSR", type: "Power", raceBonus: 5, note: "Strong Mile/Late Surger Power card (Breath of Fresh Air)." },
      { id: "dober_pow", name: "[Warmth] Mejiro Dober", rarity: "SSR", type: "Power", raceBonus: 10, note: "Good Power + Race Bonus for Backliners." },
      { id: "bourbon_pow", name: "[Mission] Mihono Bourbon", rarity: "SSR", type: "Power", raceBonus: 5, note: "Front Runner / Dirt Power option." }
    ],
    guts: [
      { id: "zephyr_gut", name: "[Outrunning Misfortune] Yamanin Zephyr", rarity: "SSR", type: "Guts", raceBonus: 10, note: "Top Sprint/Mile Guts card." },
      { id: "urara_gut", name: "[Urara's Day Off!] Haru Urara", rarity: "SSR", type: "Guts", raceBonus: 5, note: "F2P Friend-Shop MLB SSR Guts stat stick." },
      { id: "ines_gut", name: "[Running on Empty] Ines Fujin", rarity: "SSR", type: "Guts", raceBonus: 5, note: "Strong Front/Mile Guts option." }
    ]
  },

  // Standard 24 half-month slots per year
  halfMonths: [
    "Early Jan", "Late Jan", "Early Feb", "Late Feb",
    "Early Mar", "Late Mar", "Early Apr", "Late Apr",
    "Early May", "Late May", "Early Jun", "Late Jun",
    "Early Jul", "Late Jul", "Early Aug", "Late Aug",
    "Early Sep", "Late Sep", "Early Oct", "Late Oct",
    "Early Nov", "Late Nov", "Early Dec", "Late Dec"
  ],

  // Optional G1/G2 races players can schedule on the calendar
  optionalRaces: [
    { id: "hanshin_jf", name: "Hanshin JF", grade: "G1", surface: "Turf", dist: "Mile", year: "Junior", slot: "Early Dec", fans: "6,500" },
    { id: "asahi_fs", name: "Asahi Hai FS", grade: "G1", surface: "Turf", dist: "Mile", year: "Junior", slot: "Early Dec", fans: "7,000" },
    { id: "hopeful", name: "Hopeful Stakes", grade: "G1", surface: "Turf", dist: "Medium", year: "Junior", slot: "Late Dec", fans: "7,000" },
    { id: "zennippon", name: "Zen-Nippon J.Y.", grade: "G1", surface: "Dirt", dist: "Mile", year: "Junior", slot: "Late Dec", fans: "4,200" },

    { id: "satsuki", name: "Satsuki Sho", grade: "G1", surface: "Turf", dist: "Medium", year: "Classic", slot: "Early Apr", fans: "15,000" },
    { id: "oka_sho", name: "Oka Sho", grade: "G1", surface: "Turf", dist: "Mile", year: "Classic", slot: "Early Apr", fans: "13,000" },
    { id: "nhk_mile", name: "NHK Mile Cup", grade: "G1", surface: "Turf", dist: "Mile", year: "Classic", slot: "Early May", fans: "13,000" },
    { id: "oaks", name: "Japanese Oaks", grade: "G1", surface: "Turf", dist: "Medium", year: "Classic", slot: "Late May", fans: "14,000" },
    { id: "derby", name: "Tokyo Yushun (Derby)", grade: "G1", surface: "Turf", dist: "Medium", year: "Classic", slot: "Late May", fans: "20,000" },
    { id: "yasuda_cl", name: "Yasuda Kinen", grade: "G1", surface: "Turf", dist: "Mile", year: "Classic", slot: "Early Jun", fans: "13,000" },
    { id: "jdd", name: "Japan Dirt Derby", grade: "G1", surface: "Dirt", dist: "Medium", year: "Classic", slot: "Early Jul", fans: "6,000" },
    { id: "sprinters_cl", name: "Sprinters Stakes", grade: "G1", surface: "Turf", dist: "Sprint", year: "Classic", slot: "Late Sep", fans: "13,000" },
    { id: "shuka_sho", name: "Shuka Sho", grade: "G1", surface: "Turf", dist: "Medium", year: "Classic", slot: "Late Oct", fans: "10,000" },
    { id: "kikuka", name: "Kikuka Sho", grade: "G1", surface: "Turf", dist: "Long", year: "Classic", slot: "Late Oct", fans: "15,000" },
    { id: "jbc_cl", name: "JBC Classic", grade: "G1", surface: "Dirt", dist: "Medium", year: "Classic", slot: "Early Nov", fans: "8,000" },
    { id: "mile_cs_cl", name: "Mile Championship", grade: "G1", surface: "Turf", dist: "Mile", year: "Classic", slot: "Late Nov", fans: "13,000" },
    { id: "champions_cl", name: "Champions Cup", grade: "G1", surface: "Dirt", dist: "Mile", year: "Classic", slot: "Early Dec", fans: "10,000" },
    { id: "arima_cl", name: "Arima Kinen", grade: "G1", surface: "Turf", dist: "Long", year: "Classic", slot: "Late Dec", fans: "30,000" },
    { id: "daishoten_cl", name: "Tokyo Daishoten", grade: "G1", surface: "Dirt", dist: "Medium", year: "Classic", slot: "Late Dec", fans: "8,000" },

    { id: "kawasaki_sr", name: "Kawasaki Kinen", grade: "G1", surface: "Dirt", dist: "Medium", year: "Senior", slot: "Late Jan", fans: "6,000" },
    { id: "february_sr", name: "February Stakes", grade: "G1", surface: "Dirt", dist: "Mile", year: "Senior", slot: "Late Feb", fans: "10,000" },
    { id: "takamatsunomiya", name: "Takamatsunomiya Kinen", grade: "G1", surface: "Turf", dist: "Sprint", year: "Senior", slot: "Late Mar", fans: "13,000" },
    { id: "osaka_hai", name: "Osaka Hai", grade: "G1", surface: "Turf", dist: "Medium", year: "Senior", slot: "Late Mar", fans: "13,500" },
    { id: "tenno_spr", name: "Tenno Sho (Spring)", grade: "G1", surface: "Turf", dist: "Long", year: "Senior", slot: "Late Apr", fans: "15,000" },
    { id: "victoria_mile", name: "Victoria Mile", grade: "G1", surface: "Turf", dist: "Mile", year: "Senior", slot: "Early May", fans: "10,500" },
    { id: "yasuda_sr", name: "Yasuda Kinen", grade: "G1", surface: "Turf", dist: "Mile", year: "Senior", slot: "Early Jun", fans: "13,000" },
    { id: "takarazuka_sr", name: "Takarazuka Kinen", grade: "G1", surface: "Turf", dist: "Medium", year: "Senior", slot: "Late Jun", fans: "15,000" },
    { id: "teio_sho_sr", name: "Teio Sho", grade: "G1", surface: "Dirt", dist: "Medium", year: "Senior", slot: "Late Jun", fans: "6,000" },
    { id: "sprinters_sr", name: "Sprinters Stakes", grade: "G1", surface: "Turf", dist: "Sprint", year: "Senior", slot: "Late Sep", fans: "13,000" },
    { id: "tenno_aut", name: "Tenno Sho (Autumn)", grade: "G1", surface: "Turf", dist: "Medium", year: "Senior", slot: "Late Oct", fans: "15,000" },
    { id: "jbc_sr", name: "JBC Classic", grade: "G1", surface: "Dirt", dist: "Medium", year: "Senior", slot: "Early Nov", fans: "8,000" },
    { id: "japan_cup", name: "Japan Cup", grade: "G1", surface: "Turf", dist: "Medium", year: "Senior", slot: "Late Nov", fans: "30,000" },
    { id: "champions_sr", name: "Champions Cup", grade: "G1", surface: "Dirt", dist: "Mile", year: "Senior", slot: "Early Dec", fans: "10,000" },
    { id: "arima_sr", name: "Arima Kinen", grade: "G1", surface: "Turf", dist: "Long", year: "Senior", slot: "Late Dec", fans: "30,000" }
  ],

  // Best optional (non-goal) races per distance/surface category for extra Fans & Skill Points
  bestOptionalByCategory: {
    Sprint: [
      { raceId: "asahi_fs", reason: "High Junior fans (7k) to clear early fan thresholds + G1 SP." },
      { raceId: "takamatsunomiya", reason: "Premier Senior Sprint G1 (13k fans); safe Spring SP turn." },
      { raceId: "sprinters_cl", reason: "Classic Sprint G1 (13k fans) right after Summer Camp." },
      { raceId: "sprinters_sr", reason: "Senior Sprint G1 (13k fans) for easy endgame SP." }
    ],
    Mile: [
      { raceId: "asahi_fs", reason: "Top Junior Mile G1 (7k fans) for early fan goals + SP." },
      { raceId: "nhk_mile", reason: "Classic Mile G1 (13k fans) with clean spring timing." },
      { raceId: "yasuda_cl", reason: "Classic Early Jun Mile G1 (13k fans) right before Camp rest." },
      { raceId: "victoria_mile", reason: "Senior Early May Mile G1 (10.5k fans) for extra SP." },
      { raceId: "yasuda_sr", reason: "Senior Early Jun Mile G1 (13k fans) before Final Camp." },
      { raceId: "mile_cs_cl", reason: "Classic Late Nov Mile G1 (13k fans) for Autumn SP." }
    ],
    Medium: [
      { raceId: "hopeful", reason: "Best Junior Turf G1 (7k fans) + syncs with GUR Late Dec." },
      { raceId: "satsuki", reason: "Classic Early Apr G1 (15k fans); great SP + Triple Crown path." },
      { raceId: "derby", reason: "Massive Classic G1 (20k fans) in Late May before Camp prep." },
      { raceId: "osaka_hai", reason: "Senior Late Mar G1 (13.5k fans) to clear G1 fan/win checks." },
      { raceId: "takarazuka_sr", reason: "Senior Late Jun G1 (15k fans) right before Senior Summer Camp." },
      { raceId: "tenno_aut", reason: "Senior Late Oct G1 (15k fans) for Autumn SP spike." },
      { raceId: "japan_cup", reason: "Huge Senior G1 (30k fans) in Late Nov for SP & Fan Rank." }
    ],
    Long: [
      { raceId: "hopeful", reason: "Best Junior G1 (7k fans) to build early fan count." },
      { raceId: "derby", reason: "Classic Late May G1 (20k fans) — huge fan jump." },
      { raceId: "kikuka", reason: "Classic Late Oct G1 (15k fans) — core Long G1." },
      { raceId: "arima_cl", reason: "Massive Classic Late Dec G1 (30k fans) + WBC Red Wisdom." },
      { raceId: "tenno_spr", reason: "Senior Late Apr G1 (15k fans) if Stamina is 800+." },
      { raceId: "japan_cup", reason: "Senior Late Nov G1 (30k fans) for huge endgame SP." },
      { raceId: "arima_sr", reason: "Senior Late Dec G1 (30k fans) + SWBC Red Wisdom." }
    ],
    Dirt: [
      { raceId: "zennippon", reason: "Best Junior Dirt G1 (4.2k fans) in Late Dec." },
      { raceId: "jbc_cl", reason: "Classic Early Nov Dirt G1 (8k fans)." },
      { raceId: "champions_cl", reason: "Classic Early Dec Dirt G1 (10k fans)." },
      { raceId: "daishoten_cl", reason: "Classic Late Dec Dirt G1 (8k fans) + WBC Red Wisdom." },
      { raceId: "kawasaki_sr", reason: "Senior Late Jan Dirt G1 (6k fans)." },
      { raceId: "february_sr", reason: "Senior Late Feb Dirt G1 (10k fans)." },
      { raceId: "teio_sho_sr", reason: "Senior Late Jun Dirt G1 (6k fans) before Camp." },
      { raceId: "champions_sr", reason: "Senior Early Dec Dirt G1 (10k fans)." }
    ]
  },

  // Distance-based stat benchmarks (Grandmasters)
  benchmarks: {
    Sprint: { spd: "1450–1500", sta: "450–550", pow: "1200–1350", gut: "800–1000", wit: "1100–1250", note: "No gold recovery needed; stack Speed, Power, Guts & Wit." },
    Mile: { spd: "1450–1500", sta: "600–750", pow: "1150–1300", gut: "700–900", wit: "1100–1300", note: "1 white recovery optional; high Wit + acceleration uniques win." },
    Medium: { spd: "1400–1500", sta: "800–950", pow: "1100–1250", gut: "600–800", wit: "1100–1250", note: "1 Gold recovery (or 2–3 whites) recommended for 2200–2400m." },
    Long: { spd: "1350–1500", sta: "1050–1250", pow: "950–1150", gut: "600–750", wit: "1000–1200", note: "2 Gold recoveries (e.g. Swinging Maestro + Cooldown/Gourmand) for 3000m+." },
    Dirt: { spd: "1450–1500", sta: "650–800", pow: "1200–1350", gut: "700–900", wit: "1100–1250", note: "Most Dirt G1s are 1600–2100m; Power & Mile/Medium skills dominate." }
  },

  // Global Trainees Roster
  horses: [
    {
      id: "oguri_xmas",
      name: "Oguri Cap (Christmas)",
      subtitle: "Ashen Miracle / CliOguri",
      surface: "Turf",
      distances: ["Medium", "Mile"],
      defaultDistance: "Medium",
      style: "Pace Chaser",
      growth: { spd: 15, sta: 15, pow: 0, gut: 0, wit: 0 },
      uniqueSkill: "Festive Miracle — Triggers after 3 recovery skills activate; massive late-race speed + accel.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "pocket_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["creek_sta"],
        altNote: "Swap Super Creek for a 3rd Speed (Biko/Sweep Tosho SR) in Mile, or swap Wit for Agnes Tachyon SR / Marvelous Sunday SR."
      },
      parents: {
        blues: "9★ Power + 9★ Stamina (or 6★ Stamina / 12★ Power for Mile)",
        reds: "Medium (to reach S-rank) or Mile for Mile CM",
        uniques: ["Maruzensky (Red Shift / LP1211-M)", "Mejiro Dober / El Condor Pasa (Alt)"],
        whites: ["Triple 7s", "Corner Recovery ○", "Straightaway Recovery", "Medium/Pace Corners"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (1600m)" },
        { year: "Junior", slot: "Late Dec", race: "Fan Goal (3,000+)", req: "3,000+ Fans" },
        { year: "Classic", slot: "Early May", race: "NHK Mile Cup", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late Nov", race: "Mile Championship", req: "G1 • Top 3" },
        { year: "Classic", slot: "Late Dec", race: "Arima Kinen", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Jun", race: "2x G1 Top 3 Goal", req: "Place 3rd+ in 2 G1s" },
        { year: "Senior", slot: "Late Oct", race: "Tenno Sho (Autumn)", req: "G1 • 1st" },
        { year: "Senior", slot: "Late Dec", race: "Arima Kinen", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Early Dec" },
        { year: "Senior", slot: "Late Mar" },
        { year: "Senior", slot: "Early Jun" }
      ],
      skills: {
        core: ["Triple 7s (Mandatory 777m trigger)", "Gourmand / Swinging Maestro (Gold Recovery)", "Corner Recovery ○ / Straightaway Recovery (3rd heal)"],
        accel: ["Red Shift / LP1211-M (Inherited)", "Head-On / Straight Descent (Pace)"],
        velocity: ["Professor of Curvature", "Pace Chaser Corners ○", "Medium Corners ○ / Mile Corners ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)", "Sun's Blessing / Wisdom of the Sun"]
      }
    },
    {
      id: "mr_cb",
      name: "Mr. C.B.",
      subtitle: "Clear Bliss (2nd Anniversary)",
      surface: "Turf",
      distances: ["Medium", "Long"],
      defaultDistance: "Medium",
      style: "End Closer",
      growth: { spd: 10, sta: 10, pow: 0, gut: 0, wit: 10 },
      uniqueSkill: "Lyrical Journey — Mid-race velocity boost from back positions; pairs with native Encroaching Shadow.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "laurel_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["creek_sta"],
        altNote: "A Mr. C.B. trainee can't use the Mr. C.B. Wit SSR, so this deck runs Fine Motion SSR instead. Agnes Tachyon SR is the budget swap."
      },
      parents: {
        blues: "9★ Power + 9★ Stamina",
        reds: "Medium or Long (aim for S-rank)",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "Mejiro Dober (Final Corner accel)"],
        whites: ["Straightaway Spurt", "End Closer Corners/Straights", "Non-Standard Distance"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (1800m)" },
        { year: "Classic", slot: "Early Mar", race: "Fan Goal (5,000+)", req: "5,000+ Fans" },
        { year: "Classic", slot: "Early Apr", race: "Satsuki Sho", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late May", race: "Tokyo Yushun (Derby)", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late Oct", race: "Kikuka Sho", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Oct", race: "Tenno Sho (Autumn)", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Nov", race: "Japan Cup", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Dec", race: "Arima Kinen", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Late Dec" },
        { year: "Senior", slot: "Late Mar" }
      ],
      skills: {
        core: ["Encroaching Shadow (Native Gold Accel)", "Swinging Maestro (for Long/Arima)", "Straightaway Spurt"],
        accel: ["Let's Pump Some Iron! (Inherited)", "Mejiro Dober Unique (Inherited)"],
        velocity: ["Professor of Curvature", "End Closer Corners ○", "Uma Stan / Slipstream"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)", "Wisdom of the Sun"]
      }
    },
    {
      id: "kitasan_black",
      name: "Kitasan Black",
      subtitle: "Festival / Front Runner Staple",
      surface: "Turf",
      distances: ["Medium", "Long"],
      defaultDistance: "Long",
      style: "Front Runner",
      growth: { spd: 20, sta: 0, pow: 0, gut: 10, wit: 0 },
      uniqueSkill: "Kitasan's Shout — Strong late-race corner speed + accel when leading.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["maru_spd", "pocket_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["creek_sta"],
        altNote: "Cannot use Kitasan Black Speed SSR on trainee Kitasan; use Maruzensky SSR + Jungle Pocket / Sakura Laurel / Biko Pegasus."
      },
      parents: {
        blues: "9★ Stamina + 9★ Power (0% Stamina growth)",
        reds: "Long or Medium (S-rank)",
        uniques: ["Seiun Sky (Angling x Scheming)", "Maruzensky (Red Shift)"],
        whites: ["Groundwork", "Focus / Concentration", "Front Runner Savvy", "Early Lead"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (2000m)" },
        { year: "Classic", slot: "Late Mar", race: "Fan Goal (5,000+)", req: "5,000+ Fans" },
        { year: "Classic", slot: "Early Apr", race: "Satsuki Sho", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late May", race: "Tokyo Yushun (Derby)", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late Oct", race: "Kikuka Sho", req: "G1 • Top 3" },
        { year: "Classic", slot: "Late Dec", race: "Arima Kinen", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Apr", race: "Tenno Sho (Spring)", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Jun", race: "Takarazuka Kinen", req: "G1 • 1st" },
        { year: "Senior", slot: "Late Dec", race: "Arima Kinen", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Late Dec" },
        { year: "Senior", slot: "Late Oct" }
      ],
      skills: {
        core: ["Groundwork + 3 Early Triggers (e.g. Focus, Firm Conditions, Front Savvy)", "Swinging Maestro"],
        accel: ["Angling x Scheming (Seiun Sky Inherit)", "Top Runner / Taking the Lead"],
        velocity: ["Front Runner Corners ○", "Long/Medium Corners ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "gold_ship",
      name: "Gold Ship",
      subtitle: "Long-Distance End Closer Queen",
      surface: "Turf",
      distances: ["Long", "Medium"],
      defaultDistance: "Long",
      style: "End Closer",
      growth: { spd: 0, sta: 20, pow: 10, gut: 0, wit: 0 },
      uniqueSkill: "Anchors Aweigh! — Sustained mid-to-late-race surge from the back.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "laurel_spd"],
        wit: ["ramonu_wit", "cb_wit"],
        flex: ["creek_sta"],
        altNote: "With +20% Stamina growth, you can drop Super Creek for a 3rd Speed card if inheriting 2 gold/white recoveries."
      },
      parents: {
        blues: "9★ Speed + 9★ Power (0% Speed growth)",
        reds: "Long (S-rank) + End Closer",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "Narita Taishin / Symboli Rudolf"],
        whites: ["Straightaway Spurt", "End Closer Corners ○", "Long Corners ○"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (2000m)" },
        { year: "Junior", slot: "Late Dec", race: "Hopeful Stakes", req: "G1 • Top 5" },
        { year: "Classic", slot: "Early Apr", race: "Satsuki Sho", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late Oct", race: "Kikuka Sho", req: "G1 • Top 3" },
        { year: "Classic", slot: "Late Dec", race: "Arima Kinen", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Apr", race: "Tenno Sho (Spring)", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Jun", race: "Takarazuka Kinen", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Classic", slot: "Late May" },
        { year: "Senior", slot: "Late Oct" },
        { year: "Senior", slot: "Late Dec" }
      ],
      skills: {
        core: ["Swinging Maestro", "Go-Home Specialist (Native Gold Recovery)", "Straightaway Spurt"],
        accel: ["Let's Pump Some Iron! (Inherited)", "No Stopping Me!"],
        velocity: ["Professor of Curvature", "End Closer Corners/Straights ○", "Uma Stan"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "taiki_shuttle",
      name: "Taiki Shuttle",
      subtitle: "Sprint / Mile Dominator",
      surface: "Turf",
      distances: ["Mile", "Sprint"],
      defaultDistance: "Mile",
      style: "Pace Chaser",
      growth: { spd: 20, sta: 0, pow: 0, gut: 0, wit: 10 },
      uniqueSkill: "Shooting for Victory! — Elite final-corner acceleration in Mile & Sprint.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "biko_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["zephyr_gut"],
        altNote: "Swap Yamanin Zephyr (Guts) for Vodka (Power) or Haru Urara (F2P SSR Guts) or Sweep Tosho (3rd Speed)."
      },
      parents: {
        blues: "9★ Power + 9★ Stamina (or 6★ Sta / 12★ Pow)",
        reds: "Mile or Sprint (S-rank)",
        uniques: ["Maruzensky (Red Shift)", "Nishino Flower (Tsubomi / Flower)"],
        whites: ["Mile/Sprint Corners ○", "Up-Tempo", "Head-On", "Groundwork (if Front)"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (Dirt 1600m)" },
        { year: "Classic", slot: "Early Jan", race: "Shinzan Kinen", req: "G3 • Top 5" },
        { year: "Classic", slot: "Early May", race: "NHK Mile Cup", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late Jun", race: "Unicorn Stakes", req: "G3 • Top 3" },
        { year: "Classic", slot: "Late Nov", race: "Mile Championship", req: "G1 • 1st" },
        { year: "Senior", slot: "Early Jun", race: "Yasuda Kinen", req: "G1 • 1st" },
        { year: "Senior", slot: "Late Nov", race: "Mile Championship", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Early Dec" },
        { year: "Senior", slot: "Early May" }
      ],
      skills: {
        core: ["Mile Maven / Shifting Gears", "Pace Chaser Corners ○", "Professor of Curvature"],
        accel: ["Red Shift (Inherited)", "Nishino Flower Unique (Inherited)"],
        velocity: ["Tail Held High", "Playtime's Over!", "Speed Star (Fine Motion)"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "maru_swim",
      name: "Maruzensky (Swimsuit)",
      subtitle: "Mile / Medium Front Runner",
      surface: "Turf",
      distances: ["Mile", "Medium"],
      defaultDistance: "Mile",
      style: "Front Runner",
      growth: { spd: 15, sta: 0, pow: 0, gut: 0, wit: 15 },
      uniqueSkill: "Goo-Goo-Goo! — Mid-race lead-securing velocity + built-in heal synergy.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "pocket_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["zephyr_gut"],
        altNote: "Cannot run Maruzensky Speed SSR on Swimsuit Maruzensky; use Kitasan + Jungle Pocket / Biko Pegasus."
      },
      parents: {
        blues: "9★ Power + 9★ Stamina",
        reds: "Mile or Medium (S-rank)",
        uniques: ["Seiun Sky (Angling x Scheming — Mandatory)", "El Condor Pasa / Smart Falcon"],
        whites: ["Groundwork", "Focus / Concentration", "Firm Conditions", "Front Runner Corners"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (1600m)" },
        { year: "Junior", slot: "Early Dec", race: "Asahi Hai FS", req: "G1 • Top 5" },
        { year: "Classic", slot: "Early Apr", race: "Satsuki Sho", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late May", race: "Tokyo Yushun (Derby)", req: "G1 • Top 5" },
        { year: "Classic", slot: "Early Nov", race: "Arima / Autumn Path", req: "Classic G1 Milestone" },
        { year: "Senior", slot: "Late Mar", race: "Osaka Hai", req: "G1 • Top 3" },
        { year: "Senior", slot: "Early Jun", race: "Yasuda Kinen", req: "G1 • 1st" },
        { year: "Senior", slot: "Late Oct", race: "Tenno Sho (Autumn)", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Classic", slot: "Late Nov" },
        { year: "Senior", slot: "Late Jun" }
      ],
      skills: {
        core: ["Groundwork + 3 Early Triggers", "Concentration / Focus"],
        accel: ["Angling x Scheming (Seiun Sky Inherit)", "Final Push"],
        velocity: ["Professor of Curvature", "Front Runner Corners ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "curren_chan",
      name: "Curren Chan",
      subtitle: "Pure Sprint Specialist",
      surface: "Turf",
      distances: ["Sprint"],
      defaultDistance: "Sprint",
      style: "Pace Chaser",
      growth: { spd: 10, sta: 0, pow: 20, gut: 0, wit: 0 },
      uniqueSkill: "#Cute — Strong mid-to-late overtaking burst in 1200m Sprints.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "biko_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["zephyr_gut"],
        altNote: "+20% Power growth means no Power card needed; Guts or a 3rd Speed card caps Speed/Power effortlessly."
      },
      parents: {
        blues: "9★ Speed + 9★ Power (or Stamina to hit 450+)",
        reds: "Sprint (S-rank)",
        uniques: ["Nishino Flower", "Taiki Shuttle (Shooting for Victory!)"],
        whites: ["Sprint Corners/Straights ○", "Stunning Beat", "Up-Tempo"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (1200m)" },
        { year: "Junior", slot: "Early Dec", race: "Fan Goal (3,000+)", req: "3,000+ Fans" },
        { year: "Classic", slot: "Early Mar", race: "Fillies' Revue", req: "G2 • Top 5" },
        { year: "Classic", slot: "Late May", race: "Aoi Stakes", req: "OP • Top 3" },
        { year: "Classic", slot: "Late Sep", race: "Sprinters Stakes", req: "G1 • Top 3" },
        { year: "Classic", slot: "Late Dec", race: "Fan Goal (20,000+)", req: "20,000+ Fans" },
        { year: "Senior", slot: "Late Mar", race: "Takamatsunomiya Kinen", req: "G1 • 1st" },
        { year: "Senior", slot: "Early Sep", race: "Centaur Stakes", req: "G2 • Top 3" },
        { year: "Senior", slot: "Late Sep", race: "Sprinters Stakes", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Early Dec" },
        { year: "Classic", slot: "Early May" }
      ],
      skills: {
        core: ["Sprint Corners/Straights ○", "Speed Star (Fine Motion)"],
        accel: ["Nishino Flower Unique (Inherited)", "Taiki Shuttle Unique (Inherited)"],
        velocity: ["Professor of Curvature", "Tail Held High", "Playtime's Over!"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "smart_falcon",
      name: "Smart Falcon",
      subtitle: "Dirt / Front Runner Ace",
      surface: "Dirt",
      distances: ["Dirt", "Mile", "Medium"],
      defaultDistance: "Dirt",
      style: "Front Runner",
      growth: { spd: 20, sta: 0, pow: 10, gut: 0, wit: 0 },
      uniqueSkill: "SPARKLE — Early-to-mid-race lead lock on straightaways.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "maru_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["bourbon_pow"],
        altNote: "Swap Mihono Bourbon Power for Yamanin Zephyr (Guts) or Haru Urara SSR if Power is already 1200+."
      },
      parents: {
        blues: "9★ Stamina + 9★ Power",
        reds: "Dirt / Mile (S-rank) — optional Turf sparks if running Satsuki Sho seriously",
        uniques: ["Seiun Sky (Angling x Scheming)", "El Condor Pasa (for Dirt Mile)"],
        whites: ["Groundwork", "Focus / Concentration", "Dirt Corners ○", "Front Runner Corners ○"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (Dirt 1600m)" },
        { year: "Classic", slot: "Early Jan", race: "2x Pre-OP+ 1st Goal", req: "Win 2 Pre-OP+ Races" },
        { year: "Classic", slot: "Early Apr", race: "Satsuki Sho", req: "G1 • Participate (Turf)" },
        { year: "Classic", slot: "Late Jun", race: "Teio Sho", req: "G1 • Top 3 (Dirt)" },
        { year: "Classic", slot: "Early Nov", race: "JBC Classic", req: "G1 • 1st (Dirt)" },
        { year: "Classic", slot: "Late Dec", race: "Tokyo Daishoten", req: "G1 • 1st (Dirt)" },
        { year: "Senior", slot: "Late Jan", race: "Kawasaki Kinen", req: "G1 • 1st (Dirt)" },
        { year: "Senior", slot: "Late Jun", race: "Teio Sho", req: "G1 • 1st (Dirt)" },
        { year: "Senior", slot: "Early Nov", race: "JBC Classic", req: "G1 • 1st (Dirt)" },
        { year: "Senior", slot: "Late Dec", race: "Tokyo Daishoten", req: "G1 • 1st (Dirt)" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Late Dec" },
        { year: "Classic", slot: "Early Jul" },
        { year: "Senior", slot: "Late Feb" },
        { year: "Senior", slot: "Early Dec" }
      ],
      skills: {
        core: ["Groundwork + 3 Early Triggers", "Charting the Course / Front Runner Straightaways"],
        accel: ["Angling x Scheming (Seiun Sky Inherit)", "El Condor Pasa Unique (Inherited)"],
        velocity: ["Professor of Curvature", "Dirt Corners ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "twin_turbo",
      name: "Twin Turbo",
      subtitle: "Runaway Specialist (2nd Anni 1★)",
      surface: "Turf",
      distances: ["Mile", "Medium"],
      defaultDistance: "Mile",
      style: "Runaway / Front",
      growth: { spd: 30, sta: 0, pow: 0, gut: 0, wit: 0 },
      uniqueSkill: "Turbo Engine! — Explosive early lead; Runaway style burns heavy Stamina.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["maru_spd", "kitasan_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["creek_sta"],
        altNote: "+30% Speed growth lets you even run 1 Speed + 2 Wit + 1 Stamina + 1 Guts + Progenitors if your Speed card is MLB!"
      },
      parents: {
        blues: "9★ Stamina + 9★ Power (Runaway consumes extra Stamina)",
        reds: "Mile or Medium (S-rank)",
        uniques: ["Seiun Sky (Angling x Scheming)", "Swimsuit Maruzensky"],
        whites: ["Groundwork", "Focus / Concentration", "Taking the Lead", "Swinging Maestro"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (1800m)" },
        { year: "Classic", slot: "Early Mar", race: "Fan Goal (5,000+)", req: "5,000+ Fans" },
        { year: "Classic", slot: "Early Jul", race: "Radio Nikkei Sho", req: "G3 • Top 5" },
        { year: "Classic", slot: "Late Sep", race: "St. Lite Kinen", req: "G2 • Top 5" },
        { year: "Senior", slot: "Early May", race: "3x G3+ Top 3 Goal", req: "Place 3rd+ in 3 G3+" },
        { year: "Senior", slot: "Early Jul", race: "Tanabata Sho", req: "G3 • 1st" },
        { year: "Senior", slot: "Late Sep", race: "All Comers", req: "G2 • 1st" },
        { year: "Senior", slot: "Late Dec", race: "Arima Kinen", req: "G1 • Participate" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Early Dec" },
        { year: "Senior", slot: "Late Mar" }
      ],
      skills: {
        core: ["Runaway (Native)", "Taking the Lead", "Swinging Maestro (Crucial for Runaway stamina drain)"],
        accel: ["Angling x Scheming (Seiun Sky Inherit)"],
        velocity: ["Groundwork + Early Triggers", "Front Runner Corners ○", "Professor of Curvature"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    }
  ]
};
