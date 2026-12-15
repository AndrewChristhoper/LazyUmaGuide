// Additional Global Trainees Roster (14 more verified Global trainees -> 34 total)
// Includes all Global versions of Air Groove (Original & Wedding) and Haru Urara (Original & New Year)
(function () {
  const moreHorses = [
    {
      id: "air_groove",
      name: "Air Groove",
      subtitle: "Empress Road (Medium / Pace & Late)",
      surface: "Turf",
      distances: ["Medium", "Mile"],
      defaultDistance: "Medium",
      style: "Pace Chaser",
      growth: { spd: 10, sta: 0, pow: 20, gut: 0, wit: 0 },
      uniqueSkill: "Blazing Pride — Late-race velocity surge when overtaking on the final corner.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "pocket_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["creek_sta"],
        altNote: "+20% Power growth means no Power card needed. Swap Super Creek for Sweep Tosho SR / King Halo SR in Mile."
      },
      parents: {
        blues: "9★ Stamina + 9★ Speed (or Power)",
        reds: "Medium or Mile (S-rank)",
        uniques: ["Maruzensky (Red Shift)", "Mejiro Ryan (if Late Surger)"],
        whites: ["Pace Chaser Corners ○", "Medium Corners ○", "Corner Recovery ○"]
      },
      goals: [],
      skills: {
        core: ["Swinging Maestro (Medium)", "Pace Chaser Corners ○", "Professor of Curvature"],
        accel: ["Red Shift (Inherited)", "Head-On (Pace)"],
        velocity: ["Tail Held High", "Speed Star (Fine Motion)", "Medium Straightaways ○"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "air_groove_wedding",
      name: "Air Groove (Wedding)",
      subtitle: "Quercus Civilis (Mile / Medium Pace)",
      surface: "Turf",
      distances: ["Mile", "Medium"],
      defaultDistance: "Mile",
      style: "Pace Chaser",
      growth: { spd: 10, sta: 0, pow: 10, gut: 10, wit: 0 },
      uniqueSkill: "Eternal Bouquet — Mid-race velocity boost when positioned near the front (great for Mile & Medium).",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "biko_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["zephyr_gut"],
        altNote: "Balanced +10% SPD/POW/GUT growth shines in Mile. Swap Yamanin Zephyr for Super Creek when running Medium."
      },
      parents: {
        blues: "9★ Power + 9★ Stamina",
        reds: "Mile or Medium (S-rank)",
        uniques: ["Taiki Shuttle (Shooting for Victory!)", "Maruzensky (Red Shift)"],
        whites: ["Mile Corners ○", "Groundwork (optional)", "Pace Chaser Straightaways ○"]
      },
      goals: [],
      skills: {
        core: ["Shifting Gears / Mile Maven", "Pace Chaser Corners ○", "Professor of Curvature"],
        accel: ["Shooting for Victory! (Inherited)", "Red Shift (Inherited)"],
        velocity: ["Tail Held High", "Speed Star", "Up-Tempo"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "haru_urara",
      name: "Haru Urara",
      subtitle: "Uraran First Prize ♪ (Dirt Sprint / Mile)",
      surface: "Dirt",
      distances: ["Dirt", "Sprint", "Mile"],
      defaultDistance: "Dirt",
      style: "Late Surger",
      growth: { spd: 0, sta: 0, pow: 10, gut: 20, wit: 0 },
      uniqueSkill: "Super-Duper Stoked — Late-race stamina recovery when trailing in Dirt races.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "pocket_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["biko_spd"],
        altNote: "0% Speed growth — run 3 Speed (Kitasan + Pocket + Biko / Sweep Tosho SR) + 2 Wit + Progenitors. Cannot use Haru Urara Guts SSR on trainee Haru Urara."
      },
      parents: {
        blues: "9★ Speed + 9★ Power",
        reds: "Dirt / Mile / Sprint (S-rank)",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "El Condor Pasa / Maruzensky"],
        whites: ["Dirt Corners ○", "Late Surger Corners ○", "Sprint / Mile Corners ○"]
      },
      goals: [],
      skills: {
        core: ["On Your Left! / Furious Feat", "Dirt Corners ○", "Professor of Curvature"],
        accel: ["Let's Pump Some Iron! (Inherited)", "Red Shift (Inherited)"],
        velocity: ["Late Surger Corners ○", "Tail Held High", "Homestretch Haste"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "haru_urara_ny",
      name: "Haru Urara (New Year)",
      subtitle: "First Urara ♪ Saku Sakura (Dirt Mile)",
      surface: "Dirt",
      distances: ["Dirt", "Mile", "Sprint"],
      defaultDistance: "Dirt",
      style: "Late Surger",
      growth: { spd: 0, sta: 0, pow: 20, gut: 10, wit: 0 },
      uniqueSkill: "Blossoming Urara — Late-race velocity & accel surge when pushing forward from mid-pack.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "biko_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["pocket_spd"],
        altNote: "+20% Power / 0% Speed growth makes 3 Speed + 2 Wit + Progenitors ideal. Budget: Sweep Tosho SR + King Halo SR + Marvelous Sunday SR."
      },
      parents: {
        blues: "9★ Speed + 9★ Stamina (or Power)",
        reds: "Dirt or Mile (S-rank)",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "Mejiro Dober / Maruzensky"],
        whites: ["Dirt Corners ○", "Mile Corners ○", "Late Surger Straightaways ○"]
      },
      goals: [],
      skills: {
        core: ["Furious Feat", "Dirt Corners ○", "Professor of Curvature"],
        accel: ["Let's Pump Some Iron! (Inherited)", "Red Shift (Inherited)"],
        velocity: ["Late Surger Corners ○", "Outer Swell", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "special_week",
      name: "Special Week",
      subtitle: "Special Dreamer (Medium / Long)",
      surface: "Turf",
      distances: ["Medium", "Long"],
      defaultDistance: "Long",
      style: "Late Surger",
      growth: { spd: 0, sta: 20, pow: 0, gut: 0, wit: 10 },
      uniqueSkill: "Shooting Star — Strong late-race velocity & acceleration after overtaking.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "laurel_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["pocket_spd"],
        altNote: "+20% Stamina / 0% Speed growth favors 3 Speed + 2 Wit + Progenitors (or swap 3rd Speed for Super Creek in 3200m Long)."
      },
      parents: {
        blues: "9★ Speed + 9★ Power",
        reds: "Long or Medium (S-rank)",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "Mejiro Dober"],
        whites: ["Gourmand (Native for Pace)", "Late Surger Corners ○", "Long Corners ○"]
      },
      goals: [],
      skills: {
        core: ["Gourmand (Native) / Swinging Maestro", "Professor of Curvature", "Long/Medium Corners ○"],
        accel: ["Let's Pump Some Iron! (Inherited)", "No Stopping Me!"],
        velocity: ["Late Surger Corners ○", "Homestretch Haste", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "silence_suzuka",
      name: "Silence Suzuka",
      subtitle: "Silent Innocence (Front / Runaway)",
      surface: "Turf",
      distances: ["Mile", "Medium"],
      defaultDistance: "Mile",
      style: "Front Runner",
      growth: { spd: 20, sta: 0, pow: 0, gut: 10, wit: 0 },
      uniqueSkill: "The View from the Lead Is Mine! — Maintains massive lead into the final straight.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "maru_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["zephyr_gut"],
        altNote: "+20% Speed growth caps Speed easily; add Super Creek if running Runaway in Medium (extra Stamina drain)."
      },
      parents: {
        blues: "9★ Power + 9★ Stamina",
        reds: "Mile or Medium (S-rank)",
        uniques: ["Seiun Sky (Angling x Scheming — Mandatory)", "Swimsuit Maruzensky"],
        whites: ["Groundwork", "Focus / Concentration", "Front Runner Savvy ○", "Early Lead"]
      },
      goals: [],
      skills: {
        core: ["Groundwork + 3 Early Triggers", "Concentration (Native)", "Unrestrained (Native)"],
        accel: ["Angling x Scheming (Seiun Sky Inherit)", "Top Runner"],
        velocity: ["Professor of Curvature", "Front Runner Corners ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "rice_shower",
      name: "Rice Shower",
      subtitle: "Rose Dream (Long Stayer)",
      surface: "Turf",
      distances: ["Long", "Medium"],
      defaultDistance: "Long",
      style: "Pace Chaser",
      growth: { spd: 0, sta: 10, pow: 0, gut: 20, wit: 0 },
      uniqueSkill: "Blue Rose Closer — Strong final-straight overtake burst when 2nd–4th.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "laurel_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["creek_sta"],
        altNote: "0% Speed growth means borrowing MLB Kitasan Black SSR is huge. Cannot use Rice Shower Power/Stamina SSR on trainee Rice Shower."
      },
      parents: {
        blues: "9★ Speed + 9★ Power (or Stamina)",
        reds: "Long (S-rank)",
        uniques: ["Maruzensky (Red Shift)", "Mejiro McQueen / Super Creek"],
        whites: ["Cooldown (Native)", "Long Corners ○", "Pace Chaser Corners ○"]
      },
      goals: [],
      skills: {
        core: ["Swinging Maestro", "Cooldown / Deep Breaths", "Long Corners ○"],
        accel: ["Red Shift (Inherited)", "No Stopping Me!"],
        velocity: ["Professor of Curvature", "Pace Chaser Straightaways ○", "Homestretch Haste"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "el_condor_pasa",
      name: "El Condor Pasa",
      subtitle: "El ☆ Numero 1 (Mile / Medium / Dirt)",
      surface: "Turf",
      distances: ["Mile", "Medium", "Dirt"],
      defaultDistance: "Mile",
      style: "Pace Chaser",
      growth: { spd: 20, sta: 0, pow: 0, gut: 0, wit: 10 },
      uniqueSkill: "Corazón ☆ Ardiente — Strong final-straight speed + accel when top 2 with stamina left.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "biko_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["zephyr_gut"],
        altNote: "+20% Speed / +10% Wit growth makes her super easy to cap in Mile or Dirt."
      },
      parents: {
        blues: "9★ Power + 9★ Stamina",
        reds: "Mile or Dirt (S-rank)",
        uniques: ["Maruzensky (Red Shift)", "Taiki Shuttle (Shooting for Victory!)"],
        whites: ["Mile Corners ○", "Dirt Corners ○", "Pace Chaser Corners ○"]
      },
      goals: [],
      skills: {
        core: ["Pace Chaser Corners ○", "Mile / Dirt Corners ○", "Professor of Curvature"],
        accel: ["Red Shift (Inherited)", "Shooting for Victory! (Inherited)"],
        velocity: ["Speed Star (Fine Motion)", "Tail Held High", "Up-Tempo"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "agnes_tachyon",
      name: "Agnes Tachyon",
      subtitle: "Tach-nology (Medium Pace Chaser)",
      surface: "Turf",
      distances: ["Medium", "Long"],
      defaultDistance: "Medium",
      style: "Pace Chaser",
      growth: { spd: 20, sta: 0, pow: 0, gut: 10, wit: 0 },
      uniqueSkill: "U=ma2 — Built-in massive corner recovery! Saves a whole Stamina card slot in Medium.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "pocket_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["vodka_pow"],
        altNote: "Her unique acts as a built-in Gold Recovery! Cannot use Agnes Tachyon Speed/Wit cards on trainee Tachyon."
      },
      parents: {
        blues: "9★ Power + 9★ Stamina",
        reds: "Medium (S-rank)",
        uniques: ["Maruzensky (Red Shift)", "Mejiro Dober / Taiki Shuttle"],
        whites: ["Medium Corners ○", "Pace Chaser Corners ○", "Corner Recovery ○"]
      },
      goals: [],
      skills: {
        core: ["U=ma2 (Native Gold-tier Recovery)", "Pace Chaser Corners ○", "Professor of Curvature"],
        accel: ["Red Shift (Inherited)", "Head-On (Pace)"],
        velocity: ["Speed Star (Fine Motion)", "Medium Straightaways ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "manhattan_cafe",
      name: "Manhattan Cafe",
      subtitle: "Creeping Black (Long Specialist)",
      surface: "Turf",
      distances: ["Long"],
      defaultDistance: "Long",
      style: "Late Surger",
      growth: { spd: 0, sta: 30, pow: 0, gut: 0, wit: 0 },
      uniqueSkill: "Chasing After You — Sustained late-race velocity + opponent stamina drain.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "laurel_spd"],
        wit: ["ramonu_wit", "cb_wit"],
        flex: ["pocket_spd"],
        altNote: "+30% Stamina / 0% Speed growth! Run 3 Speed + 2 Wit + Progenitors (or swap 3rd Speed for Super Creek if 3200m)."
      },
      parents: {
        blues: "9★ Speed + 9★ Power (0% Speed growth)",
        reds: "Long (S-rank)",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "Mejiro Dober"],
        whites: ["Long Corners ○", "Late Surger Corners ○", "Straightaway Spurt (if End)"]
      },
      goals: [],
      skills: {
        core: ["Stamina Siphon (Native Recovery + Debuff)", "Swinging Maestro", "Long Corners ○"],
        accel: ["Let's Pump Some Iron! (Inherited)", "No Stopping Me!"],
        velocity: ["Professor of Curvature", "Late Surger Corners ○", "Homestretch Haste"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "mayano_top_gun",
      name: "Mayano Top Gun",
      subtitle: "Scramble ☆ Zone (Flexible Stayer)",
      surface: "Turf",
      distances: ["Long", "Medium"],
      defaultDistance: "Long",
      style: "Front Runner",
      growth: { spd: 0, sta: 20, pow: 0, gut: 10, wit: 0 },
      uniqueSkill: "Flashy ☆ Landing — Final-corner speed & accel when battling near the front.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "maru_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["laurel_spd"],
        altNote: "+20% Stamina / 0% Speed growth favors 3 Speed + 2 Wit + Progenitors. Cannot use Mayano Top Gun SR Stamina on trainee Mayano."
      },
      parents: {
        blues: "9★ Speed + 9★ Power",
        reds: "Long or Medium (S-rank)",
        uniques: ["Seiun Sky (Angling x Scheming)", "Maruzensky (Red Shift)"],
        whites: ["Groundwork", "Focus / Concentration", "Front Runner Corners ○"]
      },
      goals: [],
      skills: {
        core: ["Groundwork + 3 Early Triggers", "Swinging Maestro / Breath of Fresh Air (Native)"],
        accel: ["Angling x Scheming (Seiun Sky)", "Red Shift (Inherited)"],
        velocity: ["Professor of Curvature", "Long/Medium Corners ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "mihono_bourbon",
      name: "Mihono Bourbon",
      subtitle: "MB-19890425 (Medium Front Runner)",
      surface: "Turf",
      distances: ["Medium", "Mile"],
      defaultDistance: "Medium",
      style: "Front Runner",
      growth: { spd: 0, sta: 20, pow: 10, gut: 0, wit: 0 },
      uniqueSkill: "G00 1st. F∞ — Strong final-straight velocity when leading with zero late start / rushed.",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "maru_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["pocket_spd"],
        altNote: "0% Speed + 20% Stamina growth: run 3 Speed + 2 Wit + Progenitors. High Wit is critical so she doesn't rush and cancel her unique."
      },
      parents: {
        blues: "9★ Speed + 9★ Power (or Wit)",
        reds: "Medium or Mile (S-rank)",
        uniques: ["Seiun Sky (Angling x Scheming — Mandatory)", "Swimsuit Maruzensky"],
        whites: ["Groundwork", "Concentration (Native!)", "Front Runner Savvy ○"]
      },
      goals: [],
      skills: {
        core: ["Groundwork + 3 Early Triggers", "Concentration (Native — prevents late start)", "Taking the Lead (Native)"],
        accel: ["Angling x Scheming (Seiun Sky Inherit)", "Top Runner"],
        velocity: ["Professor of Curvature", "Front Runner Corners ○", "Tail Held High"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "super_creek",
      name: "Super Creek",
      subtitle: "Murmuring Stream (Long Stayer)",
      surface: "Turf",
      distances: ["Long", "Medium"],
      defaultDistance: "Long",
      style: "Pace Chaser",
      growth: { spd: 0, sta: 10, pow: 0, gut: 0, wit: 20 },
      uniqueSkill: "Pure Heart — Built-in Gold-tier mid-race stamina recovery!",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "laurel_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["satodia_sta"],
        altNote: "Cannot use Super Creek Stamina SSR on trainee Super Creek—her native Swinging Maestro + Pure Heart already cover Long recovery!"
      },
      parents: {
        blues: "9★ Speed + 9★ Power",
        reds: "Long (S-rank)",
        uniques: ["Maruzensky (Red Shift)", "Mejiro McQueen"],
        whites: ["Long Corners ○", "Pace Chaser Corners ○", "Corner Recovery ○"]
      },
      goals: [],
      skills: {
        core: ["Swinging Maestro (Native!)", "Pure Heart (Native Recovery)", "Long Corners ○"],
        accel: ["Red Shift (Inherited)", "No Stopping Me!"],
        velocity: ["Professor of Curvature", "Pace Chaser Straightaways ○", "Speed Star"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    },
    {
      id: "mejiro_dober",
      name: "Mejiro Dober",
      subtitle: "Twisted Line (Medium / Mile Backliner)",
      surface: "Turf",
      distances: ["Medium", "Mile"],
      defaultDistance: "Medium",
      style: "Late Surger",
      growth: { spd: 10, sta: 0, pow: 0, gut: 0, wit: 20 },
      uniqueSkill: "Beyond the Horizon — Premier Late Surger / End Closer final-corner acceleration!",
      deckPreset: {
        scenario: ["progenitors"],
        speed: ["kitasan_spd", "pocket_spd"],
        wit: ["ramonu_wit", "fine_wit"],
        flex: ["creek_sta"],
        altNote: "+20% Wit growth makes Wit super easy to cap. Swap Super Creek for Vodka Power / Yamanin Zephyr in Mile."
      },
      parents: {
        blues: "9★ Power + 9★ Stamina",
        reds: "Medium or Mile (S-rank)",
        uniques: ["Mejiro Ryan (Let's Pump Some Iron!)", "Maruzensky (Red Shift)"],
        whites: ["Late Surger Corners ○", "Outer Swell", "Medium/Mile Corners ○"]
      },
      goals: [],
      skills: {
        core: ["Beyond the Horizon (Native Final Corner Accel)", "Late Surger Corners ○", "Professor of Curvature"],
        accel: ["Let's Pump Some Iron! (Inherited)", "On Your Left!"],
        velocity: ["Outer Swell", "Tail Held High", "Homestretch Haste"],
        scenario: ["Firm Course Menace (All Goddess Lv 3+)"]
      }
    }
  ];

  window.GM_DATA.horses.push(...moreHorses);
})();
