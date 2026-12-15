// Extended Support Card Pool — SSR alternatives, MLB-friendly SRs, and R placeholders.
// Tier = Grandmasters value at recommended Limit Break (S > A > B > C > D).
// Race Bonus values are approximate at MLB; always confirm in-game card details.
(function () {
  const sc = window.GM_DATA.supportCards;

  // Tiers for cards already defined in data.js
  const baseTiers = {
    progenitors: "S",
    kitasan_spd: "S", pocket_spd: "S", laurel_spd: "A", biko_spd: "A", tachyon_spd: "A", maru_spd: "A", tosho_sr: "B",
    ramonu_wit: "S", cb_wit: "S", fine_wit: "A", tachyon_wit: "B", marvelous_sr: "B",
    creek_sta: "S", cafe_sta: "A", mcqueen_sta: "B",
    vodka_pow: "A", dober_pow: "A", bourbon_pow: "B",
    zephyr_gut: "A", urara_gut: "B", ines_gut: "B"
  };
  Object.values(sc).flat().forEach((c) => {
    if (!c.tier) c.tier = baseTiers[c.id] || "B";
    if (!c.lb) c.lb = c.rarity === "SSR" ? "0LB+ usable, 2LB+ ideal" : "MLB (4LB) required";
  });

  const add = (cat, cards) => cards.forEach((c) => sc[cat].push(c));

  // ---------- SPEED ----------
  add("speed", [
    { id: "suzuka_spd", name: "Silence Suzuka", rarity: "SSR", type: "Speed", raceBonus: 5, tier: "A", lb: "2LB+", note: "Strong Front Runner hints; good Speed stat stick." },
    { id: "spe_spd", name: "Special Week", rarity: "SSR", type: "Speed", raceBonus: 5, tier: "B", lb: "2LB+", note: "Solid all-round Speed with Medium/Long hints." },
    { id: "teio_spd", name: "Tokai Teio", rarity: "SSR", type: "Speed", raceBonus: 5, tier: "B", lb: "2LB+", note: "Medium/Pace Chaser hints; decent stats." },
    { id: "turbo_spd", name: "Twin Turbo", rarity: "SSR", type: "Speed", raceBonus: 5, tier: "B", lb: "3LB+", note: "Front/Runaway-oriented hints; niche." },
    { id: "kinghalo_sr", name: "King Halo", rarity: "SR", type: "Speed", raceBonus: 5, tier: "B", lb: "MLB", note: "Good MLB SR Speed for Sprint/Mile decks." },
    { id: "flash_sr", name: "Eishin Flash", rarity: "SR", type: "Speed", raceBonus: 5, tier: "C", lb: "MLB", note: "Budget Speed SR with Medium hints." },
    { id: "windy_sr", name: "Shinko Windy", rarity: "SR", type: "Speed", raceBonus: 5, tier: "C", lb: "MLB", note: "Budget Speed SR; usable baseline stats." },
    { id: "r_speed", name: "Any R Speed card (Tracen Academy)", rarity: "R", type: "Speed", raceBonus: 0, tier: "D", lb: "MLB, Lv 40", note: "LIMITED BUFF — placeholder only. Small training bonus, no Friendship multiplier worth noting, white hints only." }
  ]);

  // ---------- STAMINA ----------
  add("stamina", [
    { id: "satodia_sta", name: "Satono Diamond", rarity: "SSR", type: "Stamina", raceBonus: 5, tier: "A", lb: "2LB+", note: "Strong Long Stamina card with recovery hints." },
    { id: "seiun_sta", name: "Seiun Sky", rarity: "SSR", type: "Stamina", raceBonus: 5, tier: "A", lb: "2LB+", note: "Front Runner Stamina; recovery + positioning hints." },
    { id: "goldship_sta", name: "Gold Ship", rarity: "SSR", type: "Stamina", raceBonus: 5, tier: "B", lb: "3LB+", note: "Long/End Closer hints; decent stat stick." },
    { id: "cafe_sr", name: "Manhattan Cafe", rarity: "SR", type: "Stamina", raceBonus: 5, tier: "B", lb: "MLB", note: "Best-value SR Stamina; Corner Recovery hints." },
    { id: "nature_sr", name: "Nice Nature", rarity: "SR", type: "Stamina", raceBonus: 5, tier: "C", lb: "MLB", note: "Versatile Medium/Long SR with debuff hints." },
    { id: "tann_sr", name: "Matikane Tannhauser", rarity: "SR", type: "Stamina", raceBonus: 5, tier: "C", lb: "MLB", note: "Friendly energy events; reliable stat bumps." },
    { id: "r_stamina", name: "Any R Stamina card (Tracen Academy)", rarity: "R", type: "Stamina", raceBonus: 0, tier: "D", lb: "MLB, Lv 40", note: "LIMITED BUFF — fills a Stamina gap for Long runs only if you have nothing else. Prefer a 9★ Stamina parent instead." }
  ]);

  // ---------- POWER ----------
  add("power", [
    { id: "oguri_pow", name: "Oguri Cap", rarity: "SSR", type: "Power", raceBonus: 5, tier: "A", lb: "2LB+", note: "Strong Power stat stick for Pace/Late builds." },
    { id: "yaeno_pow", name: "Yaeno Muteki", rarity: "SSR", type: "Power", raceBonus: 5, tier: "B", lb: "2LB+", note: "Good Power + acceleration-friendly hints." },
    { id: "helios_sr", name: "Daitaku Helios", rarity: "SR", type: "Power", raceBonus: 5, tier: "B", lb: "MLB", note: "Top SR Power for Front/Pace runners." },
    { id: "ryan_sr", name: "Mejiro Ryan", rarity: "SR", type: "Power", raceBonus: 5, tier: "C", lb: "MLB", note: "General Power SR; Late Surger hints." },
    { id: "digital_sr", name: "Agnes Digital", rarity: "SR", type: "Power", raceBonus: 5, tier: "C", lb: "MLB", note: "Turf/Dirt flexible Power SR." },
    { id: "r_power", name: "Any R Power card (Tracen Academy)", rarity: "R", type: "Power", raceBonus: 0, tier: "D", lb: "MLB, Lv 40", note: "LIMITED BUFF — use a 9★ Power parent instead when possible." }
  ]);

  // ---------- GUTS ----------
  add("guts", [
    { id: "spe_gut", name: "Special Week", rarity: "SSR", type: "Guts", raceBonus: 5, tier: "B", lb: "2LB+", note: "Launch-era Guts SSR; good stats, Medium/Long hints." },
    { id: "ticket_gut", name: "Winning Ticket", rarity: "SSR", type: "Guts", raceBonus: 5, tier: "B", lb: "3LB+", note: "Guts stat stick with late-race hints." },
    { id: "yukino_sr", name: "Yukino Bijin", rarity: "SR", type: "Guts", raceBonus: 5, tier: "C", lb: "MLB", note: "Balanced Guts SR for Mile/Medium." },
    { id: "urara_sr", name: "Haru Urara", rarity: "SR", type: "Guts", raceBonus: 5, tier: "C", lb: "MLB", note: "Easy-to-MLB Guts SR; Dirt/Sprint hints." },
    { id: "r_guts", name: "Any R Guts card (Tracen Academy)", rarity: "R", type: "Guts", raceBonus: 0, tier: "D", lb: "MLB, Lv 40", note: "LIMITED BUFF — Guts is the easiest stat to skip; prefer an extra Speed/Wit SR." }
  ]);

  // ---------- WIT ----------
  add("wit", [
    { id: "creek_wit", name: "Super Creek", rarity: "SSR", type: "Wit", raceBonus: 5, tier: "A", lb: "2LB+", note: "Wit SSR with recovery hints — great for Long/Oguri heal stacking." },
    { id: "seiun_wit", name: "Seiun Sky", rarity: "SSR", type: "Wit", raceBonus: 5, tier: "B", lb: "2LB+", note: "Front Runner Wit hints; decent energy recovery." },
    { id: "fuku_sr", name: "Matikane Fukukitaru", rarity: "SR", type: "Wit", raceBonus: 5, tier: "B", lb: "MLB", note: "High Race/SP value for an SR; strong budget Wit." },
    { id: "fuji_sr", name: "Fuji Kiseki", rarity: "SR", type: "Wit", raceBonus: 5, tier: "C", lb: "MLB", note: "Mile/Pace hints; solid Wit stat distribution." },
    { id: "r_wit", name: "Any R Wit card (Tracen Academy)", rarity: "R", type: "Wit", raceBonus: 0, tier: "D", lb: "MLB, Lv 40", note: "LIMITED BUFF — still gives Wit training energy recovery; acceptable early placeholder." }
  ]);

  // Sort each pool by rarity then tier so best options appear first
  const rarityRank = { SSR: 0, SR: 1, R: 2 };
  const tierRank = { S: 0, A: 1, B: 2, C: 3, D: 4 };
  Object.values(sc).forEach((pool) =>
    pool.sort((a, b) => rarityRank[a.rarity] - rarityRank[b.rarity] || tierRank[a.tier] - tierRank[b.tier])
  );
})();
