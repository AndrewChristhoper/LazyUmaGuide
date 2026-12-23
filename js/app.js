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
    scenario: (typeof localStorage !== "undefined" && localStorage.getItem("gm_scenario")) || "gm", // "gm" | "gc"
    charId: "mcqueen",
    mode: "cm",
    rarity: "All",
    catFilter: "All",
    search: "",
    oguriLong: false,
    mobilePickerOpen: false,
    myLB: "any", // "any" | 0..4 (4 = MLB)
    checkedSkills: new Set(),
    checkedRaces: new Set(),
    selectedDeckMap: {},    // charId -> Array of "rarity|cleanName" (max 6)
    selectedParentsMap: {}  // charId -> Array of parent label strings (max 2)
  };

  // Support Card signature & hint skills (used to dynamically update Skills from your selected deck)
  const CARD_SKILLS = {
    "light hello": ["Playtime's Over!", "Tail Held High", "Energy & Token Boost (Pal)"],
    "progenitors and guides": ["Ramp Up", "Corner Adept ○", "Straightaway Adept", "Uma Stan", "Sprint/Mile/Medium Corners ○"],
    "kitasan black": ["Professor of Curvature", "Corner Recovery ○", "Straightaway Recovery", "Corner Adept ○", "Long Corners ○"],
    "jungle pocket": ["Outer Swell", "Homestretch Haste", "Fighter", "Tokyo Racecourse ○"],
    "sakura laurel": ["Medium/Long Velocity", "Corner Adept ○", "Deep Breaths"],
    "biko pegasus": ["Up-Tempo", "Slick Surge", "Sprint/Mile Velocity"],
    "maruzensky": ["Top Runner", "Front Runner Corners ○", "Early Lead"],
    "super creek": ["Swinging Maestro", "Corner Recovery ○", "Firm Conditions ○", "Ramp Up", "Deep Breaths"],
    "satono diamond": ["Long Recovery", "Corner Recovery ○", "Long Corners ○"],
    "rice shower": ["Swinging Maestro", "Subdued Front Runners / Pace Chasers", "Flustered Pace Chasers"],
    "fine motion": ["Speed Star", "Calm and Collected", "Right-Handed ○", "Up-Tempo"],
    "mejiro ramonu": ["Tail Held High", "Corner Adept ○", "Mile/Medium Velocity"],
    "mr. c.b.": ["Straightaway Spurt", "End Closer Corners ○", "End Closer Straightaways ○"],
    "vodka": ["Breath of Fresh Air", "Straightaway Recovery", "Late Surger Corners ○"],
    "mihono bourbon": ["Concentration", "Front Runner Straightaways ○"],
    "yamanin zephyr": ["Mile Corners ○", "Pace Chaser Straightaways ○"],
    "haru urara": ["Dirt Corners ○", "Homestretch Haste"],
    "symboli rudolf": ["Professor of Curvature", "Subdued Front Runners / Pace Chasers", "Tether"],
    "sweep tosho": ["Straightaway Adept", "Lone Wolf", "Slipstream", "Trick (Rear)"],
    "king halo": ["Sprint Corners ○", "Homestretch Haste"],
    "eishin flash": ["Medium Straightaways ○", "Late Surger Corners ○"],
    "mayano top gun": ["Corner Recovery ○", "Long Corners ○", "Firm Conditions ○"],
    "manhattan cafe": ["Corner Recovery ○", "Long Corners ○", "Stamina Siphon"],
    "hishi amazon": ["Straightaway Spurt", "Outer Swell", "End Closer Corners ○"],
    "daitaku helios": ["Mile Corners ○", "Slipstream"],
    "yukino bijin": ["No Stopping Me!", "Medium Corners ○"],
    "marvelous sunday": ["Tail Held High", "Ramp Up", "Hesitant Pace Chasers"],
    "agnes tachyon": ["Medium Corners ○", "Pace Chaser Straightaways ○", "Corner Recovery ○"],
    "fuji kiseki": ["Mile Corners ○", "Flustered Front Runners", "Pace Chaser Corners ○"],
    "air groove": ["Hesitant Front Runners / Pace Chasers", "Flustered Front Runners"]
  };

  // Build Global Parent Uma Catalog dynamically from ALL 50 trainees in ALL_CHARS
  // (preserves rich hand-tuned entries for top meta parents and auto-populates all remaining trainees)
  const META_PARENT_OVERRIDES = {
    maru_swim: { label: "Maruzensky (Red Shift / LP1211-M)", unique: "Red Shift / LP1211-M (Inherited Accel)", sparks: ["Corner Adept ○", "Mile/Medium Corners ○"] },
    seiun_sky: { label: "Seiun Sky (Angling x Scheming)", unique: "Angling x Scheming (Front Accel)", sparks: ["Groundwork", "Front Runner Corners ○"] },
    mejiro_ryan: { label: "Mejiro Ryan (Let's Pump Some Iron!)", unique: "Let's Pump Some Iron! (Late/End Accel)", sparks: ["Late Surger Corners ○", "Outer Swell"] },
    mejiro_dober: { label: "Mejiro Dober (Beyond the Horizon)", unique: "Beyond the Horizon (Final Corner Accel)", sparks: ["Late Surger Corners ○", "Medium Corners ○"] },
    taiki_shuttle: { label: "Taiki Shuttle (Shooting for Victory!)", unique: "Shooting for Victory! (Sprint/Mile Accel)", sparks: ["Mile Corners ○", "Pace Chaser Corners ○"] },
    nishino_flower: { label: "Nishino Flower (Blooming Tsubomi)", unique: "Blooming Tsubomi (Sprint/Mile Pace Accel)", sparks: ["Sprint/Mile Corners ○", "Head-On"] },
    el_condor_pasa: { label: "El Condor Pasa (Corazón ☆ Ardiente)", unique: "Corazón ☆ Ardiente (Mile/Dirt Accel)", sparks: ["Dirt Corners ○", "Pace Chaser Corners ○"] },
    gold_ship: { label: "Gold Ship (Summer '564' / Anchors Aweigh)", unique: "564 / Anchors Aweigh (Gold Trigger / Surge)", sparks: ["Long Corners ○", "Straightaway Spurt"] },
    super_creek: { label: "Super Creek (Pure Heart)", unique: "Pure Heart (Mid-Race Recovery)", sparks: ["Corner Recovery ○", "Long Corners ○"] },
    mcqueen: { label: "Mejiro McQueen (Duty of Dignity)", unique: "The Duty of Dignity Calls (Long Hold)", sparks: ["Long Straightaways ○", "Pace Chaser Corners ○"] },
    symboli_rudolf: { label: "Symboli Rudolf (Emperor's Might)", unique: "Behold Thine Emperor's Divine Might", sparks: ["Tether", "Subdued Pace Chasers"] },
    oguri: { label: "Christmas Oguri Cap (Festive Miracle / Triumphant Pulse)", unique: "Triumphant Pulse / Festive Miracle", sparks: ["Triple 7s", "Corner Recovery ○"] },
    smart_falcon: { label: "Smart Falcon (SPARKLE)", unique: "SPARKLE (Dirt / Front Lead)", sparks: ["Groundwork", "Dirt Corners ○"] },
    narita_taishin: { label: "Narita Taishin (Nemesis)", unique: "Nemesis (End Closer Surge)", sparks: ["Straightaway Spurt", "End Closer Corners ○"] }
  };

  const RAW_HORSES_BY_ID = {};
  if (window.GM_DATA && Array.isArray(window.GM_DATA.horses)) {
    for (const h of window.GM_DATA.horses) RAW_HORSES_BY_ID[h.id] = h;
  }

  const PARENT_CATALOG = ORDER.map((id) => {
    const c = ALL_CHARS[id];
    if (META_PARENT_OVERRIDES[id]) {
      return { id, ...META_PARENT_OVERRIDES[id] };
    }
    const raw = RAW_HORSES_BY_ID[id];
    const uniqRaw = raw && raw.uniqueSkill ? raw.uniqueSkill.split(" — ")[0] : `${c.name} Unique`;
    const sparks =
      raw && raw.parents && raw.parents.whites && raw.parents.whites.length
        ? raw.parents.whites.slice(0, 2)
        : [`${c.raceCategory || "Medium"} Corners ○`, `${c.style} Corners ○`];
    return {
      id,
      label: `${c.name} (${uniqRaw})`,
      unique: `${uniqRaw} (Inherited Unique)`,
      sparks
    };
  });

  // Normalize base Uma name (strips outfits/variants like "Christmas", "(Wedding)", "(New Year)", "(Swimsuit)", etc.)
  function baseUmaName(name) {
    return String(name || "")
      .replace(/\[.*?\]\s*/g, "")
      .replace(/\s*\(.*?\)\s*/g, " ")
      .replace(/^(christmas|wedding|summer|swimsuit|new year|valentine|halloween|fantasy)\s+/i, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }
  function isSameUma(traineeName, candidateName) {
    const a = baseUmaName(traineeName);
    const b = baseUmaName(candidateName);
    return Boolean(a && b && (a === b || b.includes(a) || a.includes(b)));
  }

  // Transform a trainee's deck for Grand Concert (Light Hello Pal + Agnes Tachyon Speed core)
  function getScenarioDeck(c) {
    if (state.scenario !== "gc") return { comp: c.deckComp, deck: c.deck };
    const filtered = c.deck
      .filter((grp) => !/scenario link/i.test(grp.slot))
      .map((grp) => {
        if (/speed/i.test(grp.slot)) {
          const hasTachyon = grp.cards.some((x) => cleanName(x.name) === "agnes tachyon" && x.rarity === "SSR");
          const cards = hasTachyon ? grp.cards : [{ name: "Agnes Tachyon", rarity: "SSR" }, ...grp.cards];
          return { ...grp, cards };
        }
        return grp;
      });
    return {
      comp: "2 Speed / 2 Wit / 1 Pal (Light Hello) / 1 Flex",
      deck: [
        {
          slot: "Pal — Scenario Link (1)",
          cards: [
            { name: "Light Hello", rarity: "SSR" },
            { name: "Light Hello (Budget Pal)", rarity: "R" }
          ]
        },
        ...filtered
      ]
    };
  }

  function getDefaultDeckKeys(c) {
    const picked = [];
    const { deck } = getScenarioDeck(c);
    for (const grp of deck) {
      const m = grp.slot.match(/\((\d+)/);
      const count = m ? Number(m[1]) : 1;
      const validCards = grp.cards.filter((card) => !isSameUma(c.name, card.name));
      for (let i = 0; i < Math.min(count, validCards.length); i++) {
        if (picked.length < 6) {
          const card = validCards[i];
          const k = `${card.rarity}|${cleanName(card.name)}`;
          if (!picked.includes(k)) picked.push(k);
        }
      }
    }
    return picked;
  }

  function getSelectedDeckKeys(c) {
    const mapKey = `${state.scenario}:${c.id}`;
    if (!state.selectedDeckMap[mapKey]) {
      state.selectedDeckMap[mapKey] = getDefaultDeckKeys(c);
    } else {
      state.selectedDeckMap[mapKey] = state.selectedDeckMap[mapKey].filter(
        (k) => !isSameUma(c.name, k.split("|")[1] || "")
      );
    }
    return state.selectedDeckMap[mapKey];
  }

  function getSelectedParents(c) {
    if (!state.selectedParentsMap[c.id]) {
      state.selectedParentsMap[c.id] = (c.parents && c.parents.umas ? c.parents.umas : [])
        .filter((u) => !isSameUma(c.name, u))
        .slice(0, 2);
    } else {
      state.selectedParentsMap[c.id] = state.selectedParentsMap[c.id].filter((u) => !isSameUma(c.name, u));
    }
    return state.selectedParentsMap[c.id];
  }

  function findParentEntry(label) {
    const exact = PARENT_CATALOG.find((p) => p.label === label);
    if (exact) return exact;
    const b = baseUmaName(label);
    return PARENT_CATALOG.find((p) => {
      const pb = baseUmaName(p.label);
      return b && pb && (pb === b || b.includes(pb) || pb.includes(b));
    });
  }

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
    setText("i18n-pill", state.scenario === "gc" ? tr.pillBadgeGC : tr.pillBadge);
    setText("i18n-title", tr.appTitle);
    setText("i18n-selected-uma", tr.selectedUma);
    setText("i18n-quickref-title", state.scenario === "gc" ? tr.gcQuickRefTitle : tr.quickRefTitle);
    const quickBody = document.getElementById("quick-ref-body");
    if (quickBody) {
      if (state.scenario === "gc") {
        quickBody.innerHTML = `
          <div class="ref-grid">
            <div class="ref-item red">
              <strong>5 Performance Tokens</strong>
              <span>Dance, Passion, Vocal, Visual &amp; Composure. Keep all 5 balanced (avoid dropping below ~10) so you never get stuck buying Lessons/Songs.</span>
            </div>
            <div class="ref-item yellow">
              <strong>Song Saving Trick</strong>
              <span>Hold a newly unlocked Song right before a Concert and buy it immediately after so it counts toward the next Concert cycle (target 18–23 songs).</span>
            </div>
            <div class="ref-item blue">
              <strong>Scenario Link Characters</strong>
              <span><strong>Light Hello</strong> (Mandatory Pal), <strong>Agnes Tachyon</strong>, <strong>Silence Suzuka</strong>, <strong>Smart Falcon</strong>, and <strong>Mihono Bourbon</strong> boost token gains.</span>
            </div>
          </div>
          <p class="muted small" style="margin-top:10px;">
            <strong>Grand Concert Finale:</strong> Minimize optional races to preserve Performance Token turns—culminating in <em>GIRLS' LEGEND U</em>.
          </p>
        `;
      } else {
        quickBody.innerHTML = `
          <div class="ref-grid">
            <div class="ref-item red">
              <strong>Darley Arabian (Red)</strong>
              <span>${tr.refDarley}</span>
            </div>
            <div class="ref-item yellow">
              <strong>Byerley Turk (Yellow)</strong>
              <span>${tr.refByerley}</span>
            </div>
            <div class="ref-item blue">
              <strong>Godolphin Barb (Blue)</strong>
              <span>${tr.refGodolphin}</span>
            </div>
          </div>
          <p class="muted small" style="margin-top:10px;">${tr.refSlotRuleHtml}</p>
        `;
      }
    }
    const capsEl = document.getElementById("scenario-caps");
    if (capsEl) {
      capsEl.innerHTML =
        state.scenario === "gc"
          ? "Caps: <strong>SPD 1600</strong> • <strong>STA 1300</strong> • <strong>POW 1300</strong> • <strong>GUT 1500</strong> • <strong>WIT 1300</strong>"
          : "Caps: <strong>SPD 1500</strong> • <strong>STA 1400</strong> • <strong>POW 1500</strong> • <strong>GUT 1300</strong> • <strong>WIT 1300</strong>";
    }
    document.documentElement.setAttribute("data-scenario", state.scenario);
    const sw = document.getElementById("scenario-switch");
    if (sw) {
      sw.classList.toggle("is-gc", state.scenario === "gc");
      sw.querySelectorAll(".scenario-btn").forEach((b) => {
        const active = b.dataset.scenario === state.scenario;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
    }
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
    const entry = findParentEntry(label);
    if (entry && ASSETS.umas[entry.id]) return ASSETS.umas[entry.id];
    const b = baseUmaName(label);
    for (const id of ORDER) {
      if (baseUmaName(ALL_CHARS[id].name) === b && ASSETS.umas[id]) return ASSETS.umas[id];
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
    const isGC = state.scenario === "gc";
    const deckTipText = isGC ? tr.gcDeckTip : (fId && fId.deckTip) || c.deckTip;
    const skillNoteText = (fId && fId.skillNote) || c.skillNote;
    const gcStrategy = isId
      ? [
          {
            year: "Tahun Junior",
            bullets: [
              "Bangun friendship & outing Light Hello lebih awal; incar 3–4 lagu pertama sebelum Konser 1.",
              "Jaga keseimbangan 5 Performance Token (jangan biarkan ada warna di bawah ~10)."
            ]
          },
          {
            year: "Tahun Classic",
            bullets: [
              "Beli Technique untuk membuka lagu Friendship / Stat Mastery; gunakan trik Song Saving di sekitar jadwal Konser.",
              "Hindari balapan opsional yang tidak perlu agar giliran pengumpulan Performance Token maksimal."
            ]
          },
          {
            year: "Tahun Senior",
            bullets: [
              "Dorong Speed hingga 1.500–1.600 & Wit 1.200+ lewat tumpukan pasif 18–23 lagu menuju GIRLS' LEGEND U.",
              "Manfaatkan Skill Point Bonus dari kartu & lagu untuk memborong skill setelah Final."
            ]
          }
        ]
      : [
          {
            year: "Junior Year",
            bullets: [
              "Build support friendship & Light Hello outings early; aim for your first 3–4 songs before Concert 1.",
              "Keep all 5 Performance Tokens balanced (avoid letting any token drop below ~10)."
            ]
          },
          {
            year: "Classic Year",
            bullets: [
              "Buy Techniques to unlock Friendship / Stat Mastery songs; use Song Saving right around Concert turns.",
              "Minimize optional racing—extra races waste valuable Performance Token turns."
            ]
          },
          {
            year: "Senior Year",
            bullets: [
              "Leverage 18–23 stacked Song passives to push Speed toward 1,500–1,600 and Wit 1,200+ for GIRLS' LEGEND U.",
              "Spend accumulated Skill Points from lessons and concerts after the Final."
            ]
          }
        ];
    const strategyList = isGC
      ? gcStrategy
      : (fId && fId.strategy) ||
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
              <span class="tag amber">${isGC ? "Grand Concert" : "Grandmasters"}</span>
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

    // 2. Target Stats + Goddess / Concert Targets + Training Strategy (Merged)
    const rawStatRows = c.supportsLongToggle && state.oguriLong ? c.statsLong : c.stats;
    const statRows = isGC
      ? rawStatRows.map((s) =>
          s.label === "Speed" && c.id !== "nature"
            ? { ...s, target: "1,450–1,600", pct: 98 }
            : s
        )
      : rawStatRows;
    const scenarioBoxHtml = isGC
      ? `
      <div class="goddess-box">
        <h3>${tr.gcTargetTitle}</h3>
        <div class="gc-token-pills">
          <span class="tk-pill tk-dance">Dance</span>
          <span class="tk-pill tk-passion">Passion</span>
          <span class="tk-pill tk-vocal">Vocal</span>
          <span class="tk-pill tk-visual">Visual</span>
          <span class="tk-pill tk-composure">Composure</span>
        </div>
        <div class="small"><strong>${tr.gcSongGoal}</strong></div>
        <p class="muted small" style="margin-top:4px;">${tr.gcSongNote}</p>
      </div>`
      : `
      <div class="goddess-box">
        <h3>${tr.goddessTarget}</h3>
        <div class="goddess-pills">
          ${c.goddess.levels
            .map((g) => `<span class="g-pill ${g.color}">${g.name}: Lv ${g.lv}</span>`)
            .join("")}
        </div>
        <div class="small"><strong>${tr.finalSelection}</strong> ${c.goddess.finalPick}</div>
        <p class="muted small" style="margin-top:4px;">${goddessNoteText}</p>
      </div>`;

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

      ${scenarioBoxHtml}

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

    // 3. Support Deck (SSR / SR / R — Interactive up to 6 cards, scenario-aware)
    const { comp: activeDeckComp, deck: activeDeckGroups } = getScenarioDeck(c);
    const selectedDeck = getSelectedDeckKeys(c);
    deckCard.innerHTML = `
      <div class="card-head">
        <div>
          <h2>${tr.supportDeck}</h2>
          <p class="muted">${tr.composition} <strong>${activeDeckComp}</strong></p>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span class="tag green">${tr.selectedDeckCount(selectedDeck.length)}</span>
          <button class="mini-reset-btn" id="reset-deck-btn" type="button">${tr.resetBtn}</button>
          <div class="rarity-bar">
            ${["All", "SSR", "SR", "R"]
              .map((r) => `<button class="r-btn ${state.rarity === r ? "active" : ""}" data-r="${r}">${r === "All" ? tr.showAll : r}</button>`)
              .join("")}
          </div>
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
        <span class="muted small" style="margin-left:auto;">${tr.deckSelectHint}</span>
      </div>
      <div class="deck-groups">
        ${activeDeckGroups
          .map((grp) => {
            const visible = grp.cards.filter(
              (card) => !isSameUma(c.name, card.name) && (state.rarity === "All" || card.rarity === state.rarity)
            );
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
                            const cKey = `${card.rarity}|${cleanName(card.name)}`;
                            const isSel = selectedDeck.includes(cKey);
                            return `<button type="button" class="card-chip ${isSel ? "selected" : ""} ${locked ? "lb-locked" : ""}" data-ckey="${cKey}" title="${lb.text}">
                              ${isSel ? `<span class="sel-check">✓</span>` : ""}
                              ${thumb ? `<img class="card-thumb" src="${thumb}" alt="" loading="lazy" />` : ""}
                              <span class="rar rar-${card.rarity}">${card.rarity}</span>${card.name}
                              <span class="lb-tag lb-${lb.min}">${locked ? tr.needs : ""}${lb.label}</span>
                            </button>`;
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

    const resetDeckBtn = document.getElementById("reset-deck-btn");
    if (resetDeckBtn) {
      resetDeckBtn.addEventListener("click", () => {
        state.selectedDeckMap[`${state.scenario}:${c.id}`] = getDefaultDeckKeys(c);
        renderDetail();
      });
    }
    deckCard.querySelectorAll(".card-chip[data-ckey]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.ckey;
        const cur = getSelectedDeckKeys(c);
        const idx = cur.indexOf(key);
        if (idx >= 0) {
          cur.splice(idx, 1);
        } else {
          if (cur.length >= 6) cur.shift();
          cur.push(key);
        }
        renderDetail();
      });
    });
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

    // 3b. Recommended Parents (Interactive up to 2 parents + picker dropdown, excluding self)
    const selectedParents = getSelectedParents(c);
    if (parentsCard && c.parents) {
      // Combine trainee's recommended parents + any custom parents user added, excluding the trainee herself
      const displayedParents = [...new Set([...(c.parents.umas || []), ...selectedParents])].filter(
        (u) => !isSameUma(c.name, u)
      );
      const selectableCatalog = PARENT_CATALOG.filter((p) => !isSameUma(c.name, p.label));
      parentsCard.innerHTML = `
        <div class="card-head">
          <div>
            <h2>${tr.recParents}</h2>
            <p class="muted">${tr.recParentsSub}</p>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="tag green">${tr.selectedParentsCount(selectedParents.length)}</span>
            <button class="mini-reset-btn" id="reset-parents-btn" type="button">${tr.resetBtn}</button>
          </div>
        </div>
        <div class="parent-list">
          <div class="parent-box">
            <strong class="p-label">${tr.recParentUmas}</strong>
            <div class="parent-uma-chips">
              ${displayedParents
                .map((u) => {
                  const pImg = findParentPortrait(u);
                  const isSel = selectedParents.includes(u);
                  return `<button type="button" class="parent-uma-chip ${isSel ? "selected" : ""}" data-plabel="${u.replace(/"/g, "&quot;")}">
                    ${isSel ? `<span class="sel-check">✓</span>` : ""}
                    ${pImg ? `<img src="${pImg}" alt="" loading="lazy" />` : ""}${u}
                  </button>`;
                })
                .join("")}
            </div>
            <div class="parent-picker-row">
              <select id="add-parent-select" aria-label="Pick another Global parent">
                <option value="">${tr.addOtherParent}</option>
                ${selectableCatalog.map((p) => `<option value="${p.label.replace(/"/g, "&quot;")}">${p.label}</option>`).join("")}
              </select>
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

      const resetParentsBtn = document.getElementById("reset-parents-btn");
      if (resetParentsBtn) {
        resetParentsBtn.addEventListener("click", () => {
          state.selectedParentsMap[c.id] = (c.parents.umas || [])
            .filter((u) => !isSameUma(c.name, u))
            .slice(0, 2);
          renderDetail();
        });
      }
      parentsCard.querySelectorAll(".parent-uma-chip[data-plabel]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const lbl = btn.dataset.plabel;
          const cur = getSelectedParents(c);
          const idx = cur.indexOf(lbl);
          if (idx >= 0) {
            cur.splice(idx, 1);
          } else {
            if (cur.length >= 2) cur.shift();
            cur.push(lbl);
          }
          renderDetail();
        });
      });
      const addParentSel = document.getElementById("add-parent-select");
      if (addParentSel) {
        addParentSel.addEventListener("change", () => {
          if (!addParentSel.value) return;
          const cur = getSelectedParents(c);
          if (!cur.includes(addParentSel.value)) {
            if (cur.length >= 2) cur.shift();
            cur.push(addParentSel.value);
          }
          renderDetail();
        });
      }
    }

    // 4. Priority Skills + Live Optional Skills driven by Selected Support Cards & Selected Parents
    // Build live pool of skills from selected deck & selected parents
    const liveSources = []; // { skill, sourceType: 'card'|'parent', sourceName }
    for (const cKey of selectedDeck) {
      const cardName = cKey.split("|")[1] || "";
      const displayCard = cardName.replace(/\b\w/g, (ch) => ch.toUpperCase());
      for (const sk of CARD_SKILLS[cardName] || []) {
        liveSources.push({ skill: sk, sourceType: "card", sourceName: displayCard });
      }
    }
    for (const pLabel of selectedParents) {
      const entry = findParentEntry(pLabel);
      const shortParent = pLabel.split(" (")[0];
      if (entry) {
        liveSources.push({ skill: entry.unique, sourceType: "parent", sourceName: shortParent });
        for (const sp of entry.sparks) {
          liveSources.push({ skill: sp, sourceType: "parent", sourceName: shortParent });
        }
      } else {
        liveSources.push({ skill: pLabel, sourceType: "parent", sourceName: shortParent });
      }
    }

    function matchSourceForSkill(skillText) {
      const low = skillText.toLowerCase();
      for (const item of liveSources) {
        const keyWord = item.skill.split(" (")[0].replace(/○/g, "").trim().toLowerCase();
        if (keyWord.length >= 4 && low.includes(keyWord)) return item;
      }
      return null;
    }

    // Dynamic Optional Skills:
    // 1) Always surface Inherited Uniques from Selected Parents first (so parent swaps show immediately)
    // 2) Then round-robin 1–2 skills from each Selected Support Card (most recently selected first, up to 10 total)
    const impJoined = c.skills.join(" ").toLowerCase();
    const dynamicOpt = [];
    const seenOpt = new Set();
    const pushOpt = (item) => {
      if (dynamicOpt.length >= 10) return;
      const base = item.skill.split(" (")[0].replace(/○/g, "").trim().toLowerCase();
      if (seenOpt.has(base) || (base.length >= 4 && impJoined.includes(base))) return;
      seenOpt.add(base);
      dynamicOpt.push(item);
    };

    // Parents' uniques first
    for (const pLabel of selectedParents) {
      const entry = findParentEntry(pLabel);
      const shortParent = pLabel.split(" (")[0];
      if (entry) {
        pushOpt({ skill: entry.unique, sourceType: "parent", sourceName: shortParent });
      }
    }
    // Round-robin across selected cards (newest selection first) so every card is represented
    const cardLists = [...selectedDeck].reverse().map((cKey) => {
      const cardName = cKey.split("|")[1] || "";
      const displayCard = cardName.replace(/\b\w/g, (ch) => ch.toUpperCase());
      return (CARD_SKILLS[cardName] || []).map((sk) => ({ skill: sk, sourceType: "card", sourceName: displayCard }));
    });
    for (let round = 0; round < 3; round++) {
      for (const list of cardLists) {
        if (list[round]) pushOpt(list[round]);
      }
    }
    // Parent white sparks if room remains
    for (const pLabel of selectedParents) {
      const entry = findParentEntry(pLabel);
      const shortParent = pLabel.split(" (")[0];
      if (entry) {
        for (const sp of entry.sparks) pushOpt({ skill: sp, sourceType: "parent", sourceName: shortParent });
      }
    }
    // Fill with static safe optional picks if fewer than 6 dynamic ones matched
    for (const sk of c.optionalSkills || []) {
      if (dynamicOpt.length >= 6) break;
      const base = sk.split(" (")[0].replace(/○/g, "").trim().toLowerCase();
      if (!seenOpt.has(base)) {
        seenOpt.add(base);
        dynamicOpt.push({ skill: sk, sourceType: "uma", sourceName: tr.safePicks });
      }
    }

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
            const match = matchSourceForSkill(sk);
            const srcBadge = match
              ? `<span class="skill-src ${match.sourceType === "card" ? "from-card" : "from-parent"}">${
                  match.sourceType === "card" ? tr.fromCard : tr.fromParent
                }: ${match.sourceName}</span>`
              : "";
            return `
              <li>
                <label class="skill-item ${checked ? "checked" : ""}">
                  <input type="checkbox" data-key="${key}" ${checked ? "checked" : ""} />
                  ${icon ? `<img class="skill-icon" src="${icon}" alt="" />` : ""}
                  <span><strong>${i + 1}.</strong> ${sk}${srcBadge}</span>
                </label>
              </li>
            `;
          })
          .join("")}
      </ul>
      ${
        dynamicOpt.length
          ? `
        <hr class="section-divider" />
        <div class="opt-skill-head">
          <h3>${tr.optionalSkills}</h3>
          <span class="tag amber">${tr.dynamicOptSub}</span>
        </div>
        <ul class="skill-list" style="margin-bottom:10px;">
          ${dynamicOpt
            .map((item, i) => {
              const key = `${state.charId}:opt:${item.skill}`;
              const checked = state.checkedSkills.has(key);
              const icon = getSkillIcon(item.skill);
              const badgeCls = item.sourceType === "card" ? "from-card" : item.sourceType === "parent" ? "from-parent" : "from-uma";
              const badgeTxt =
                item.sourceType === "card"
                  ? `${tr.fromCard}: ${item.sourceName}`
                  : item.sourceType === "parent"
                  ? `${tr.fromParent}: ${item.sourceName}`
                  : item.sourceName;
              return `
                <li>
                  <label class="skill-item ${checked ? "checked" : ""}">
                    <input type="checkbox" data-key="${key.replace(/"/g, "&quot;")}" ${checked ? "checked" : ""} />
                    ${icon ? `<img class="skill-icon" src="${icon}" alt="" />` : ""}
                    <span>${item.skill}<span class="skill-src ${badgeCls}">${badgeTxt}</span></span>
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
        <div class="callout ${isGC ? "warn" : ""}">${isGC ? tr.gcRaceWarnHtml : tr.raceTimingTipHtml}</div>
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

  // Scenario Switcher (Grandmasters ⇄ Grand Concert) with curtain overlay + staggered card animation
  const quickRefCard = document.getElementById("quick-ref");
  const transitionOverlay = document.getElementById("scenario-transition");
  const stLogo = document.getElementById("st-logo");
  const stTitle = document.getElementById("st-title");
  const stSub = document.getElementById("st-sub");

  function triggerScenarioAnimation(targetScenario) {
    if (transitionOverlay) {
      const isGC = targetScenario === "gc";
      if (stLogo) stLogo.src = isGC ? "assets/scenarios/gc.png" : "assets/scenarios/gm.png";
      if (stTitle) stTitle.textContent = isGC ? "Grand Concert" : "Grandmasters";
      if (stSub) {
        stSub.textContent = isGC
          ? state.lang === "id"
            ? "Token Performa • Lagu • Light Hello"
            : "Performance Tokens • Songs • Light Hello"
          : state.lang === "id"
          ? "Tiga Dewi • Fragmen • Progenitors & Guides"
          : "Three Goddesses • Fragments • Progenitors & Guides";
      }
      transitionOverlay.classList.remove("playing", "to-gc");
      if (isGC) transitionOverlay.classList.add("to-gc");
      void transitionOverlay.offsetWidth;
      transitionOverlay.classList.add("playing");
    }

    const cards = [summaryCard, quickRefCard, deckCard, parentsCard, statsCard, skillsCard, racesCard].filter(Boolean);
    cards.forEach((el, i) => {
      el.classList.remove("scenario-anim");
      el.style.animationDelay = `${i * 55}ms`;
      void el.offsetWidth; // force reflow so animation replays smoothly
      el.classList.add("scenario-anim");
    });
  }
  document.querySelectorAll(".scenario-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.scenario;
      if (next === state.scenario) return;
      state.scenario = next;
      try { localStorage.setItem("gm_scenario", state.scenario); } catch {}
      applyStaticI18n();
      renderDetail();
      triggerScenarioAnimation(next);
    });
  });

  // Light / Dark Theme Switcher
  const themeSwitchBtn = document.getElementById("theme-switch");
  const themeIconEl = document.getElementById("theme-icon");
  const themeLabelEl = document.getElementById("theme-label");
  function applyTheme(mode) {
    const isDark = mode === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    if (themeIconEl) themeIconEl.textContent = isDark ? "☀️" : "🌙";
    if (themeLabelEl) {
      themeLabelEl.textContent =
        state.lang === "id" ? (isDark ? "Terang" : "Gelap") : isDark ? "Light" : "Dark";
    }
  }
  const savedTheme =
    (typeof localStorage !== "undefined" && localStorage.getItem("gm_theme")) ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  let currentTheme = savedTheme;
  if (themeSwitchBtn) {
    themeSwitchBtn.addEventListener("click", () => {
      currentTheme = currentTheme === "dark" ? "light" : "dark";
      try { localStorage.setItem("gm_theme", currentTheme); } catch {}
      applyTheme(currentTheme);
    });
  }

  // Language Switcher (EN ⇄ ID)
  const langSwitchBtn = document.getElementById("lang-switch");
  if (langSwitchBtn) {
    langSwitchBtn.addEventListener("click", () => {
      state.lang = state.lang === "en" ? "id" : "en";
      try { localStorage.setItem("gm_lang", state.lang); } catch {}
      applyStaticI18n();
      applyTheme(currentTheme);
      renderSelector();
      renderDetail();
    });
  }

  applyTheme(currentTheme);
  applyStaticI18n();
  renderSelector();
  renderDetail();
})();
