// Extended Global Trainees Roster (Grandmasters: Legacies Immortal)
// Appends 10 verified Global trainees to window.GM_DATA.horses
(function () {
  const extraHorses = [
    {
      id: "tamamo_cross",
      name: "Tamamo Cross",
      subtitle: "Fast as Lightning (Medium / Long)",
      surface: "Turf",
      distances: ["Medium", "Long"],
      defaultDistance: "Medium",
      style: "End Closer",
      growth: { spd: 0, sta: 20, pow: 10, gut: 0, wit: 0 },
      uniqueSkill: "White Lightning — Strong mid-to-late-race surge when overtaking from behind.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "pocket_spd"],
        wit: ["ramonu_wit", "cb_wit"],
        flex: ["laurel_spd"],
        altNote: "+20% Stamina growth covers Medium/Long easily—run 3 Speed (Sakura Laurel / Biko) or Super Creek if targeting 3000m+ Long."
      },
      parents: {
        blues: "9★ Speed + 9★ Power (0% Speed growth)",
        reds: "Medium or Long (S-rank) + End Closer",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "Mejiro Dober (Final Corner accel)"],
        whites: ["Straightaway Spurt", "End Closer Corners ○", "Medium/Long Corners ○"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (2000m)" },
        { year: "Classic", slot: "Early Mar", race: "Fan Goal (5,000+)", req: "5,000+ Fans" },
        { year: "Senior", slot: "Early Jan", race: "4x G3+ Top 3 Goal", req: "Place 3rd+ in 4 G3+" },
        { year: "Senior", slot: "Late Mar", race: "Hanshin Daishoten", req: "G2 • Top 3 (3000m)" },
        { year: "Senior", slot: "Late Apr", race: "Tenno Sho (Spring)", req: "G1 • Top 3 (3200m)" },
        { year: "Senior", slot: "Late Jun", race: "Takarazuka Kinen", req: "G1 • 1st (2200m)" },
        { year: "Senior", slot: "Late Oct", race: "Tenno Sho (Autumn)", req: "G1 • 1st (2000m)" },
        { year: "Senior", slot: "Late Dec", race: "Arima Kinen", req: "G1 • 1st (2500m)" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Late Dec" },
        { year: "Classic", slot: "Late May" },
        { year: "Classic", slot: "Late Oct" }
      ],
      skills: {
        core: ["Straightaway Spurt", "Swinging Maestro (for 3000m+)", "Tail Held High (Native)"],
        accel: ["Let's Pump Some Iron! (Inherited)", "Mejiro Dober Unique (Inherited)"],
        velocity: ["Professor of Curvature", "End Closer Corners/Straights ○", "Slipstream"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "narita_taishin",
      name: "Narita Taishin",
      subtitle: "Nevertheless (Long End Closer)",
      surface: "Turf",
      distances: ["Long", "Medium"],
      defaultDistance: "Long",
      style: "End Closer",
      growth: { spd: 10, sta: 0, pow: 0, gut: 20, wit: 0 },
      uniqueSkill: "Nemesis — Final-corner acceleration/speed burst from the back.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "laurel_spd"],
        wit: ["ramonu_wit", "cb_wit"],
        flex: ["creek_sta"],
        altNote: "0% Stamina growth means Super Creek (Swinging Maestro) is strongly recommended; budget Wit: Agnes Tachyon SR / Fukukitaru SR."
      },
      parents: {
        blues: "9★ Stamina + 9★ Power",
        reds: "Long (S-rank)",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "Gold Ship / Symboli Rudolf"],
        whites: ["Straightaway Spurt", "Long Corners ○", "End Closer Corners ○"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (2000m)" },
        { year: "Junior", slot: "Late Dec", race: "Hopeful Stakes", req: "G1 • Top 5" },
        { year: "Classic", slot: "Early Apr", race: "Satsuki Sho", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late May", race: "Tokyo Yushun (Derby)", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late Oct", race: "Kikuka Sho", req: "G1 • Participate" },
        { year: "Senior", slot: "Late Mar", race: "Osaka Hai", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Apr", race: "Tenno Sho (Spring)", req: "G1 • Top 3 (3200m)" }
      ],
      recommendedOptional: [
        { year: "Classic", slot: "Late Dec" },
        { year: "Senior", slot: "Late Nov" },
        { year: "Senior", slot: "Late Dec" }
      ],
      skills: {
        core: ["Encroaching Shadow / Straightaway Spurt (Native)", "Swinging Maestro", "Sleeping Lion (Native Gold Recovery)"],
        accel: ["Let's Pump Some Iron! (Inherited)", "No Stopping Me!"],
        velocity: ["Professor of Curvature", "End Closer Corners ○", "Long Straightaways ○"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "daiwa_scarlet",
      name: "Daiwa Scarlet",
      subtitle: "Front / Pace Medium Ace",
      surface: "Turf",
      distances: ["Medium", "Mile"],
      defaultDistance: "Medium",
      style: "Front Runner",
      growth: { spd: 10, sta: 0, pow: 0, gut: 20, wit: 0 },
      uniqueSkill: "Resplendent Red Ace — Strong late-race hold when 1st–2nd.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "maru_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["creek_sta"],
        altNote: "Swap Super Creek for Jungle Pocket (3rd Speed) in Mile, or use Sweep Tosho SR / Marvelous Sunday SR on budget."
      },
      parents: {
        blues: "9★ Stamina + 9★ Power",
        reds: "Medium or Mile (S-rank)",
        uniques: ["Seiun Sky (Angling x Scheming)", "Maruzensky (Red Shift)"],
        whites: ["Groundwork", "Focus / Concentration", "Front Runner Corners ○"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (2000m)" },
        { year: "Classic", slot: "Early Mar", race: "Tulip Sho", req: "G2 • Top 5" },
        { year: "Classic", slot: "Early Apr", race: "Oka Sho", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late May", race: "Japanese Oaks", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late Oct", race: "Shuka Sho", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Mar", race: "Osaka Hai", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Oct", race: "Tenno Sho (Autumn)", req: "G1 • 1st" },
        { year: "Senior", slot: "Early Nov", race: "Queen Elizabeth II Cup", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Dec", race: "Arima Kinen", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Early Dec" },
        { year: "Senior", slot: "Late Nov" }
      ],
      skills: {
        core: ["Groundwork + 3 Early Triggers", "Swinging Maestro (for Arima Kinen / Medium)"],
        accel: ["Angling x Scheming (Seiun Sky Inherit)", "Red Shift (Inherited)"],
        velocity: ["Professor of Curvature", "Front Runner Corners ○", "Race Planner (Native)"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "vodka",
      name: "Vodka",
      subtitle: "Mile / Medium Late Surger",
      surface: "Turf",
      distances: ["Mile", "Medium"],
      defaultDistance: "Mile",
      style: "Late Surger",
      growth: { spd: 10, sta: 0, pow: 20, gut: 0, wit: 0 },
      uniqueSkill: "Xceleration — Explosive final-straight speed when in mid-pack.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "pocket_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["zephyr_gut"],
        altNote: "+20% Power growth means no Power card needed (and you cannot use Vodka Power SSR on trainee Vodka)."
      },
      parents: {
        blues: "9★ Stamina + 9★ Power (or Speed/Sta split)",
        reds: "Mile or Medium (S-rank)",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "Mejiro Dober / Maruzensky"],
        whites: ["Late Surger Corners ○", "Slick Surge / Up-Tempo", "Outer Swell"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (1600m)" },
        { year: "Junior", slot: "Early Dec", race: "Hanshin JF", req: "G1 • Top 5" },
        { year: "Classic", slot: "Early Mar", race: "Tulip Sho", req: "G2 • Top 5" },
        { year: "Classic", slot: "Early Apr", race: "Oka Sho", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late May", race: "Tokyo Yushun (Derby)", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late Oct", race: "Shuka Sho", req: "G1 • Top 3" },
        { year: "Classic", slot: "Late Dec", race: "Arima Kinen", req: "G1 • Participate" },
        { year: "Senior", slot: "Early May", race: "Victoria Mile", req: "G1 • Top 3" },
        { year: "Senior", slot: "Early Jun", race: "Yasuda Kinen", req: "G1 • Top 2" },
        { year: "Senior", slot: "Late Oct", race: "Tenno Sho (Autumn)", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Classic", slot: "Late Nov" },
        { year: "Senior", slot: "Late Nov" }
      ],
      skills: {
        core: ["On Your Left! (Native Late Surger Accel)", "Breath of Fresh Air (Native Recovery)"],
        accel: ["Let's Pump Some Iron! (Inherited)", "Furious Feat"],
        velocity: ["Professor of Curvature", "Late Surger Corners ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "symboli_rudolf",
      name: "Symboli Rudolf",
      subtitle: "Emperor (Medium / Long)",
      surface: "Turf",
      distances: ["Medium", "Long"],
      defaultDistance: "Medium",
      style: "Late Surger",
      growth: { spd: 0, sta: 20, pow: 0, gut: 10, wit: 0 },
      uniqueSkill: "Behold Thine Emperor's Divine Might — Massive late-race speed after 3 overtakes.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "pocket_spd"],
        wit: ["ramonu_wit", "cb_wit"],
        flex: ["laurel_spd"],
        altNote: "0% Speed growth + 20% Stamina growth favors 3 Speed + 2 Wit + Progenitors for Medium, or swap 3rd Speed for Super Creek in 3200m Long."
      },
      parents: {
        blues: "9★ Speed + 9★ Power",
        reds: "Medium or Long (S-rank)",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "Mejiro Dober"],
        whites: ["Late Surger Corners ○", "Medium/Long Corners ○", "Non-Standard Distance"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (2000m)" },
        { year: "Junior", slot: "Early Oct", race: "Saudi Arabia RC", req: "G3 • Top 5" },
        { year: "Classic", slot: "Early Apr", race: "Satsuki Sho", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late May", race: "Tokyo Yushun (Derby)", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late Oct", race: "Kikuka Sho", req: "G1 • Top 3" },
        { year: "Classic", slot: "Late Dec", race: "Arima Kinen", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Apr", race: "Tenno Sho (Spring)", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Nov", race: "Japan Cup", req: "G1 • Top 2" },
        { year: "Senior", slot: "Late Dec", race: "Arima Kinen", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Late Dec" },
        { year: "Senior", slot: "Late Oct" }
      ],
      skills: {
        core: ["Professor of Curvature (Native)", "Swinging Maestro / Gourmand (for Spring Tenno)"],
        accel: ["Let's Pump Some Iron! (Inherited)", "Mejiro Dober Unique (Inherited)"],
        velocity: ["Late Surger / Pace Corners ○", "Tail Held High", "Slipstream"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "mejiro_mcqueen",
      name: "Mejiro McQueen",
      subtitle: "Stayer Pace / Front Specialist",
      surface: "Turf",
      distances: ["Long", "Medium"],
      defaultDistance: "Long",
      style: "Pace Chaser",
      growth: { spd: 0, sta: 20, pow: 0, gut: 0, wit: 10 },
      uniqueSkill: "The Duty of Dignity Calls — Strong final-corner hold when in front/top 3.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "laurel_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["pocket_spd"],
        altNote: "+20% Stamina growth lets you run 3 Speed + 2 Wit + Progenitors (or swap 3rd Speed for Super Creek for Swinging Maestro)."
      },
      parents: {
        blues: "9★ Speed + 9★ Power",
        reds: "Long (S-rank)",
        uniques: ["Maruzensky (Red Shift)", "Seiun Sky (if Front Runner)"],
        whites: ["Cooldown (Native)", "Pace Chaser Corners ○", "Long Corners ○"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (2000m)" },
        { year: "Junior", slot: "Late Dec", race: "Fan Goal (3,000+)", req: "3,000+ Fans" },
        { year: "Classic", slot: "Late Sep", race: "Kobe Shimbun Hai", req: "G2 • Top 3" },
        { year: "Classic", slot: "Late Oct", race: "Kikuka Sho", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Apr", race: "Tenno Sho (Spring)", req: "G1 • 1st" },
        { year: "Senior", slot: "Late Jun", race: "Takarazuka Kinen", req: "G1 • Top 2" },
        { year: "Senior", slot: "Late Oct", race: "Tenno Sho (Autumn)", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Classic", slot: "Late May" },
        { year: "Senior", slot: "Late Nov" },
        { year: "Senior", slot: "Late Dec" }
      ],
      skills: {
        core: ["Cooldown (Native Gold Recovery)", "Swinging Maestro / Gourmand (for 3200m)"],
        accel: ["Red Shift / Angling x Scheming (Inherited)", "No Stopping Me!"],
        velocity: ["Professor of Curvature", "Long/Pace Corners ○", "Speed Star (Fine Motion)"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "bakushin_o",
      name: "Sakura Bakushin O",
      subtitle: "Sprint Front Runner",
      surface: "Turf",
      distances: ["Sprint"],
      defaultDistance: "Sprint",
      style: "Front Runner",
      growth: { spd: 20, sta: 0, pow: 0, gut: 0, wit: 10 },
      uniqueSkill: "Genius x Bakushin = Victory — Strong mid-to-late-race surge when leading.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "biko_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["zephyr_gut"],
        altNote: "Very F2P-friendly: Sweep Tosho SR + King Halo SR + Marvelous Sunday SR + Haru Urara SSR Guts works cleanly."
      },
      parents: {
        blues: "9★ Power + 9★ Guts (or Stamina to hit 450+)",
        reds: "Sprint (S-rank)",
        uniques: ["Seiun Sky (Angling x Scheming)", "Nishino Flower / Taiki Shuttle"],
        whites: ["Groundwork", "Focus / Concentration", "Sprint Corners/Straights ○"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (1200m)" },
        { year: "Junior", slot: "Early Nov", race: "Keio Hai Jr. Stakes", req: "G2 • Top 5" },
        { year: "Classic", slot: "Late Mar", race: "Spring Stakes", req: "G2 • Participate" },
        { year: "Classic", slot: "Late May", race: "Aoi Stakes", req: "G3 • Top 5" },
        { year: "Classic", slot: "Late Sep", race: "Sprinters Stakes", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Mar", race: "Takamatsunomiya Kinen", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Jun", race: "Hakodate Sprint S.", req: "G3 • 1st" },
        { year: "Senior", slot: "Early Jul", race: "CBC Sho", req: "G3 • 1st" },
        { year: "Senior", slot: "Early Sep", race: "Centaur Stakes", req: "G2 • 1st" },
        { year: "Senior", slot: "Late Sep", race: "Sprinters Stakes", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Early Dec" },
        { year: "Classic", slot: "Early May" }
      ],
      skills: {
        core: ["Groundwork + 3 Early Triggers", "Sprint Corners/Straights ○"],
        accel: ["Angling x Scheming (Seiun Sky)", "Nishino Flower / Taiki Shuttle Unique"],
        velocity: ["Professor of Curvature", "Front Runner Corners ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "seiun_sky",
      name: "Seiun Sky",
      subtitle: "Front Runner / Parent Queen",
      surface: "Turf",
      distances: ["Medium", "Long"],
      defaultDistance: "Medium",
      style: "Front Runner",
      growth: { spd: 0, sta: 10, pow: 0, gut: 0, wit: 20 },
      uniqueSkill: "Angling x Scheming — The #1 Front Runner final-corner acceleration skill.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "maru_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["pocket_spd"],
        altNote: "0% Speed + 20% Wit growth: run 3 Speed + 1–2 Wit + Progenitors (or Super Creek for 3200m Spring Tenno)."
      },
      parents: {
        blues: "9★ Speed + 9★ Power (or Stamina for Long)",
        reds: "Medium or Long (S-rank)",
        uniques: ["Maruzensky (Red Shift)", "Swimsuit Maruzensky / Smart Falcon"],
        whites: ["Groundwork", "Focus / Concentration", "Front Runner Savvy", "Early Lead"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (2000m)" },
        { year: "Classic", slot: "Early Jan", race: "Fan Goal (3,000+)", req: "3,000+ Fans" },
        { year: "Classic", slot: "Early Apr", race: "Satsuki Sho", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late May", race: "Tokyo Yushun (Derby)", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late Oct", race: "Kikuka Sho", req: "G1 • Top 3" },
        { year: "Classic", slot: "Late Dec", race: "Arima Kinen", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Apr", race: "Tenno Sho (Spring)", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Jun", race: "Takarazuka Kinen", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Oct", race: "Tenno Sho (Autumn)", req: "G1 • 1st" },
        { year: "Senior", slot: "Late Dec", race: "Arima Kinen", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Late Dec" },
        { year: "Senior", slot: "Late Nov" }
      ],
      skills: {
        core: ["Groundwork + 3 Early Triggers", "Escape Artist (Native)", "Swinging Maestro (for Long)"],
        accel: ["Angling x Scheming (Native!)", "Red Shift (Inherited)"],
        velocity: ["Professor of Curvature", "Front Runner Corners ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "agnes_digital",
      name: "Agnes Digital",
      subtitle: "All-Surface Dirt / Turf Mile",
      surface: "Dirt",
      distances: ["Dirt", "Mile", "Medium"],
      defaultDistance: "Dirt",
      style: "Late Surger",
      growth: { spd: 8, sta: 8, pow: 7, gut: 0, wit: 7 },
      uniqueSkill: "Gimme All the Oshi! — Late-race velocity boost when overtaking.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "pocket_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["vodka_pow"],
        altNote: "Balanced growth (+8/+8/+7/+7) works with almost any 2 Speed + 2 Wit + Flex (Vodka Power or Yamanin Zephyr Guts)."
      },
      parents: {
        blues: "9★ Power + 9★ Stamina",
        reds: "Dirt or Mile (S-rank)",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "El Condor Pasa / Maruzensky"],
        whites: ["Late Surger Corners ○", "Dirt Corners ○", "Mile Corners ○"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (Dirt 1600m)" },
        { year: "Classic", slot: "Late Feb", race: "Hyacinth Stakes", req: "OP • Top 3 (Dirt)" },
        { year: "Classic", slot: "Early May", race: "NHK Mile Cup", req: "G1 • Top 5 (Turf)" },
        { year: "Classic", slot: "Early Jul", race: "Japan Dirt Derby", req: "G1 • Top 5 (Dirt)" },
        { year: "Classic", slot: "Late Nov", race: "Mile Championship", req: "G1 • Top 3 (Turf)" },
        { year: "Senior", slot: "Late Jun", race: "3x G1 Top 3 Goal", req: "Place 3rd+ in 3 G1s" },
        { year: "Senior", slot: "Late Oct", race: "Tenno Sho (Autumn)", req: "G1 • 1st (Turf)" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Late Dec" },
        { year: "Senior", slot: "Late Feb" },
        { year: "Senior", slot: "Early Jun" }
      ],
      skills: {
        core: ["Furious Feat / On Your Left!", "Mile / Dirt Corners ○"],
        accel: ["Let's Pump Some Iron! (Inherited)", "Red Shift (Inherited)"],
        velocity: ["Professor of Curvature", "Late Surger Corners ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "tokai_teio",
      name: "Tokai Teio",
      subtitle: "Beyond the Horizon (Medium / Long)",
      surface: "Turf",
      distances: ["Medium", "Long"],
      defaultDistance: "Medium",
      style: "Pace Chaser",
      growth: { spd: 10, sta: 10, pow: 0, gut: 10, wit: 0 },
      uniqueSkill: "Sky-High Teio Step — Final-straight speed burst when battling near the front.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "pocket_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["creek_sta"],
        altNote: "Swap Super Creek for Sakura Laurel / Biko Pegasus if inheriting Swinging Maestro / Gourmand for Tenno Sho (Spring)."
      },
      parents: {
        blues: "9★ Power + 9★ Stamina",
        reds: "Medium or Long (S-rank)",
        uniques: ["Maruzensky (Red Shift)", "Oguri Cap / Mejiro McQueen"],
        whites: ["Pace Chaser Corners ○", "Medium/Long Corners ○", "Corner Recovery ○"]
      },
      goals: [
        { year: "Junior", slot: "Late Jun", race: "Junior Make Debut", req: "Participate (2000m)" },
        { year: "Classic", slot: "Late Jan", race: "Wakagoma Stakes", req: "OP • Top 3" },
        { year: "Classic", slot: "Early Apr", race: "Satsuki Sho", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late May", race: "Tokyo Yushun (Derby)", req: "G1 • Top 5" },
        { year: "Classic", slot: "Late Oct", race: "Kikuka Sho", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Apr", race: "Tenno Sho (Spring)", req: "G1 • Top 3" },
        { year: "Senior", slot: "Late Nov", race: "Japan Cup", req: "G1 • Top 2" },
        { year: "Senior", slot: "Late Dec", race: "Arima Kinen", req: "G1 • 1st" }
      ],
      recommendedOptional: [
        { year: "Junior", slot: "Late Dec" },
        { year: "Senior", slot: "Late Oct" }
      ],
      skills: {
        core: ["Rushing Gale! (Native)", "Swinging Maestro (for Spring Tenno)"],
        accel: ["Red Shift (Inherited)", "Head-On (Pace)"],
        velocity: ["Professor of Curvature", "Pace Chaser Corners ○", "Speed Star (Fine Motion)"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    }
  ];

  window.GM_DATA.horses.push(...extraHorses);
})();
