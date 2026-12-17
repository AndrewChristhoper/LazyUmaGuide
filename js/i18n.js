// English (en) & Indonesian (id) localization for Umamusume Grandmasters Training Guide
// Keeps Global in-game proper nouns (Uma names, Support Card names, Skill names) in English for 1:1 in-game matching.
window.GM_I18N = {
  en: {
    pillBadge: "Grandmasters Scenario • Global",
    appTitle: "Umamusume Training Guide",
    modeCM: "Champions Meeting",
    modeTT: "Team Trials",
    selectedUma: "Selected Uma",
    changeUma: "Change Uma",
    done: "Done",
    closeList: "Close List",
    searchPlaceholder: "Search Uma (34 Global trainees)...",
    catAll: "All (34)",
    catFeatured: "Featured (3)",
    catDebuffer: "Debuffer",
    noMatch: (q) => `No trainee matches "${q}".`,
    longModeOn: "Long Mode: ON (1,200 STA)",
    switchToLong: "Switch to Long Specialization",
    longSpec: "Long Specialization",
    targetStats: "Target Stats",
    goddessTarget: "Goddess Development Target",
    finalSelection: "Final Selection:",
    trainingStrategy: "Training Strategy (By Year)",
    yearLabels: { "Junior Year": "Junior Year", "Classic Year": "Classic Year", "Senior Year": "Senior Year" },
    supportDeck: "Support Deck",
    composition: "Composition:",
    myLB: "My Limit Break:",
    showAll: "Show All",
    needs: "Needs ",
    noCardForRarity: (r) => `No ${r} card listed for this slot.`,
    lbGuideHtml:
      '<strong>LB guide:</strong> SSRs are usable from 0LB (2LB+ ideal) • SRs need MLB (4LB) to beat low-LB SSRs • R cards are MLB Lv 40 placeholders only. Cards dimmed with "Needs" require a higher LB than you selected — borrow that one from a friend instead.',
    recParents: "Recommended Parents",
    recParentsSub: "Best parent Umas, Blue/Red sparks & what to look for when borrowing.",
    inheritanceTag: "Inheritance",
    recParentUmas: "Recommended Parent Umas (Inherited Uniques)",
    bestBlueSparks: "Best Blue Sparks (Stats to Inherit)",
    redSparks: "Red Sparks (Aptitude Target)",
    whatToLookFor: "What to Look For in Parents (White Sparks & Affinity)",
    borrowTipHtml:
      "<strong>Borrow Tip:</strong> Prioritize a 9★ Blue Spark parent with matching Red distance sparks and high compatibility (◎) so April Inheritance events reliably trigger Gold Inspirations.",
    importantSkills: "Important Skills (Priority Order)",
    clickToCheck: "Click to check off",
    optionalSkills: "Optional Skills (If You Have Leftover SP)",
    safePicks: "Safe Picks",
    recRaces: "Recommended Optional Races (Outside Goal Races)",
    recRacesSub: (name, cat) =>
      `Best non-goal G1 races for <strong>${name}</strong> (${cat}) to farm extra Fans, Skill Points & race fragments.`,
    selectedFans: (fans, c, tot) => `Selected: +${fans} Fans (${c}/${tot})`,
    nonGoalPicks: (n) => `${n} Non-Goal Picks`,
    raceTimingTipHtml:
      "<strong>Timing Tip:</strong> Only run optional races when training has weak support stacks (0–1 rainbows). Keep energy at 80–100% entering July Summer Camp, and sync Late Dec races with <strong>Darley Arabian (Red)</strong> for +35% Race Bonus.",
    quickRefTitle: "Grandmasters Quick Reference (Three Goddesses & Fragment Rule)",
    refDarley: "+50 Energy, Great Mood, Lv 6 training & +35% Race Bonus (1 turn). Best for Late Dec races or energy recovery.",
    refByerley: "Forces all supports on a training to Rainbow Train (1 turn). Best for Summer Camp & stacked facilities.",
    refGodolphin: "Guaranteed hints from every support on the training + big Bond boost (1 turn). Best in Junior / early Classic.",
    refSlotRuleHtml:
      "<strong>Slot #1 &amp; #5 Rule:</strong> Matching the 1st and 5th fragment colors locks that Goddess 100%. Otherwise, whichever of those two appears more across all 8 slots wins (ties = 50/50).",
    footerTitle: "Umamusume: Pretty Derby (Global) • Grandmasters Training Guide",
    sourcesBtn: "Data & Guide Sources",
    sourcesModalTitle: "Data & Guide Sources",
    sourcesModalSub: "Click any logo to open the original database or guide."
  },
  id: {
    pillBadge: "Skenario Grandmasters • Global",
    appTitle: "Panduan Latihan Umamusume",
    modeCM: "Champions Meeting",
    modeTT: "Team Trials",
    selectedUma: "Uma Dipilih",
    changeUma: "Ganti Uma",
    done: "Selesai",
    closeList: "Tutup Daftar",
    searchPlaceholder: "Cari Uma (34 trainee Global)...",
    catAll: "Semua (34)",
    catFeatured: "Unggulan (3)",
    catDebuffer: "Debuffer",
    noMatch: (q) => `Tidak ada trainee yang cocok dengan "${q}".`,
    longModeOn: "Mode Long: AKTIF (1.200 STA)",
    switchToLong: "Ubah ke Spesialisasi Long",
    longSpec: "Spesialisasi Long",
    targetStats: "Target Stat",
    goddessTarget: "Target Level Dewi (Goddess)",
    finalSelection: "Pilihan Akhir:",
    trainingStrategy: "Strategi Latihan (Per Tahun)",
    yearLabels: { "Junior Year": "Tahun Junior", "Classic Year": "Tahun Classic", "Senior Year": "Tahun Senior" },
    supportDeck: "Dek Support",
    composition: "Komposisi:",
    myLB: "Limit Break Saya:",
    showAll: "Semua",
    needs: "Butuh ",
    noCardForRarity: (r) => `Tidak ada kartu ${r} di slot ini.`,
    lbGuideHtml:
      '<strong>Panduan LB:</strong> SSR bisa dipakai dari 0LB (2LB+ ideal) • SR butuh MLB (4LB) agar lebih kuat dari SSR 0LB • Kartu R hanya sementara (MLB Lv 40). Kartu redup bertanda "Butuh" memerlukan LB lebih tinggi — pinjam dari teman jika belum punya.',
    recParents: "Rekomendasi Parent",
    recParentsSub: "Parent Uma terbaik, spark Blue/Red & hal yang dicari saat meminjam.",
    inheritanceTag: "Warisan",
    recParentUmas: "Rekomendasi Parent Uma (Warisan Unique)",
    bestBlueSparks: "Blue Spark Terbaik (Stat Warisan)",
    redSparks: "Red Spark (Target Aptitude)",
    whatToLookFor: "Yang Perlu Dicari di Parent (White Spark & Kecocokan)",
    borrowTipHtml:
      "<strong>Tips Pinjam:</strong> Prioritaskan parent 9★ Blue Spark dengan Red Spark jarak yang cocok dan kecocokan tinggi (◎) agar event Warisan April sering memicu Gold Inspiration.",
    importantSkills: "Skill Utama (Urutan Prioritas)",
    clickToCheck: "Klik untuk centang",
    optionalSkills: "Skill Opsional (Jika Ada Sisa SP)",
    safePicks: "Pilihan Aman",
    recRaces: "Rekomendasi Balapan Opsional (Di Luar Goal)",
    recRacesSub: (name, cat) =>
      `Balapan G1 non-goal terbaik untuk <strong>${name}</strong> (${cat}) guna menambah Fans, Skill Point & fragmen balapan.`,
    selectedFans: (fans, c, tot) => `Dipilih: +${fans} Fans (${c}/${tot})`,
    nonGoalPicks: (n) => `${n} Pilihan Non-Goal`,
    raceTimingTipHtml:
      "<strong>Tips Waktu:</strong> Ikuti balapan opsional hanya saat latihan sepi support (0–1 rainbow). Jaga energi 80–100% sebelum Summer Camp Juli, dan gabungkan balapan Akhir Des dengan <strong>Darley Arabian (Merah)</strong> untuk +35% Race Bonus.",
    quickRefTitle: "Referensi Cepat Grandmasters (Tiga Dewi & Aturan Fragmen)",
    refDarley: "+50 Energi, Mood Great, latihan Lv 6 & +35% Race Bonus (1 giliran). Terbaik untuk balapan Akhir Des atau isi energi.",
    refByerley: "Memaksa semua support di latihan memicu Rainbow Training (1 giliran). Terbaik untuk Summer Camp & tumpukan support.",
    refGodolphin: "Jaminan skill hint dari semua support di latihan + bonus Bond besar (1 giliran). Terbaik di Tahun Junior / awal Classic.",
    refSlotRuleHtml:
      "<strong>Aturan Slot #1 &amp; #5:</strong> Warna fragmen ke-1 dan ke-5 yang sama mengunci Dewi tersebut 100%. Jika berbeda, warna terbanyak di antara keduanya dari 8 slot menang (seri = 50/50).",
    footerTitle: "Umamusume: Pretty Derby (Global) • Panduan Latihan Grandmasters",
    sourcesBtn: "Sumber Data & Panduan",
    sourcesModalTitle: "Sumber Data & Panduan",
    sourcesModalSub: "Klik logo situs untuk membuka database atau panduan aslinya."
  },
  // Indonesian overrides for the 3 featured guides' prose & common dynamic strings
  featuredId: {
    mcqueen: {
      role: "Pelari Utama Jarak Jauh (Long)",
      modeNotes: {
        cm: "Champions Meeting: Prioritaskan Stamina stabil (900–1.100) + Swinging Maestro + Hydrate agar kuat di trek 3.000m+ dan tahan debuffer lawan.",
        tt: "Team Trials: Naikkan Wit ke 550–650+ dan ambil skill gold/putih yang konsisten aktif agar skor Team Trials lebih tinggi."
      },
      statNote: "Target perkiraan, bukan batas wajib.",
      deckTip: "Tips F2P: Pinjam MLB SSR Kitasan Black atau Super Creek lalu isi sisanya dengan MLB SR (catatan: McQueen tidak bisa memakai R Mejiro McQueen—pakai Mayano Top Gun SR atau Manhattan Cafe SR).",
      skillNote: "Beli skill recovery dulu jika butuh aman di Senior Tenno Sho (Spring), lalu belanjakan sisa SP setelah turnamen akhir.",
      goddessNote: "Distribusi yang disarankan, bukan build wajib.",
      strategy: [
        { year: "Tahun Junior", bullets: ["Naikkan friendship support dulu (klik tumpukan support terbanyak).", "Prioritaskan Speed dan Stamina jika jumlah support seri.", "Capai Orange Bond (80+) untuk membuka Rainbow training sebelum Classic."] },
        { year: "Tahun Classic", bullets: ["Prioritaskan latihan Speed dan Stamina.", "Tingkatkan Power lewat Speed Rainbow dan tumpukan bagus.", "Mulai manfaatkan Rainbow training dan siapkan stamina untuk balapan Long."] },
        { year: "Tahun Senior", bullets: ["Maksimalkan Speed dan Stamina menuju target.", "Naikkan Power dan Wit saat ada peluang bagus.", "Hindari balapan yang tidak perlu agar giliran latihan maksimal."] }
      ]
    },
    oguri: {
      role: "Pemenang Utama / Penyerang Serbaguna",
      modeNotes: {
        cm: "Champions Meeting: Pastikan 3 skill recovery aktif (mis. Gourmand + Swinging Maestro + Triple 7s) agar Festive Miracle selalu aktif tepat waktu.",
        tt: "Team Trials: Dorong Wit ke 700–800+ agar recovery & skill konsisten aktif, tambah skill Pace/jarak yang terjangkau untuk poin."
      },
      statNote: "Untuk spesialisasi jarak Long, aktifkan Mode Long di atas untuk mendorong Stamina ke 1.200 + recovery tambahan.",
      deckTip: "Tips F2P: Pinjam MLB SSR Kitasan Black atau Super Creek. MLB SR Sweep Tosho, King Halo, Hishi Amazon, dan Marvelous Sunday sudah sangat cukup.",
      skillNote: "Penting: Festive Miracle membutuhkan 3 aktivasi skill recovery. Pastikan syarat aktifnya cocok dengan jarak trek.",
      goddessNote: "Pakai Godolphin di awal untuk hint & bond, Byerley saat Summer Camp, dan Darley untuk isi energi / balapan Akhir Des.",
      strategy: [
        { year: "Tahun Junior", bullets: ["Naikkan friendship semua support secepat mungkin.", "Fokus Speed dan Stamina saat jumlah support sama."] },
        { year: "Tahun Classic", bullets: ["Tingkatkan Speed, Stamina, dan Power.", "Mulai rangkai Rainbow training (Rest di Akhir Juni sebelum Summer Camp)."] },
        { year: "Tahun Senior", bullets: ["Maksimalkan Speed dan Stamina.", "Naikkan Power dan Wit (600–800 Wit menjaga recovery tetap aktif).", "Prioritaskan Rainbow training multi-support."] }
      ]
    },
    nature: {
      role: "Debuffer Khusus PvP (Pengganggu Lawan)",
      modeNotes: {
        cm: "Champions Meeting (Peran Utama): Bukan untuk menang—tugasnya di belakang untuk menguras stamina/kecepatan lawan dengan All-Seeing Eyes + Mystifying Murmur + debuff putih.",
        tt: "Peringatan Team Trials: Debuffer murni skornya lebih rendah di Team Trials. Untuk Team Trials, ganti fokus ke Speed/Wit dan skill poin."
      },
      statNote: "Wit adalah prioritas #1 agar semua skill debuff merah aktif konsisten. Jaga Speed/Stamina cukup untuk lulus balapan karier.",
      deckTip: "Bahkan R Symboli Rudolf sangat berguna di sini karena yang dicari adalah hint debuff merahnya! Prioritaskan ikon tanda seru (!).",
      skillNote: "Klik setiap ikon ! selama karier agar diskon debuff merah maksimal. Hanya beli 1–2 skill lari jika perlu untuk lulus goal karier.",
      goddessNote: "Prioritaskan Godolphin Barb (Biru) untuk jaminan skill hint dari semua kartu support debuff!",
      strategy: [
        { year: "Tahun Junior", bullets: ["Kejar ikon ! dari kartu debuff (Rice Shower, Rudolf, Marvelous Sunday, Sweep Tosho).", "Naikkan Wit dan cukup Speed/Stamina untuk lulus Debut & goal awal.", "Aktifkan Godolphin Barb (Biru) pada tumpukan support untuk jaminan hint."] },
        { year: "Tahun Classic", bullets: ["Terus kejar ikon ! dan Wit Rainbow hingga Wit lewat 600+.", "Ikuti balapan G1/G2 opsional tambahan untuk panen Skill Point (SP)."] },
        { year: "Tahun Senior", bullets: ["Dorong Wit ke 800–1.000+ untuk peluang aktif debuff maksimal.", "Kumpulkan SP lewat Wit & balapan; belanjakan semua debuff merah setelah turnamen akhir."] }
      ]
    }
  }
};
