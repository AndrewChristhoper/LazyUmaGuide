(function () {
  // 1. Featured 3 hand-tuned guides from user's summary
  const FEATURED = {
    mcqueen: {
      id: "mcqueen",
      featured: true,
      name: "Mejiro McQueen",
      role: "Main Long-Distance Racer",
      style: "Pace Chaser",
      distance: "Long Distance",
      raceCategory: "Long",
      goals: [
        { year: "Junior", slot: "Late Jun" },
        { year: "Junior", slot: "Late Dec" },
        { year: "Classic", slot: "Late Sep" },
        { year: "Classic", slot: "Late Oct" },
        { year: "Senior", slot: "Late Apr" },
        { year: "Senior", slot: "Late Jun" },
        { year: "Senior", slot: "Late Oct" }
      ],
      categories: ["Featured", "Long", "Medium"],
      modeNotes: {
        cm: "Champions Meeting: Prioritize consistent Stamina (900–1,100) + Swinging Maestro + Hydrate so she survives 3,000m+ tracks and beats enemy debuffers.",
        tt: "Team Trials: Aim for slightly higher Wit (550–650+) and affordable gold/white skills so she triggers more skills per race for higher Team Trials score."
      },
      stats: [
        { label: "Speed", target: "1,100–1,200", pct: 95 },
        { label: "Stamina", target: "900–1,100", pct: 88 },
        { label: "Power", target: "700–900", pct: 72 },
        { label: "Guts", target: "300–400", pct: 35 },
        { label: "Wit", target: "400–600", pct: 50 }
      ],
      statNote: "These are approximate targets, not mandatory thresholds.",
      goddess: {
        levels: [
          { name: "Darley Arabian", color: "red", lv: 5 },
          { name: "Byerley Turk", color: "yellow", lv: 4 },
          { name: "Godolphin Barb", color: "blue", lv: 3 }
        ],
        finalPick: "Darley Arabian",
        note: "Suggested distribution, not a mandatory optimal build."
      },
      deckComp: "3 Speed / 2 Stamina / 1 Wit",
      deck: [
        {
          slot: "Speed (3)",
          cards: [
            { name: "Kitasan Black", rarity: "SSR" },
            { name: "Sweep Tosho", rarity: "SR" },
            { name: "King Halo", rarity: "SR" },
            { name: "Eishin Flash", rarity: "SR" }
          ]
        },
        {
          slot: "Stamina (2)",
          cards: [
            { name: "Super Creek", rarity: "SSR" },
            { name: "Mayano Top Gun", rarity: "SR" },
            { name: "Manhattan Cafe", rarity: "SR" },
            { name: "Mejiro McQueen (Placeholder)", rarity: "R" }
          ]
        },
        {
          slot: "Wit (1)",
          cards: [
            { name: "Fine Motion", rarity: "SSR" },
            { name: "Marvelous Sunday", rarity: "SR" },
            { name: "Agnes Tachyon", rarity: "SR" }
          ]
        }
      ],
      deckTip: "Practical F2P tip: Borrow MLB SSR Kitasan Black or Super Creek and fill the rest with MLB SRs (note: trainee McQueen cannot equip R Mejiro McQueen—use Mayano Top Gun SR or Manhattan Cafe SR).",
      skills: [
        "Swinging Maestro",
        "Hydrate",
        "Corner Recovery ○",
        "Long Distance Corner ○",
        "Pace Chaser Corners ○",
        "Long Distance Straightaways ○"
      ],
      optionalSkills: [
        "Professor of Curvature (strong universal mid-race velocity)",
        "Tail Held High / Slipstream (cheap mid-race trigger)",
        "Right-Handed ○ / Firm Conditions ○ (green stat boosts for CM track)",
        "Homestretch Haste (safe final-straight velocity if SP left over)"
      ],
      parents: {
        umas: ["Maruzensky (Red Shift)", "Seiun Sky (Angling x Scheming — if Front)", "Super Creek (Pure Heart recovery)"],
        blues: "9★ Speed + 9★ Power (covers McQueen's 0% Speed & 0% Power growth)",
        reds: "Long (aim for S-rank distance aptitude)",
        lookFor: "Double-circle (◎) compatibility + white sparks: Long Corners ○, Pace Chaser Corners ○, Corner Recovery ○, Right-Handed ○ / Firm Conditions ○."
      },
      skillNote: "Buy recoveries first if you need safety for Senior Tenno Sho (Spring), then spend remaining SP after the final tournament.",
      strategy: [
        {
          year: "Junior Year",
          bullets: [
            "Build support friendship early (click highest support density).",
            "Prioritize Speed and Stamina facilities when bond counts tie.",
            "Reach Orange Bond (80+) to unlock Rainbow training before Classic."
          ]
        },
        {
          year: "Classic Year",
          bullets: [
            "Prioritize Speed and Stamina trainings.",
            "Improve Power through Speed Rainbows and good stacks.",
            "Start taking advantage of Rainbow training and prepare for Long races."
          ]
        },
        {
          year: "Senior Year",
          bullets: [
            "Maximize Speed and Stamina toward target benchmarks.",
            "Improve Power and Wit when strong opportunities appear.",
            "Avoid unnecessary optional races so you keep training turns."
          ]
        }
      ]
    },

    oguri: {
      id: "oguri",
      featured: true,
      name: "Christmas Oguri Cap",
      role: "Main Race Winner / Versatile Attacker",
      style: "Pace Chaser",
      distance: "Mile / Medium (Long capable)",
      raceCategory: "Medium",
      goals: [
        { year: "Junior", slot: "Late Jun" },
        { year: "Junior", slot: "Late Dec" },
        { year: "Classic", slot: "Early May" },
        { year: "Classic", slot: "Late Nov" },
        { year: "Classic", slot: "Late Dec" },
        { year: "Senior", slot: "Late Jun" },
        { year: "Senior", slot: "Late Oct" },
        { year: "Senior", slot: "Late Dec" }
      ],
      categories: ["Featured", "Medium", "Mile", "Long"],
      supportsLongToggle: true,
      modeNotes: {
        cm: "Champions Meeting: Guarantee 3 reliable recovery triggers (e.g., Gourmand + Swinging Maestro + Triple 7s) so Festive Miracle fires on time.",
        tt: "Team Trials: Push Wit toward 700–800+ for consistent recovery + skill procs and stack extra affordable Pace/Distance skills for points."
      },
      stats: [
        { label: "Speed", target: "1,200", pct: 98 },
        { label: "Stamina", target: "900–1,000", pct: 82 },
        { label: "Power", target: "900–1,000", pct: 82 },
        { label: "Guts", target: "350–450", pct: 40 },
        { label: "Wit", target: "600–800", pct: 68 }
      ],
      statsLong: [
        { label: "Speed", target: "1,200", pct: 98 },
        { label: "Stamina", target: "1,100–1,200", pct: 96 },
        { label: "Power", target: "850–950", pct: 78 },
        { label: "Guts", target: "400–450", pct: 42 },
        { label: "Wit", target: "600–750", pct: 64 }
      ],
      statNote: "For Long-distance specialization, toggle Long Mode above to push Stamina toward 1,200 and add extra recovery skills.",
      goddess: {
        levels: [
          { name: "Darley Arabian", color: "red", lv: 5 },
          { name: "Byerley Turk", color: "yellow", lv: 4 },
          { name: "Godolphin Barb", color: "blue", lv: 3 }
        ],
        finalPick: "Darley Arabian / Byerley Turk",
        note: "Use Godolphin early for hints & bond, Byerley for Summer Camp rainbows, and Darley for energy refills / Late Dec races."
      },
      deckComp: "3 Speed / 1 Stamina / 1 Power / 1 Wit",
      deck: [
        {
          slot: "Speed (3)",
          cards: [
            { name: "Kitasan Black", rarity: "SSR" },
            { name: "Sweep Tosho", rarity: "SR" },
            { name: "King Halo", rarity: "SR" },
            { name: "Eishin Flash", rarity: "SR" }
          ]
        },
        {
          slot: "Stamina (1)",
          cards: [
            { name: "Super Creek", rarity: "SSR" },
            { name: "Mayano Top Gun", rarity: "SR" },
            { name: "Manhattan Cafe", rarity: "SR" }
          ]
        },
        {
          slot: "Power (1)",
          cards: [
            { name: "Rice Shower", rarity: "SSR" },
            { name: "Hishi Amazon", rarity: "SR" },
            { name: "Any R Power (Placeholder)", rarity: "R" }
          ]
        },
        {
          slot: "Wit (1)",
          cards: [
            { name: "Fine Motion", rarity: "SSR" },
            { name: "Marvelous Sunday", rarity: "SR" },
            { name: "Agnes Tachyon", rarity: "SR" }
          ]
        }
      ],
      deckTip: "Practical F2P tip: Borrow MLB SSR Kitasan Black or Super Creek. MLB SR Sweep Tosho, King Halo, Hishi Amazon, and Marvelous Sunday easily cover the remaining slots.",
      skills: [
        "Gourmand (Recovery #1)",
        "Swinging Maestro (Recovery #2)",
        "Triple 7s (Recovery #3 — 777m trigger)",
        "Pace Chaser acceleration skills (e.g., Red Shift inherit)",
        "Medium / Long-distance speed skills",
        "Cornering and positioning skills (Professor of Curvature, Tail Held High)"
      ],
      optionalSkills: [
        "Corner Recovery ○ / Straightaway Recovery (backup 4th heal if one misses)",
        "Ramp Up / Playtime's Over! (reliable mid-race positioning)",
        "Firm Conditions ○ / Standard Distance ○ (cheap track greens)",
        "Speed Star (Fine Motion) or Head-On (Pace final-corner boost)"
      ],
      parents: {
        umas: ["Maruzensky (Red Shift / LP1211-M)", "Mejiro Dober (Final Corner accel)", "El Condor Pasa (Mile/Medium accel)"],
        blues: "9★ Power + 9★ Stamina (fills gaps passively during April Inheritance)",
        reds: "Medium or Mile (aim for S-rank; Long if building Long Mode)",
        lookFor: "High compatibility + white sparks: Triple 7s, Corner Recovery ○, Straightaway Recovery, Medium/Pace Chaser Corners ○."
      },
      skillNote: "Important: Festive Miracle benefits from activating recovery skills multiple times (3 recoveries). Verify activation conditions for your intended race distance.",
      strategy: [
        {
          year: "Junior Year",
          bullets: [
            "Build friendship across all supports.",
            "Focus on Speed and Stamina when support counts tie."
          ]
        },
        {
          year: "Classic Year",
          bullets: [
            "Improve Speed, Stamina, and Power.",
            "Start chaining Rainbow trainings (rest in Late June for Summer Camp)."
          ]
        },
        {
          year: "Senior Year",
          bullets: [
            "Maximize Speed and Stamina.",
            "Improve Power and Wit (600–800 Wit keeps recoveries reliable).",
            "Prioritize strong multi-support Rainbow opportunities."
          ]
        }
      ]
    },

    nature: {
      id: "nature",
      featured: true,
      name: "Nice Nature",
      role: "Dedicated PvP Debuffer (Opponent Disruption)",
      style: "Late Surger (差し)",
      distance: "Medium / Long (PvP Support)",
      raceCategory: "Medium",
      goals: [
        { year: "Junior", slot: "Late Jun" },
        { year: "Classic", slot: "Late Oct" },
        { year: "Classic", slot: "Late Dec" },
        { year: "Senior", slot: "Late Jun" },
        { year: "Senior", slot: "Late Dec" }
      ],
      categories: ["Featured", "Debuffer", "Medium", "Long"],
      modeNotes: {
        cm: "Champions Meeting (Primary Role): Not built to win—her job is to sit behind the pack and drain enemy stamina/speed with All-Seeing Eyes + Mystifying Murmur + white debuffs.",
        tt: "Team Trials Warning: Pure debuffers score lower in Team Trials. For Team Trials, shift her deck toward Speed/Wit and buy scoring velocity skills instead of pure red debuffs."
      },
      stats: [
        { label: "Speed", target: "550–700", pct: 55 },
        { label: "Stamina", target: "550–650", pct: 55 },
        { label: "Power", target: "450–600", pct: 48 },
        { label: "Guts", target: "300–400", pct: 35 },
        { label: "Wit", target: "700–1,000+", pct: 90 }
      ],
      statNote: "Wit is #1 priority so all red debuff skills reliably activate. Keep enough Speed/Stamina to clear career races without failing.",
      goddess: {
        levels: [
          { name: "Godolphin Barb", color: "blue", lv: 5 },
          { name: "Darley Arabian", color: "red", lv: 4 },
          { name: "Byerley Turk", color: "yellow", lv: 3 }
        ],
        finalPick: "Godolphin Barb",
        note: "Prioritize Godolphin Barb (Blue) for guaranteed skill hints from every debuff support card on the training!"
      },
      deckComp: "3 Wit / 1 Speed / 1 Stamina / 1 Flex (Debuff Hints)",
      deck: [
        {
          slot: "Wit (3 — Core Debuff Hints)",
          cards: [
            { name: "Fine Motion", rarity: "SSR" },
            { name: "Marvelous Sunday", rarity: "SR" },
            { name: "Agnes Tachyon", rarity: "SR" },
            { name: "Fuji Kiseki", rarity: "SR" }
          ]
        },
        {
          slot: "Speed (1)",
          cards: [
            { name: "Kitasan Black", rarity: "SSR" },
            { name: "Sweep Tosho (Murmur / Trick hints)", rarity: "SR" }
          ]
        },
        {
          slot: "Stamina (1)",
          cards: [
            { name: "Rice Shower (Subdued / Flustered)", rarity: "SSR" },
            { name: "Satono Diamond", rarity: "SSR" },
            { name: "Manhattan Cafe", rarity: "SR" }
          ]
        },
        {
          slot: "Flex — Debuff Hint Slot (1)",
          cards: [
            { name: "Symboli Rudolf (Subdued / Tether)", rarity: "SSR" },
            { name: "Symboli Rudolf (Budget Debuff Hints)", rarity: "R" },
            { name: "Air Groove (Pace / Front Debuffs)", rarity: "SR" }
          ]
        }
      ],
      deckTip: "Even R Symboli Rudolf is very practical here because you only care about her red debuff hints—not raw stat scaling! Prioritize cards with ! hint icons.",
      skills: [
        "All-Seeing Eyes (Gold Late Surger stamina drain)",
        "Mystifying Murmur (Gold Medium stamina drain)",
        "Subdued Front Runners / Pace Chasers",
        "Flustered Front Runners / Pace Chasers",
        "Trick (Rear) / Trick (Front)",
        "Hesitant Front Runners / Pace Chasers (Speed debuff)"
      ],
      optionalSkills: [
        "Tether / Dominator (extra late-race speed debuff for Medium)",
        "Intense Gaze (late-race vision/speed disruption)",
        "Late Surger Savvy ○ (cheap green Wit +40/+60 to boost debuff proc rate!)",
        "Corner Recovery ○ (only if needed to survive career races)"
      ],
      parents: {
        umas: ["Gold Ship (Summer '564' — forces a gold debuff proc)", "Symboli Rudolf (debuff white spark carrier)", "Mejiro Dober (Late Surger compatibility)"],
        blues: "9★ Wit + 9★ Stamina (or Speed) — keeps Wit high for reliable red skill procs",
        reds: "Medium or Long (matches the Champions Meeting track)",
        lookFor: "Debuff white sparks (Subdued / Flustered / Hesitant / Trick / Tether) + Late Surger Savvy ○ for extra Wit. Skip pure speed/accel sparks."
      },
      skillNote: "Click every ! hint icon during career to collect red debuff hints cheaply. Only buy 1–2 speed/recovery skills if needed to pass career goals.",
      strategy: [
        {
          year: "Junior Year",
          bullets: [
            "Chase ! hint icons from debuff support cards (Rice Shower, Rudolf, Marvelous Sunday, Sweep Tosho).",
            "Build Wit and enough Speed/Stamina to safely clear Debut and early objectives.",
            "Trigger Godolphin Barb (Blue) Wisdom on stacked supports for guaranteed hints."
          ]
        },
        {
          year: "Classic Year",
          bullets: [
            "Keep prioritizing ! hints and Wit Rainbows to push Wit past 600+.",
            "Run extra optional G1/G2 races if needed to farm Skill Points (SP) for buying 8–12 debuff skills."
          ]
        },
        {
          year: "Senior Year",
          bullets: [
            "Push Wit toward 800–1,000+ for maximum debuff trigger rate.",
            "Farm SP via Wit & races; hold SP until after the final tournament to buy every red debuff at max hint discount."
          ]
        }
      ]
    }
  };

  // 2. Convert the other 17 scraped Global trainees from window.GM_DATA.horses into the same clean format
  function buildFromScraped(h) {
    const d = h.defaultDistance;
    const bm = window.GM_DATA.benchmarks[d] || window.GM_DATA.benchmarks.Medium;
    const isLong = d === "Long";
    const isShort = d === "Sprint" || d === "Mile" || d === "Dirt";

    const findCard = (id) =>
      Object.values(window.GM_DATA.supportCards)
        .flat()
        .find((c) => c.id === id);

    const speedCards = [
      ...(h.deckPreset.speed || []).map(findCard).filter(Boolean),
      { name: "Sweep Tosho", rarity: "SR" },
      { name: "King Halo", rarity: "SR" },
      { name: "Eishin Flash", rarity: "SR" },
      { name: "Any R Speed (Placeholder)", rarity: "R" }
    ];
    const witCards = [
      ...(h.deckPreset.wit || []).map(findCard).filter(Boolean),
      { name: "Marvelous Sunday", rarity: "SR" },
      { name: "Agnes Tachyon", rarity: "SR" },
      { name: "Any R Wit (Placeholder)", rarity: "R" }
    ];
    const flexCard = findCard((h.deckPreset.flex || [])[0]);
    const flexSlotTitle = isLong
      ? "Stamina / Flex (1–2)"
      : isShort
      ? "Power / Guts Flex (1)"
      : "Stamina / Power Flex (1)";
    const flexCards = [
      ...(flexCard ? [flexCard] : []),
      ...(isLong
        ? [
            { name: "Super Creek", rarity: "SSR" },
            { name: "Manhattan Cafe", rarity: "SR" },
            { name: "Mayano Top Gun", rarity: "SR" },
            { name: "Any R Stamina (Placeholder)", rarity: "R" }
          ]
        : [
            { name: "Daitaku Helios", rarity: "SR" },
            { name: "Haru Urara (Friend Shop)", rarity: "SSR" },
            { name: "Yukino Bijin", rarity: "SR" },
            { name: "Any R Power/Guts (Placeholder)", rarity: "R" }
          ])
    ];

    const dedupe = (arr) => {
      const seen = new Set();
      return arr
        .map((c) => ({ name: c.name.replace(/\[.*?\]\s*/, ""), rarity: c.rarity }))
        .filter((c) => {
          const k = `${c.rarity}|${c.name}`;
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        });
    };

    const allSkills = [
      ...(h.skills.core || []),
      ...(h.skills.accel || []),
      ...(h.skills.velocity || []),
      ...(h.skills.scenario || [])
    ];

    const optSkillsByStyle = {
      "Front Runner": [
        "Front Runner Savvy ○ (cheap Wit +40 green + Groundwork trigger)",
        "Firm Conditions ○ / Right-Handed ○ (track green + Groundwork trigger)",
        "Ramp Up / Slipstream (safe mid-race lead keeper)",
        "Homestretch Haste (extra final-straight speed if SP left)"
      ],
      "Runaway / Front": [
        "Corner Recovery ○ (extra safety for Runaway stamina drain)",
        "Front Runner Savvy ○ / Firm Conditions ○ (Groundwork triggers)",
        "Playtime's Over! / Slipstream (mid-race lead maintenance)"
      ],
      "Pace Chaser": [
        "Ramp Up / Slipstream (reliable mid-race velocity)",
        "Corner Recovery ○ (cheap stamina safety for Medium/Long)",
        "Firm Conditions ○ / Standard Distance ○ (cheap track greens)",
        "Homestretch Haste (safe final-straight push)"
      ],
      "Late Surger": [
        "Outer Swell / Fighter (strong overtaking value for Late Surgers)",
        "Slipstream / Ramp Up (mid-race positioning)",
        "Late Surger Savvy ○ / Firm Conditions ○ (cheap green stats)",
        "Homestretch Haste (final-straight velocity)"
      ],
      "End Closer": [
        "Uma Stan / Slipstream (keeps pace with the pack early/mid-race)",
        "Homestretch Haste / Outer Swell (extra late-race kick)",
        "Firm Conditions ○ / Non-Standard Distance ○ (cheap track greens)",
        "Corner Recovery ○ (extra stamina buffer for 2500m+ Long)"
      ]
    };

    return {
      id: h.id,
      featured: false,
      name: h.name,
      role: h.subtitle,
      style: h.style,
      distance: `${h.surface} • ${h.distances.join(" / ")}`,
      raceCategory: d,
      goals: h.goals || [],
      categories: [...new Set([...h.distances, h.surface === "Dirt" ? "Dirt" : null].filter(Boolean))],
      parents: {
        umas: h.parents.uniques || ["Maruzensky (Red Shift)", "Seiun Sky / Mejiro Ryan"],
        blues: h.parents.blues || "9★ Power + 9★ Stamina",
        reds: h.parents.reds || `${d} (S-rank)`,
        lookFor: `Double-circle (◎) compatibility + white sparks: ${(h.parents.whites || []).join(", ")}, plus track greens (Firm Conditions ○, Right/Left-Handed ○).`
      },
      modeNotes: {
        cm: `Champions Meeting (${d}): Focus on ${h.style} acceleration (${(h.skills.accel || ["inherited accel"])[0]}) and hitting target ${isLong ? "Stamina + 2 Gold recoveries" : "Speed & Power"} benchmarks.`,
        tt: `Team Trials (${d}): Push Wit toward 1,000+ and prioritize consistent, affordable skills that activate every race for higher Team Trials scores.`
      },
      stats: [
        { label: "Speed", target: bm.spd, pct: 96 },
        { label: "Stamina", target: bm.sta, pct: isLong ? 86 : 60 },
        { label: "Power", target: bm.pow, pct: 82 },
        { label: "Guts", target: bm.gut, pct: 55 },
        { label: "Wit", target: bm.wit, pct: 86 }
      ],
      statNote: `${bm.note} Parent sparks: ${h.parents.blues} | Red: ${h.parents.reds}.`,
      goddess: {
        levels: [
          { name: "Darley Arabian", color: "red", lv: 5 },
          { name: "Byerley Turk", color: "yellow", lv: 4 },
          { name: "Godolphin Barb", color: "blue", lv: 3 }
        ],
        finalPick: "Darley Arabian / Byerley Turk",
        note: "Reach Lv 3+ on all three Goddesses before the Grandmasters Finale for Firm Course Menace."
      },
      deckComp: isLong
        ? "2 Speed / 2 Wit / 1 Stamina / 1 Scenario Link"
        : "2 Speed / 2 Wit / 1 Flex (Power/Guts) / 1 Scenario Link",
      deck: [
        {
          slot: "Scenario Link (1)",
          cards: [{ name: "Progenitors and Guides (Three Goddesses — 0LB+ works)", rarity: "SSR" }]
        },
        { slot: "Speed (2)", cards: dedupe(speedCards) },
        { slot: "Wit (2)", cards: dedupe(witCards) },
        { slot: flexSlotTitle, cards: dedupe(flexCards) }
      ],
      deckTip: h.deckPreset.altNote || "Borrow an MLB meta SSR (Kitasan Black / Mejiro Ramonu / Super Creek) and fill remaining slots with MLB SRs.",
      skills: allSkills.slice(0, 7),
      optionalSkills: optSkillsByStyle[h.style] || optSkillsByStyle["Pace Chaser"],
      skillNote: `Unique: ${h.uniqueSkill} Hold Skill Points until after the Finale to stack all hint discounts.`,
      strategy: [
        {
          year: "Junior Year",
          bullets: [
            "Farm 3+ support stacks regardless of stat type to reach Orange Bond (80+) before Classic.",
            "Trigger Godolphin Barb (Blue) Wisdom early for guaranteed skill hints + fast bond.",
            "Sync Darley Arabian (Red) with Late Dec Growth Race (GUR)."
          ]
        },
        {
          year: "Classic Year",
          bullets: [
            isLong
              ? "Prioritize Speed & Stamina Rainbows so you clear Classic Long G1 checks cleanly."
              : "Chain Speed & Wit Rainbows (Wit at 45–60% energy to avoid wasted Rests).",
            "Rest in Late June and queue Byerley Turk (Yellow) Wisdom for July–Aug Summer Camp stacks."
          ]
        },
        {
          year: "Senior Year",
          bullets: [
            "Push Speed toward 1,400–1,500 without overcapping past 1,500 before Finale.",
            "Alternate Yellow (Level 5 bursts) and Red (energy sustain / Late Dec SWBC +35% Race Bonus).",
            "Ensure all 3 Goddesses reach Insight Lv 3+ before the Grandmasters Finale."
          ]
        }
      ]
    };
  }

  // Merge Featured 3 + remaining 17 scraped horses (skip duplicate oguri_xmas and mejiro_mcqueen)
  const ALL_CHARS = {};
  const ORDER = ["mcqueen", "oguri", "nature"];
  Object.values(FEATURED).forEach((c) => {
    ALL_CHARS[c.id] = c;
  });

  if (window.GM_DATA && Array.isArray(window.GM_DATA.horses)) {
    for (const h of window.GM_DATA.horses) {
      if (h.id === "oguri_xmas" || h.id === "mejiro_mcqueen") continue;
      ALL_CHARS[h.id] = buildFromScraped(h);
      ORDER.push(h.id);
    }
  }

  const state = {
    lang: (typeof localStorage !== "undefined" && localStorage.getItem("gm_lang")) || "en",
    charId: "mcqueen",
    mode: "cm",
    rarity: "All",
    catFilter: "All",
    search: "",
    oguriLong: false,
    mobilePickerOpen: false,
    myLB: "any", // "any" | 0..4 (4 = MLB)
    checkedSkills: new Set(),
    checkedRaces: new Set()
  };

  const I18N = window.GM_I18N || { en: {}, id: {}, featuredId: {} };
  const t = () => I18N[state.lang] || I18N.en;

  function applyStaticI18n() {
    const tr = t();
    document.documentElement.lang = state.lang;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    };
    const setHtml = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.innerHTML = val;
    };
    setText("i18n-pill", tr.pillBadge);
    setText("i18n-title", tr.appTitle);
    setText("i18n-selected-uma", tr.selectedUma);
    setText("i18n-quickref-title", tr.quickRefTitle);
    setText("i18n-ref-darley", tr.refDarley);
    setText("i18n-ref-byerley", tr.refByerley);
    setText("i18n-ref-godolphin", tr.refGodolphin);
    setHtml("i18n-ref-slot", tr.refSlotRuleHtml);
    setText("i18n-footer-title", tr.footerTitle);
    setText("i18n-sources-btn", tr.sourcesBtn);
    setText("sources-modal-title", tr.sourcesModalTitle);
    setText("i18n-sources-sub", tr.sourcesModalSub);
    if (charSearch) charSearch.placeholder = tr.searchPlaceholder;
    const allBtn = catFilters && catFilters.querySelector('[data-cat="All"]');
    const featBtn = catFilters && catFilters.querySelector('[data-cat="Featured"]');
    if (allBtn) allBtn.textContent = tr.catAll;
    if (featBtn) featBtn.textContent = tr.catFeatured;
    document.querySelectorAll(".lang-opt").forEach((el) => {
      el.classList.toggle("active", el.dataset.lang === state.lang);
    });
  }

  // Limit Break lookup: find card in GM_DATA by name + rarity, else fall back to rarity defaults
  const LB_LABEL = { 0: "0LB+", 1: "1LB+", 2: "2LB+", 3: "3LB+", 4: "MLB" };
  const cleanName = (n) => n.replace(/\[.*?\]\s*/, "").replace(/\s*\(.*?\)\s*/g, "").trim().toLowerCase();
  const ALL_CARDS = window.GM_DATA ? Object.values(window.GM_DATA.supportCards).flat() : [];
  function lbInfo(card) {
    const match = ALL_CARDS.find((c) => c.rarity === card.rarity && cleanName(c.name) === cleanName(card.name));
    let text = match && match.lb;
    if (!text) {
      text = card.rarity === "SSR" ? "0LB+ usable, 2LB+ ideal" : card.rarity === "SR" ? "MLB (4LB) required" : "MLB, Lv 40";
    }
    if (/progenitors/i.test(card.name)) text = "0LB+ works (scenario link)";
    const m = text.match(/^(\d)LB/);
    const min = /^MLB/.test(text) ? 4 : m ? Number(m[1]) : card.rarity === "SSR" ? 0 : 4;
    return { text, min, label: LB_LABEL[min] };
  }

  const selectorCard = document.getElementById("selector-card");
  const mobileSelectedName = document.getElementById("mobile-selected-name");
  const mobileSelectedImg = document.getElementById("mobile-selected-img");
  const mobileTogglePicker = document.getElementById("mobile-toggle-picker");

  // Asset helpers (local downloaded GameTora thumbnails)
  const ASSETS = window.GM_ASSETS || { umas: {}, cards: {}, skills: {} };
  function getUmaImg(id) {
    return ASSETS.umas[id] || "";
  }
  function findParentPortrait(label) {
    const s = label.toLowerCase();
    const map = [
      ["maruzensky", "maru_swim"],
      ["seiun sky", "seiun_sky"],
      ["mejiro ryan", ""],
      ["mejiro dober", "mejiro_dober"],
      ["mejiro mcqueen", "mcqueen"],
      ["el condor pasa", "el_condor_pasa"],
      ["super creek", "super_creek"],
      ["gold ship", "gold_ship"],
      ["symboli rudolf", "symboli_rudolf"],
      ["taiki shuttle", "taiki_shuttle"],
      ["oguri cap", "oguri"],
      ["smart falcon", "smart_falcon"],
      ["narita taishin", "narita_taishin"]
    ];
    for (const [kw, uid] of map) {
      if (s.includes(kw) && uid && ASSETS.umas[uid]) return ASSETS.umas[uid];
    }
    return "";
  }
  function getCardImg(card) {
    const key = `${card.rarity}|${cleanName(card.name)}`;
    return ASSETS.cards[key] || "";
  }
  function getSkillIcon(skillName) {
    const s = skillName.toLowerCase();
    if (/all-seeing|mystifying|dominator/.test(s)) return ASSETS.skills.debuff_gold;
    if (/subdued|flustered|hesitant|trick|tether|debuff/.test(s)) return ASSETS.skills.debuff_white;
    if (/swinging maestro|gourmand|cooldown|breath of fresh air|go-home|sleeping lion/.test(s)) return ASSETS.skills.recovery_gold;
    if (/hydrate|recovery|triple 7s|breather/.test(s)) return ASSETS.skills.recovery_white;
    if (/red shift|angling|let's pump|unique|festive miracle|inherit/.test(s)) return ASSETS.skills.unique;
    if (/encroaching shadow|on your left|furious feat|no stopping me|rushing gale|escape artist/.test(s)) return ASSETS.skills.accel_gold;
    if (/groundwork|spurt|accel|head-on|taking the lead|concentration|focus|runaway/.test(s)) return ASSETS.skills.accel_white;
    if (/firm course|conditions|handed|distance ○|savvy/.test(s)) return ASSETS.skills.green_passive;
    if (/professor of curvature|speed star|race planner|top runner/.test(s)) return ASSETS.skills.speed_gold;
    return ASSETS.skills.speed_white;
  }
  const mobileFab = document.getElementById("mobile-fab");
  const charGrid = document.getElementById("char-grid");
  const charSearch = document.getElementById("char-search");
  const catFilters = document.getElementById("cat-filters");
  const summaryCard = document.getElementById("summary-card");
  const statsCard = document.getElementById("stats-card");
  const deckCard = document.getElementById("deck-card");
  const parentsCard = document.getElementById("parents-card");
  const skillsCard = document.getElementById("skills-card");
  const racesCard = document.getElementById("races-card");

  function syncMobilePickerUI() {
    const tr = t();
    const c = ALL_CHARS[state.charId] || ALL_CHARS.mcqueen;
    if (mobileSelectedName) mobileSelectedName.textContent = c.name;
    if (mobileSelectedImg) {
      const src = getUmaImg(c.id);
      mobileSelectedImg.src = src;
      mobileSelectedImg.style.display = src ? "block" : "none";
    }
    if (selectorCard) selectorCard.classList.toggle("mobile-collapsed", !state.mobilePickerOpen);
    if (mobileTogglePicker) mobileTogglePicker.textContent = state.mobilePickerOpen ? tr.done : tr.changeUma;
    if (mobileFab) mobileFab.textContent = state.mobilePickerOpen ? tr.closeList : `${tr.changeUma} (${c.name.split(" ")[0]})`;
  }

  function renderSelector() {
    syncMobilePickerUI();
    const q = state.search.trim().toLowerCase();
    const list = ORDER.map((id) => ALL_CHARS[id]).filter((c) => {
      const matchCat = state.catFilter === "All" || c.categories.includes(state.catFilter);
      const matchQ = !q || c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q) || c.style.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    charGrid.innerHTML = list.length
      ? list
          .map((c) => {
            const img = getUmaImg(c.id);
            return `
          <button class="char-tab ${state.charId === c.id ? "active" : ""}" data-char="${c.id}">
            ${img ? `<img class="uma-avatar" src="${img}" alt="${c.name}" loading="lazy" />` : ""}
            <div class="char-tab-text">
              <strong>${c.featured ? "★ " : ""}${c.name}</strong>
              <span>${c.distance} • ${c.style}</span>
            </div>
          </button>
        `;
          })
          .join("")
      : `<p class="muted small" style="padding:8px;">${t().noMatch(state.search)}</p>`;

    charGrid.querySelectorAll(".char-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.charId = tab.dataset.char;
        state.mobilePickerOpen = false;
        renderSelector();
        renderDetail();
      });
    });
  }

  function renderDetail() {
    const tr = t();
    const isId = state.lang === "id";
    const c = ALL_CHARS[state.charId] || ALL_CHARS.mcqueen;
    const fId = isId && I18N.featuredId && I18N.featuredId[c.id];

    const roleText = (fId && fId.role) || c.role;
    const modeNoteText =
      (fId && fId.modeNotes && fId.modeNotes[state.mode]) ||
      (isId && !c.featured
        ? state.mode === "cm"
          ? `Champions Meeting (${c.raceCategory}): Fokus pada akselerasi ${c.style} dan capai target stat ${c.raceCategory === "Long" ? "Stamina + 2 Gold recovery" : "Speed & Power"}.`
          : `Team Trials (${c.raceCategory}): Dorong Wit ke 1.000+ dan prioritaskan skill konsisten yang sering aktif di setiap balapan untuk skor Team Trials tinggi.`
        : c.modeNotes[state.mode]);
    const statNoteText = (fId && fId.statNote) || c.statNote;
    const goddessNoteText =
      (fId && fId.goddessNote) ||
      (isId && !c.featured
        ? "Capai Insight Lv 3+ pada ketiga Dewi sebelum Final Grandmasters untuk mendapatkan hint Firm Course Menace."
        : c.goddess.note);
    const deckTipText = (fId && fId.deckTip) || c.deckTip;
    const skillNoteText = (fId && fId.skillNote) || c.skillNote;
    const strategyList =
      (fId && fId.strategy) ||
      (isId && !c.featured
        ? [
            {
              year: "Tahun Junior",
              bullets: [
                "Klik tumpukan 3+ support tanpa peduli tipe stat untuk mencapai Orange Bond (80+) sebelum Classic.",
                "Aktifkan Godolphin Barb (Biru) di awal untuk jaminan skill hint + kenaikan bond cepat.",
                "Sinkronkan Darley Arabian (Merah) dengan Growth Race (GUR) di Akhir Des."
              ]
            },
            {
              year: "Tahun Classic",
              bullets: [
                c.raceCategory === "Long"
                  ? "Prioritaskan Rainbow Speed & Stamina agar balapan G1 Long Classic lancar."
                  : "Rangkai Rainbow Speed & Wit (Wit di energi 45–60% agar tidak boros Rest).",
                "Rest di Akhir Juni lalu siapkan Byerley Turk (Kuning) saat Summer Camp Juli–Agustus."
              ]
            },
            {
              year: "Tahun Senior",
              bullets: [
                "Dorong Speed ke 1.400–1.500 (jangan overcap melewati 1.500 sebelum Final).",
                "Bergantian antara Kuning (ledakan Lv 5) dan Merah (isi energi / SWBC Akhir Des +35% Race Bonus).",
                "Pastikan ketiga Dewi mencapai Insight Lv 3+ sebelum Final Grandmasters."
              ]
            }
          ]
        : c.strategy);

    // 1. Summary
    const umaSrc = getUmaImg(c.id);
    summaryCard.innerHTML = `
      <div class="summary-top">
        <div class="summary-title-wrap">
          ${umaSrc ? `<img class="uma-avatar lg" src="${umaSrc}" alt="${c.name}" />` : ""}
          <div>
            <h2>${c.name}</h2>
            <p class="muted">${roleText}</p>
            <div class="summary-meta">
              <span class="tag green">${c.style}</span>
              <span class="tag">${c.distance}</span>
              <span class="tag amber">Grandmasters</span>
            </div>
          </div>
        </div>
        ${
          c.supportsLongToggle
            ? `<button class="toggle-inline ${state.oguriLong ? "active" : ""}" id="oguri-long-btn">
                ${state.oguriLong ? tr.longModeOn : tr.switchToLong}
              </button>`
            : ""
        }
      </div>
      <div class="callout ${state.charId === "nature" && state.mode === "tt" ? "warn" : ""}">
        ${modeNoteText}
      </div>
    `;

    const longBtn = document.getElementById("oguri-long-btn");
    if (longBtn) {
      longBtn.addEventListener("click", () => {
        state.oguriLong = !state.oguriLong;
        renderDetail();
      });
    }

    // 2. Target Stats + Goddess Development + Training Strategy (Merged)
    const statRows = c.supportsLongToggle && state.oguriLong ? c.statsLong : c.stats;
    statsCard.innerHTML = `
      <div class="card-head">
        <h2>${tr.targetStats}</h2>
        <span class="tag">${c.supportsLongToggle && state.oguriLong ? tr.longSpec : c.distance}</span>
      </div>
      <div class="stat-list">
        ${statRows
          .map(
            (s) => `
          <div class="stat-row">
            <strong>${s.label}</strong>
            <div class="stat-track"><div class="stat-fill" style="width:${s.pct}%"></div></div>
            <span><strong>${s.target}</strong></span>
          </div>
        `
          )
          .join("")}
      </div>
      <p class="muted small" style="margin-top:10px;">${statNoteText}</p>

      <div class="goddess-box">
        <h3>${tr.goddessTarget}</h3>
        <div class="goddess-pills">
          ${c.goddess.levels
            .map((g) => `<span class="g-pill ${g.color}">${g.name}: Lv ${g.lv}</span>`)
            .join("")}
        </div>
        <div class="small"><strong>${tr.finalSelection}</strong> ${c.goddess.finalPick}</div>
        <p class="muted small" style="margin-top:4px;">${goddessNoteText}</p>
      </div>

      <hr class="section-divider" />

      <div class="card-head">
        <h2>${tr.trainingStrategy}</h2>
      </div>
      <div class="year-list">
        ${strategyList
          .map(
            (y) => `
          <div class="year-box">
            <h3>${tr.yearLabels[y.year] || y.year}</h3>
            <ul>${y.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    // 3. Support Deck (SSR / SR / R)
    deckCard.innerHTML = `
      <div class="card-head">
        <div>
          <h2>${tr.supportDeck}</h2>
          <p class="muted">${tr.composition} <strong>${c.deckComp}</strong></p>
        </div>
        <div class="rarity-bar">
          ${["All", "SSR", "SR", "R"]
            .map((r) => `<button class="r-btn ${state.rarity === r ? "active" : ""}" data-r="${r}">${r === "All" ? tr.showAll : r}</button>`)
            .join("")}
        </div>
      </div>
      <div class="lb-bar">
        <span class="muted small">${tr.myLB}</span>
        ${["any", 0, 1, 2, 3, 4]
          .map(
            (lb) =>
              `<button class="lb-btn ${String(state.myLB) === String(lb) ? "active" : ""}" data-lb="${lb}">${lb === "any" ? tr.showAll : LB_LABEL[lb].replace("+", "")}</button>`
          )
          .join("")}
      </div>
      <div class="deck-groups">
        ${c.deck
          .map((grp) => {
            const visible = grp.cards.filter((card) => state.rarity === "All" || card.rarity === state.rarity);
            return `
              <div class="deck-group">
                <div class="deck-group-title">${grp.slot}</div>
                <div class="card-chips">
                  ${
                    visible.length
                      ? visible
                          .map((card) => {
                            const lb = lbInfo(card);
                            const locked = state.myLB !== "any" && lb.min > Number(state.myLB);
                            const thumb = getCardImg(card);
                            return `<span class="card-chip ${locked ? "lb-locked" : ""}" title="${lb.text}">
                              ${thumb ? `<img class="card-thumb" src="${thumb}" alt="" loading="lazy" />` : ""}
                              <span class="rar rar-${card.rarity}">${card.rarity}</span>${card.name}
                              <span class="lb-tag lb-${lb.min}">${locked ? tr.needs : ""}${lb.label}</span>
                            </span>`;
                          })
                          .join("")
                      : `<span class="muted small">${tr.noCardForRarity(state.rarity)}</span>`
                  }
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
      <p class="muted small" style="margin-top:8px;">${tr.lbGuideHtml}</p>
      <div class="callout">${deckTipText}</div>
    `;

    deckCard.querySelectorAll(".r-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rarity = btn.dataset.r;
        renderDetail();
      });
    });
    deckCard.querySelectorAll(".lb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.myLB = btn.dataset.lb === "any" ? "any" : Number(btn.dataset.lb);
        renderDetail();
      });
    });

    // 3b. Recommended Parents
    if (parentsCard && c.parents) {
      parentsCard.innerHTML = `
        <div class="card-head">
          <div>
            <h2>${tr.recParents}</h2>
            <p class="muted">${tr.recParentsSub}</p>
          </div>
          <span class="tag green">${tr.inheritanceTag}</span>
        </div>
        <div class="parent-list">
          <div class="parent-box">
            <strong class="p-label">${tr.recParentUmas}</strong>
            <div class="parent-uma-chips">
              ${c.parents.umas
                .map((u) => {
                  const pImg = findParentPortrait(u);
                  return `<span class="parent-uma-chip">${pImg ? `<img src="${pImg}" alt="" loading="lazy" />` : ""}${u}</span>`;
                })
                .join("")}
            </div>
          </div>
          <div class="parent-box">
            <strong class="p-label">${tr.bestBlueSparks}</strong>
            <div class="small"><strong>${c.parents.blues}</strong></div>
          </div>
          <div class="parent-box">
            <strong class="p-label">${tr.redSparks}</strong>
            <div class="small"><strong>${c.parents.reds}</strong></div>
          </div>
          <div class="parent-box">
            <strong class="p-label">${tr.whatToLookFor}</strong>
            <div class="small">${c.parents.lookFor}</div>
          </div>
        </div>
        <div class="callout">${tr.borrowTipHtml}</div>
      `;
    }

    // 4. Priority Skills + Optional Leftover SP Skills Checklist
    const optList = c.optionalSkills || [];
    skillsCard.innerHTML = `
      <div class="card-head">
        <h2>${tr.importantSkills}</h2>
        <span class="muted small">${tr.clickToCheck}</span>
      </div>
      <ul class="skill-list">
        ${c.skills
          .map((sk, i) => {
            const key = `${state.charId}:${i}`;
            const checked = state.checkedSkills.has(key);
            const icon = getSkillIcon(sk);
            return `
              <li>
                <label class="skill-item ${checked ? "checked" : ""}">
                  <input type="checkbox" data-key="${key}" ${checked ? "checked" : ""} />
                  ${icon ? `<img class="skill-icon" src="${icon}" alt="" />` : ""}
                  <span><strong>${i + 1}.</strong> ${sk}</span>
                </label>
              </li>
            `;
          })
          .join("")}
      </ul>
      ${
        optList.length
          ? `
        <hr class="section-divider" />
        <div class="opt-skill-head">
          <h3>${tr.optionalSkills}</h3>
          <span class="tag amber">${tr.safePicks}</span>
        </div>
        <ul class="skill-list" style="margin-bottom:10px;">
          ${optList
            .map((sk, i) => {
              const key = `${state.charId}:opt:${i}`;
              const checked = state.checkedSkills.has(key);
              const icon = getSkillIcon(sk);
              return `
                <li>
                  <label class="skill-item ${checked ? "checked" : ""}">
                    <input type="checkbox" data-key="${key}" ${checked ? "checked" : ""} />
                    ${icon ? `<img class="skill-icon" src="${icon}" alt="" />` : ""}
                    <span>${sk}</span>
                  </label>
                </li>
              `;
            })
            .join("")}
        </ul>
      `
          : ""
      }
      <div class="callout warn">${skillNoteText}</div>
    `;

    skillsCard.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) state.checkedSkills.add(cb.dataset.key);
        else state.checkedSkills.delete(cb.dataset.key);
        renderDetail();
      });
    });

    // 5. Recommended Optional Races (Outside Goal Races)
    if (racesCard && window.GM_DATA) {
      const activeCat = c.supportsLongToggle && state.oguriLong ? "Long" : c.raceCategory || "Medium";
      const catRecs = (window.GM_DATA.bestOptionalByCategory && window.GM_DATA.bestOptionalByCategory[activeCat]) || [];
      const optPool = window.GM_DATA.optionalRaces || [];
      const goals = c.goals || [];

      const races = catRecs
        .map((rec) => {
          const race = optPool.find((r) => r.id === rec.raceId);
          return race ? { ...race, reason: rec.reason } : null;
        })
        .filter((r) => r && !goals.some((g) => g.year === r.year && g.slot === r.slot));

      let checkedFans = 0;
      let checkedCount = 0;
      for (const r of races) {
        if (state.checkedRaces.has(`${state.charId}:${r.id}`)) {
          checkedCount++;
          checkedFans += Number(String(r.fans).replace(/,/g, "")) || 0;
        }
      }

      racesCard.innerHTML = `
        <div class="card-head">
          <div>
            <h2>${tr.recRaces}</h2>
            <p class="muted">${tr.recRacesSub(c.name, activeCat)}</p>
          </div>
          <span class="tag green">${
            checkedCount
              ? tr.selectedFans(checkedFans.toLocaleString(), checkedCount, races.length)
              : tr.nonGoalPicks(races.length)
          }</span>
        </div>
        <div class="races-grid">
          ${races
            .map((r) => {
              const key = `${state.charId}:${r.id}`;
              const isChecked = state.checkedRaces.has(key);
              return `
                <label class="race-card ${isChecked ? "checked" : ""}">
                  <input type="checkbox" data-rkey="${key}" ${isChecked ? "checked" : ""} />
                  <div class="race-body">
                    <div class="race-top">
                      <span class="yr-badge yr-${r.year}">${r.year}</span>
                      <strong>${r.name}</strong>
                      <span class="tag">${r.grade}</span>
                    </div>
                    <div class="race-meta">
                      <span>${r.slot}</span> • <span>${r.surface} ${r.dist}</span> • <strong>+${r.fans} Fans</strong>
                    </div>
                    <div class="race-reason">${r.reason}</div>
                  </div>
                </label>
              `;
            })
            .join("")}
        </div>
        <div class="callout">${tr.raceTimingTipHtml}</div>
      `;

      racesCard.querySelectorAll("input[type='checkbox']").forEach((cb) => {
        cb.addEventListener("change", () => {
          if (cb.checked) state.checkedRaces.add(cb.dataset.rkey);
          else state.checkedRaces.delete(cb.dataset.rkey);
          renderDetail();
        });
      });
    }
  }

  // Mobile picker toggle & fixed button
  if (mobileTogglePicker) {
    mobileTogglePicker.addEventListener("click", () => {
      state.mobilePickerOpen = !state.mobilePickerOpen;
      syncMobilePickerUI();
    });
  }
  if (mobileFab) {
    mobileFab.addEventListener("click", () => {
      state.mobilePickerOpen = !state.mobilePickerOpen;
      syncMobilePickerUI();
      if (state.mobilePickerOpen && selectorCard) {
        selectorCard.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // Events
  charSearch.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderSelector();
  });

  catFilters.querySelectorAll(".f-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      catFilters.querySelectorAll(".f-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.catFilter = btn.dataset.cat;
      renderSelector();
    });
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.mode = btn.dataset.mode;
      renderDetail();
    });
  });

  // Sources & Credits Popup Modal
  const openSourcesBtn = document.getElementById("open-sources");
  const closeSourcesBtn = document.getElementById("close-sources");
  const sourcesModal = document.getElementById("sources-modal");
  if (openSourcesBtn && sourcesModal) {
    openSourcesBtn.addEventListener("click", () => sourcesModal.classList.remove("hidden"));
    if (closeSourcesBtn) {
      closeSourcesBtn.addEventListener("click", () => sourcesModal.classList.add("hidden"));
    }
    sourcesModal.addEventListener("click", (e) => {
      if (e.target === sourcesModal) sourcesModal.classList.add("hidden");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") sourcesModal.classList.add("hidden");
    });
  }

  // Language Switcher (EN ⇄ ID)
  const langSwitchBtn = document.getElementById("lang-switch");
  if (langSwitchBtn) {
    langSwitchBtn.addEventListener("click", () => {
      state.lang = state.lang === "en" ? "id" : "en";
      try { localStorage.setItem("gm_lang", state.lang); } catch {}
      applyStaticI18n();
      renderSelector();
      renderDetail();
    });
  }

  applyStaticI18n();
  renderSelector();
  renderDetail();
})();
