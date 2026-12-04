# Open questions for Kevin

*Compiled 2026-10-18. It merges the still-open items from `docs/open-questions.md` (numbered "OQ n" there) with new items from batches 1–4, the OSF collation, the chart gallery and the Jordan-compilation work.*

Each item gives the question, why it matters, the options and a recommendation. The items are in priority order:

- **A** changes what the timeline sorts on.
- **B** changes what is shown or flagged.
- **C** is housekeeping.

Answer by number, for example "A1: option 2". Nothing below has been guessed into the data. Where a choice was needed to keep working, the current behaviour is stated and is easy to change.

---

## Resolved

- ~~**(a) Unknown-author Drive file "Anno Mundi_Chronology_Studies2.pdf"**~~: **RESOLVED 2026-10-18.**
  - You confirmed it is an accurate compilation of James B. Jordan's system, by an unnamed compiler.
  - It is now the source `jordan-compilation-anno-mundi` and a separate secondary display chronology, `jordan-compilation`. That chronology is never a sort tier and is distinct from `jordan`.
  - 92 entries are attached to 67 records, with page and chart citations. Each entry says whether it agrees with Jordan's own published AM figure.
  - Where they differ:

    | Item | Compilation | Jordan's own |
    |---|---|---|
    | Enosh's death | AM 1130 | 1140 |
    | Mahalalel's birth | 395 | 396 (Jordan's own misprint) |
    | Arphaxad's death | 2093 at age 435 | 2096 at 438 (MT); compilation slip |
    | Dispersion/Babel | "1780?" | 1871 |
    | Jacob's death | 2315 | 2313 (Jordan's slip) |
    | Moses' death | 2553 | 2554 |
    | Joshua's death | 2584 | 2585 |
    | Jephthah | 2878 | 2879 |
    | Temple | "completed 3000" | dedication 3014 (2993 foundation) |

  - The compilation's own BC column is a flat 4010 − AM: Creation 4010, Flood 2354, Abraham enters Canaan 1927, Exodus 1497, Othniel 1382, Saul 1101, Temple 1010 BC. These figures are displayed, not used for sorting.
  - **Correction:** the Drive id passed along earlier (11zUlqRaS-…) is actually your copy of Jordan's *From Creation to Solomon*. The compilation is id **1dPdwn1EBN10HftM8hbS2DPShHDc3kjsS**. Its Drive link only works for you, so the source is marked `access: private-copy`; see C6.
- ~~Sort-tier fallback~~ (decided 2026-10-17): CFAH anchor point > CFAH-1 Table 1 > Ussher–Jones > Ussher.
- ~~Jones scope, edition, and same-event sort~~ (ruled 2026-10-27): section M. Jones sets the sort wherever no CFAH year is present, including the intertestamental period and the New Testament. The 23rd edition (2026) governs where its figure differs. A Jones row sets a sort only for the same event. Reign-start sorting (M3) was resolved on 2026-10-28.

---

## A. Questions that change the sort order

### A1. Should CFAH dates from OSF preprints, or CFAH dates that are not anchor points, count as tier 1?
- **Why it matters:** this decides where about 7 records sit on the timeline.
  - Batch 3 used six OSF-preprint anchor points as **tier 1**:
    - AP-82 (CFAH-13 p. 31)
    - AP-88 to AP-91 (CFAH-14 pp. 19–22)
    - AP-92, Sargon 1619 BC (CFAH-15 p. 21)
    - AP-93, Hammurabi's death 989 BC (CFAH-15 p. 28)
  - None of these is peer-reviewed in ARJ yet.
  - Separately, CFAH-6 gives some dates that are neither an AP nor in Table 1, for example "Abraham and Khufu 1921 BC" (which takes Jones's date) and the patriarch overlaps in Fig. 16. These are recorded in the CFAH note with a null date, so those records sort on Jones or Ussher.
- **Options:**
  1. Keep it as now: preprint APs are tier 1, and non-AP CFAH dates are in notes only.
  2. Treat preprint APs as notes only until ARJ publishes them.
  3. Promote non-AP CFAH dates to a new "CFAH text" tier between Table 1 and Jones.
- **Recommendation:** option 1. The authors number them as anchor points. Each record already says "OSF preprint".

### A2. Jones's Chart 4 or Jones's 2002 book for Cushan-rishathaim? (OQ 22) — answered 2026-10-27
- **Why it matters:** the oppression begins in 1418 BC on Chart 4 (1993/2007) but in 1400 BC in *Chronology of the Old Testament* (2002, p. 91). That is a 26-year versus a 44-year gap after Joshua. The record sorts on the chart, which agrees with all of Jones's later chart values.
- **Options:**
  1. The chart governs (as now).
  2. The book governs.
  3. Always use the newest Jones publication.
- **Recommendation:** option 1, keeping both figures in the notes.
- **Kevin's ruling, 2026-10-27:** the most recent publication governs. The 23rd edition, p. 88, prints "fix the date of Cushan's dominion over Israel at 1418 BC (Chart 4)" and "1444 – 1418 = 26". Appendix F prints "2586 1418 Subjugation by Chushan-Rishathaim". The year stays 1418 BC. The 15th edition's 1400 BC stays in the note and does not set the year.

### A3. Jordan 1991 or Jordan 2001 as the primary Jordan row for the Judges? (OQ 22)
- **Why it matters:** this is display only, not sorting, but it decides which figure gets the "Jordan" row. His Judges dates move by 25–26 years between the two works, and Samuel's age at death is 110 in one and 85 in the other. The 2001 figures (*Studies in Biblical Chronology* 2–3) are shown first now. See `data/jordan-dates-extract.md`, Part 2 C.
- **Options:**
  1. 2001 is primary and 1991 is secondary (as now).
  2. 1991 is primary.
  3. Show both as equals.
- **Recommendation:** option 1, since 2001 is his later, revised view.

### A4. The Temple date (OQ 4, 13 and 21)
- **Why it matters:** the sources disagree on what happened in 1012 BC:
  - CFAH-1 Table 1 says Solomon *dedicates* the Temple in 1012 BC.
  - Jones and Ussher say the Temple was *founded* in 1012 BC. Ussher dates the dedication to 1004 BC.
  - Jordan has the foundation in AM 2993 and the dedication in 3014. The compilation says "completed 3000".
  - The record sorts at tier 2 on 1012 BC.
- **Options:**
  1. Keep one record, `temple-dedication` (1012).
  2. Rename it "Temple foundation" (1012) and add a separate dedication record (Ussher 1004).
  3. Keep it and add the dedication record.
- **Recommendation:** option 2, with CFAH's wording quoted in a flag.

### A5. Rule for which death-year source drives the lifespan bars
- **Why it matters:** right now people appear on the timeline as birth points only. Births follow the 4-tier rule, but deaths have no rule, so lifespan bars can't be drawn safely yet. For the patriarchs, Jones (AM), MT arithmetic and Ussher can differ by a year on a death, and Josephus and the compilation sometimes differ more (for example the compilation's Arphaxad 2093 against MT 2096).
- **Options:**
  1. Use the same 4-tier rule for deaths (CFAH AP > Table 1 > Jones > Ussher).
  2. Use birth + MT lifespan whenever the Bible gives the age.
  3. Use the same source that set the birth.
- **Recommendation:** option 1, falling back to option 2 when no tier gives a death year. I would then add the bars. This guarantees a bar never uses a secondary chronology.

### A6. Edge-case conventions (OQ 2)
- **Why it matters:** three records sort on a convention, not on a stated date:
  - **Cain & Abel** now sorts at Jones's 3875 BC (Appendix F, 23rd ed., "129 3875 Cain slays Abel"). The earlier Ussher sort, −3874, was a *latest-possible* date (before Seth's birth), not the year of the event. Kevin ruled on 2026-10-27 that this Jones row is the same event.
  - **The Ark landing** is *derived* from the Flood (−2348), because no tier gives a BC year; Ussher prints only AM 1656 and "May 6".
  - **Ham and Nimrod** are *undated*: no tier gives their birth, so they don't appear as bars. Nimrod's death is now set from AP-48, 2068 BC.
- **Options:** accept each convention, or say otherwise.
- **Recommendation:** accept all three, with the existing flags kept visible on each record page.

### A7. Ussher's Arabians (1538 BC) vs CFAH's Arab dynasty (1477 BC)
- **Why it matters:** CFAH-5 AP-35/42 puts the fall of Akkad and the "Arab" dynasty at 1477 BC. Ussher §167 has the Arabians at 1538 BC. CFAH sorts the record (tier 1), and Ussher shows as a 61-year disagreement flag.
- **Options:**
  1. Keep it as a flagged cross-row.
  2. Drop the Ussher row, because the events may not be the same.
- **Recommendation:** option 1.

---

### A8. Provisional sort for Generations-only records (AD era and some ancient ones), plus the Generations conflicts
- **Why it matters:** the Generations curriculum books (Swanson / Schwisow) add many dated events and people that **no sorting tier reaches**: CFAH, CFAH-1 Table 1, Ussher–Jones and Ussher all stop before most of the AD era. Every event needs an integer `sorting_year` to appear on a timeline, so something has to be decided for these records.
- **What is implemented for now (provisional, least invasive):** a new sort tier `provisional` (no tier rank). The sort year is the **first dated Generations entry** on the record (for people, the birth year), and the record carries a visible badge: "Provisional · Generations curriculum date". The validator **forbids** `provisional` on any record that has a tier 1–4 year, so Generations can never move a CFAH, Ussher–Jones or Ussher date. On records that already had a sort, Generations dates appear only as a secondary display row, with any difference flagged.
- **Ancient records sorted this way (please check):**
  - **Mizraim** had no tier 1–4 birth year. He now sorts at Generations' "around 2478 BC" (Africa, PDF p. 19).
  - **The Great Pyramid** (new record) sorts at Generations' ~2258 BC. CFAH mentions Khufu (~1921 BC) only in a note, not as a tier date.
  - **New biblical events from Preparing the World for Jesus.** With the 1st edition (2020) these sorted on its long chronology. **The 2nd edition (2024) is now the primary reading, and every provisional sort that came from the 1st edition has switched to the 2nd-edition date where there is one.** They now sit with their Ussher-sorted neighbours:

    | Event | 1st ed. (old sort) | 2nd ed. (sort now) | Ussher / Ussher–Jones |
    |---|---|---|---|
    | Destruction of Sodom | c. 2066 BC | c. 1911 BC (heading, p. 177) | about 1897 BC |
    | Joseph sold into Egypt | 1930 BC | c. 1728 BC | about 1728 BC (Joseph born 1745, Ussher–Jones) |
    | Nimrod builds Nineveh | c. 2418 BC | after the Dispersion, 2191 BC | — |
    | Mizraim settles Egypt | c. 2450 BC | 2191 BC | — (CFAH: Egyptian cities 2189 BC) |
    | Forty years in the wilderness | 1446–1406 BC | 1490–1451 BC | Exodus 1491 BC, Moses dies 1451 BC (sort years) |
    | Fall of Jericho | c. 1400 BC | 1450 BC | Jordan crossed 1450 BC (CFAH-1 Table 1) |
    | Shamgar, Samson, Samuel | ~18 years late | the Ussher–Jones table | — |

    Records dated **only** in the 1st edition keep their 1st-edition sort and are flagged "not in 2nd ed." (19 records/slots, e.g. Jonah in Nineveh 811–783 BC, the Hittite treaty 1279 BC, Carthage founded 1215 BC; listed in the extract's difference table). **Recommended fix (unchanged, now less urgent):** add Ussher (tier 4) entries for these biblical events so that they sort by tier.
- **Options:**
  1. Keep the provisional tier as implemented. **(Recommended.)**
  2. Exclude Generations-only records from the timelines: a null `sorting_year`, which needs a schema change, and the records show only as pages.
  3. Build a separate AD / church-history timeline, and keep the main timeline to tiers 1–4.
- **Recommendation:** option 1. It is reversible: one switch in the importer and the validator removes it.
- **Conflicts with the sort year (Taking Africa for Jesus).** Each is shown as a flagged secondary row; the sort is unchanged.

  | Event | Generations | Current sort |
  |---|---|---|
  | Abram goes down to Egypt | 2076 BC | 1921 BC (CFAH-1 Table 1) |
  | Joseph's birth | 1911 BC | 1745 BC (Ussher–Jones) |
  | Moses's birth | 1520 BC | 1571 BC |
  | The Exodus | 1400 BC | 1491 BC |
  | Amenemhat I | ~1990 BC | 1738 BC (CFAH) |
  | Egyptian cities / Mizraim | ~2450 BC | 2189 BC (CFAH) |
  | Seneferu / Dynasty 3 | ~2282 BC | 2029 BC (CFAH) |
  | Goshen / entry into Egypt | 1840 BC | 1706 BC |

  The full list for each book is in `data/generations-dates-extract.md`.
- **Taking Europe for Jesus.** Every date in this book is AD or late BC, so no tier 1–4 date is touched and there are no conflicts with the sort. Where the Generations books disagree with each other or with themselves, both readings are kept and flagged:
  - **Raymond Lull's birth.** Europe gives 1232 (p. 140); Africa gives 1235 (p. 102).
  - **The First Punic War.** Europe gives 264–241 BC (p. 35); Africa gives 246.
  - **The First Crusade began** in 1095 (p. 175) but 1096 in the unit 3 timeline (p. 177). The 1095–1099 span is used.
  - **The Battle of Brunanburh** is 937 in the chapter (p. 169) but "AD 973" in the unit 2 timeline (p. 104). It is entered as 937; 973 is evidently a transposition.
  - **The Roman withdrawal from Britain** is AD 409 (pp. 13–14) but "by AD 410" in chapter 8 (p. 85).
- **Taking Asia for Jesus, ancient Asian dates.** No tier 1–4 record covers these, so each sorts provisionally at the printed date:
  - Harappan civilisation ~2200 BC
  - Huang Di's dynasty 2350–1800 BC
  - Shang 1766 BC
  - Settlements in Japan 2300–2000 BC
  - Aryans ~1500 BC
  - Jimmu Tennō 660–585 BC (traditional)

  **Please note:** the book's 2350 BC start for the first Chinese dynasty is *before* the Flood in the sort chronology (Ussher / CFAH-1 Table 1, 2348 BC). Several of these dates also fall before or close to Babel. They are shown as printed, with a note, but they are not reconciled.
- **Taking the World for Jesus vs the sort.** Only three dates touch tier 1–4 records:
  - **The Flood:** 2348 BC, which agrees with the sort.
  - **Creation:** "4000 BC", a round figure. The sort has 4004 BC, so this is flagged as a 4-year conflict.
  - **Abraham entering Canaan:** "around 1900 BC". The sort has 1921 BC, and Taking Africa for Jesus has 2076 BC.
- **Where the Generations books disagree with each other.** Both readings are kept on the record, and the extract flags them:
  - Thomas reaching India: AD 45/46 (Asia) or AD 52 (World)
  - The City of God: AD 427 (Africa) or 426 (World)
  - Methodius imprisoned: 871 (Europe) or 870 (World)
  - Anskar's mission: 829 (Europe) or 826 (World)
  - Wycliffe's birth: 1330 (Europe) or 1320 (World)
  - First African slaves to Portugal: 1444 (Africa) or 1441 (World)
  - Portuguese reach the Congo: 1485 (Africa) or 1483 (World)
  - Mackay sent to Formosa: 1872 (Asia) or 1871 (World)
  - The persecution under Severus: AD 193 (Europe) or 192 (World)
  - Georg Schmidt's South African mission: 1738–1748 (Africa) or 1737–1744 (World)
- **Printed oddities kept as printed (and flagged):**
  - Punic Wars "246 BC". The conventional start is 264 BC, so this may be a transposition.
  - Mackay "April 1875" printed before the November 1875 appeal.
  - Thutmose I "between 1493 and 1506 BC", printed in reverse order.
- **Preparing the World for Jesus: two editions.** We imported the free S3 PDF first. It is © 2020 with no edition line, so it is labelled the **1st edition (2020)**. That label is *inferred* from the copyright year and the missing edition statement. You then shared the **2nd edition** (© 2024, "2nd Edition, 1st Printing, 2024", same ISBN 978-1-7332304-6-9, "Consultant: Kenneth Griffith, Historian and Researcher"). It has 24 chapters (the 1st has 16) and 752 PDF pages. It is now the primary Generations reading for this book:
  - 2nd-edition entries are added on each record (248 dates).
  - A 1st-edition entry on a record the 2nd edition also dates is kept, labelled "1st ed. (2020)", marked `superseded_by`, shown only as a collapsed line with the difference stated, and never used for a sort.
  - 1st-edition-only entries are flagged "not in 2nd ed.".
  - The source is a private copy (`access: private-copy`, the Drive link works only for accounts it is shared with), so it is cited by PDF and printed page and is not listed among the free source links. See C6.
- **The long chronology question is now largely moot.** The 1st edition used its own long chronology (Creation c. 4174 BC, Flood c. 2518 BC; 170 years early from Creation to Joseph and about 45 years late from Moses to the Conquest). **The 2nd edition drops it** and follows Ussher / CFAH: Creation 4004 BC, Flood 2348–2347 BC, Babel founded 2233 BC, Dispersion 2191 BC, Abram crosses the Euphrates 1921 BC, Joseph sold c. 1728 BC, Moses born c. 1571 BC, Exodus 1491 BC, Jordan crossed 1450 BC, and the judges table matches Ussher–Jones. It also moves to CFAH's revised Mesopotamian chronology: the Akkadian Empire 1638–1477 BC (contains CFAH's Sargon, 1619), the fall of Akkad 1477 BC (= CFAH), and Hammurabi reigning 1041–986 BC, with his code headed 1031–989 BC (CFAH death 989). The earlier question "a site-wide note that Generations uses the conventional Near Eastern chronology?" therefore applies only to the superseded 1st-edition rows. **Question:** keep the superseded 1st-edition rows (collapsed, as now), or drop them from the site and keep them only in the extract? Recommendation: keep them collapsed. They show provenance at no cost to the sort.
- **Remaining 2nd-edition conflicts with tier 1–4 years** (6, all flagged on the records):

  | Record | 2nd ed. | Tier 1–4 | Gap |
  |---|---|---|---|
  | Founding of Babel | 2233 BC (p. 92) | 2234 BC (CFAH) | 1 yr |
  | Dispersion | 2191 BC (p. 99; p. 99 also computes 2192) | 2192 BC (CFAH) | 1 yr |
  | Egyptian cities / Menes | 2191 BC (p. 157) | 2189 BC (CFAH) | 2 yrs |
  | Abraham's death | 1819 BC (Timeline Review, p. 160) | 1821 BC (Ussher) | 2 yrs |
  | Joseph's birth | "around 1911 BC" (p. 204) | 1745 BC (Ussher–Jones) | 166 yrs; a 1st-edition leftover |
  | Death of Hammurabi | around 986 BC (p. 354) | 989 BC (CFAH) | 3 yrs |

- **1st-edition leftovers and slips inside the 2nd edition** (kept as printed or skipped; noted on the records):
  - "2518 BC" for the Flood on pp. 48 and 272
  - Nimrod "around 2448 BC" (p. 93) beside about 2270 BC (p. 143)
  - Joseph's birth "around 1911 BC" on the same page as "sold … c. 1728 BC" (p. 204)
  - Tyre destroyed in 332 BC (pp. 288, 327) and 314 BC (p. 647)
  - The Eurymedon in 476 BC (p. 548) and 466 BC (p. 590)
  - Nehemiah's commission in 455 BC (p. 549) and "about 445 BC" (p. 610)
  - Xerxes 496–475 BC (heading, p. 541) but "518–465 BC" in a caption (p. 542)
  - Samaria falls in 721 BC (p. 361) and 722 BC (p. 388)
  - Solomon 1015–976 BC (p. 372) and 1015–975 BC (p. 375)
  - Christ's death in AD 33 (pp. 102, 278, 687) and "around AD 30" (pp. 551, 555)
  - Cleopatra's death in 30 BC (caption, p. 662) and 29 BC (p. 423)
  - Clear misprints that were skipped: "AD 1074" (p. 413), "around AD 586" (p. 407), "AD 609" (p. 526), and "616 BC" for Darius' sixth year (p. 541)
- **Big 1st→2nd edition changes off the biblical spine** (no tier date; see the difference table in the extract):
  - Tutankhamun's death moves from 1325 BC to the 870–853 BC block of Nefertiti, Smenkare, Tutankhamun and Ay.
  - Rameses II is dated 644–578 BC (new).
  - Ur-Nammu moves from 2112–2095 to 1370–1346 BC, and Urukagina from c. 2360 to 1650 BC.
  - The Great Pyramid moves from c. 2258 to 1923–1903 BC, and Seneferu from c. 2282 to 1952 BC.
  - Ezra's return moves from 458 to 468 BC, and Sennacherib's move on Jerusalem from 701 to 713 BC.
- **1st edition (2020), for the record.** The 1st-edition conflicts listed before (Creation c. 4174, Flood c. 2518, Noah 3118–2168, Babel c. 2418, Abraham born 2166, Joseph c. 1911–1801, Moses c. 1526, Exodus c. 1446, Jordan 1406, Sargon c. 2334, Akkad 2147, Hammurabi 1792–1750, Shamshi-Adad I 1813–1791, judges 18 years late) are all still in the extract, now marked "superseded by the 2nd ed." (or "not in 2nd ed." for Shamshi-Adad I). Its internal inconsistencies and Timeline Review misprints are listed in its extract section.
- **Preparing vs the other Generations books** (1st edition; the 2nd-edition differences are in the extract's "differs from" notes):
  - Carthage founded in 1215 BC (Preparing 1st ed.; not in the 2nd) or 800–900 BC (Africa)
  - Qin empire begins in 231 BC (Preparing, both editions) or 221 BC (World)
  - Assyria takes Egypt c. 674 BC (1st ed.) or 670 BC (2nd ed.) or c. 650 BC (Africa)
  - Alexander takes Egypt in 332 BC (Preparing) or 330 BC (Africa)
  - Muslims take Egypt in AD 642 (Preparing 1st ed.) or 641 (Africa)
  - The Exodus c. 1446 BC (1st ed.) or 1491 BC (2nd ed.) or 1400 BC (Africa)
- **Not yet imported:** the divided-kingdom king tables (1st ed. pp. 209–210; 2nd ed. pp. 375–382, which add synchronism tables), with approximate reign dates for the kings of Israel and Judah from 975 BC). **Question:** import them as about 39 reign records sorting provisionally, or leave the kings to a CFAH/Ussher pass? Recommendation: leave them to Ussher. Ussher covers every king, so the Generations dates would only be secondary entries.

## B. Questions that change what is shown

### B1. Label Jordan's BC dates as "SBC" more prominently? (OQ 21)
- **Why it matters:** Jordan's B.C. figures run about 74–75 years later than Ussher/CFAH (for example Creation 3930, Flood 2274, Exodus 1417 SBC). That raises a "differs" flag on every Jordan row. The compilation uses a different BC column (4010 − AM), which adds a third scale.
- **Options:**
  1. Show "SBC" as a tag on every Jordan BC figure, with a hover note.
  2. Show Jordan's AM only and hide his BC.
  3. Leave it as now.
- **Recommendation:** option 1, and suppress the "differs from sort year" flag on Jordan and compilation rows.

### B2. Add a `flags` field for disagreements in the data?
- **Why it matters:** disagreements are now written into notes and worked out at build time. A structured field, such as `flags: [{type: "disagreement", sources: [...], text}]`, would let the site filter "show me all conflicts" and would make this list easier to keep up.
- **Options:**
  1. Add the field.
  2. Keep the notes as they are.
- **Recommendation:** option 1, as a schema-only change first, then fill it gradually.

### B3. Raleigh's Abraham: AM 2008 or 2009? (OQ 15; you deferred the re-extract, "Not now")
- **Why it matters:** the record uses the 1736 11th edition, which reads AM 2009. The 1617 first edition (the primary text) has Abraham at AM 2008 (Book II, ch. I, §VIII). But the 1617 edition also puts Isaac at 2109, which is not 2008 + 100. So Raleigh is inconsistent within his own text, and from Isaac to Moses he runs one year above Ussher throughout. Batch 4 notes this on Isaac's birth.
- **Options:**
  1. Re-extract all Raleigh rows from the 1617 text later.
  2. Keep the 1736 figures and note the 1617 reading.
- **Recommendation:** option 1 when you are ready. Until then the rows stay as cited, with notes.
- **Now recorded (2026-10-23).** The re-extract is done. The 1617 narrative and the chronological table both print 2009. Book II, ch. I, §VIII, sig. 164a: "which happened in the yeere of the World, 2009." Table sig. 782b: "1. Abram. 175", year cell "2691 2009 352". The same section also prints "An. mundi 2008 dil. 352. natus Abraham, Eus. Aug. de Ciuit. Dei", introduced with "I conclude" and naming Eusebius and Augustine. That 2008 is quoted in the note on Abraham's birth and is not a second year. Isaac's table birth is World 2109. The line above that treated 2008 as the 1617 narrative reading was the marginal citation.

### B4. Josephus's Flood figure: 2656 or 1656? (OQ 8)
- **Why it matters:** Whiston's *Antiquities* I.3.3 prints 2656, with "[1656]" in brackets, so it is unclear which figure Josephus's own row should carry.
- **Options:**
  1. Show 2656 as printed, with the bracketed 1656 in the note.
  2. Show 1656.
  3. Show both.
- **Recommendation:** option 1. Josephus is display-only, and that is faithful to the text.

### B5. Clonmacnoise: check the readings against the page images
- **Why it matters:** the interval figures (1656, 0292, 0500, 0480, 0410, 0432, 0134) were paired with their rows from OCR column order. If a pairing is wrong, a displayed figure is wrong.
- **Options:**
  1. You or I check them against the 1896 page scans.
  2. Mark the rows "unverified" until someone does.
- **Recommendation:** option 1. It is a short job if you can share the page images, or point me to a public scan.

### B6. Ararat Wikidata link
- **Why it matters:** OpenBible links "mountains of Ararat" to Wikidata **Q185068**. I checked it on 2026-10-18: it is **"Urartu: Iron Age kingdom located in a large region around Lake Van"**, which is the region, not Mount Ararat itself.
- **Options:**
  1. Keep Q185068, since Gen 8:4 says "mountains of Ararat", the region.
  2. Switch to the mountain.
- **Recommendation:** option 1, and close the question.

### B7. Map marker overlap
- **Why it matters:** many Table of Nations places share or nearly share coordinates (several "land-of-X" pins and city pins in Mesopotamia and Canaan), so markers sit on top of one another.
- **Options:**
  1. Add marker clustering (a small Leaflet plugin).
  2. Offset (spiderfy) overlapping markers.
  3. Leave them.
- **Recommendation:** option 1.

### B8. Low-certainty place pins
- **Why it matters:** several pins are shown with low OpenBible confidence:

  | Place | OpenBible confidence |
  |---|---|
  | Accad | 25% |
  | Calneh | 15% |
  | Mount Hor | 35% |
  | Mount Sinai (Jebel Musa) | 50%; OpenBible lists 14 possible identifications |

  Each page states its certainty, but the main map pin looks the same as a certain one.
- **Options:**
  1. Draw low and medium pins hollow or faded.
  2. Hide pins below 30%.
  3. Leave them.
- **Recommendation:** option 1.

### B9. Places linked only by name
- **Why it matters:** in Gen 10 some people are linked to a place only because the name is the same (for example Sidon the son of Canaan → the city of Sidon, and Asshur → Assyria). The links are flagged on the record, but they read like established identifications.
- **Options:**
  1. Keep them flagged.
  2. Remove them unless a source (Josephus or OpenBible) makes the link.
- **Recommendation:** option 1. Josephus I.6 supports most of them.

### B10. The Jacob figures: Haran 1759 vs 1760, Levi 2248 vs 2257
- **Why it matters:** these show as disagreement flags on two records:
  - **Jacob to Haran:** Jones (p. 65) has 1759 BC and also says Ussher's "about 1760" was right. The one-year difference is probably departure versus the start of his 7 years of service.
  - **Levi's birth:** Ussher has AM 2248, Jordan 2257 (Jordan starts the children after Jacob's marriage in 2252).
- **Options:** accept both as stated disagreements, or ask me to dig further.
- **Recommendation:** accept them. They stay flagged.

### B11. Ussher § numbering and typos (OQ 7)
- **Why it matters:** the free transcription numbers Abraham's birth §63, but CFAH-6 cites it as §64. Some inline paragraph numbers are garbled (for example "1 19."). Known typos in the transcription: Mahalaleel 892 (should be 895), and "Jacob was 77 years old in 2259 AM" (should be 2245). Jones's Compendium also has "Jared born when Mahalaleel was 165" (should be 65).
- **Options:**
  1. Keep the transcription numbers with notes.
  2. Re-key them to the Pierce edition if you have it.
- **Recommendation:** option 1 for now.

### B12. Other dating differences already flagged (OQ 5, 6, 10, 14, 16, 17, 20)
- **Ussher's Flood:** heads AM 1656 as 2349 BC, against 2348 in Jones and CFAH.
- **The Ark landing:** "May 6" in the 1658 text; secondary sources say 5 May.
- **Japheth and Shem:** Ussher makes Japheth the eldest (AM 1556); Jones has Shem born at 1558.
- **Solomon's death:** 976 BC in CFAH, 975 in Ussher and Jones.
- **Raleigh's Exodus:** AM 2514.
- **CFAH's Exodus basis:** 1491 BC is a frame date with no AP number.
- **Ussher's dispersion:** he gives no year.
- **Recommendation:** no action. These are faithful disagreements and stay visible as flags.

### B13. Two inconsistencies inside CFAH itself (to raise with the authors?)
- **AP-17:** the CFAH-3 heading says "Joseph Alive in 1690 B.C.", but the date it computes, and CFAH-6 Table 1, give 1679 BC (Moeris' death). The record uses 1679, with the heading quoted.
- **AP-87:** this number is used twice in CFAH-14 v1.0, once for Sargon II and the fall of Samaria (722 BC) and once for Shamshi-Adad IV (1053 BC). Neither falls in the current scope.
- **Sargon 1619 and Hammurabi 989 BC (AP-92 and 93):** these are centuries below the conventional dates (about 2334 and 1750 BC). That is by design in CFAH. The conventional dates are mentioned in notes only.
- **Recommendation:** keep it as now, and optionally email Griffith and White about AP-87 and AP-17. I won't contact anyone without your go-ahead.

---

## C. Housekeeping

### C1. Retry the OTA (Oxford Text Archive) licence check for Raleigh
- The OTA item page for A10357 returned 504 on 2026-10-17. The CC0 statement was taken from the EarlyPrint/TCP TEI files instead.
- **Recommendation:** I retry it on the next pass; no decision is needed.

### C2. Ussher–Jones edition (OQ 3) — answered 2026-10-27
- CFAH cites Jones 2019 (21st edition). On 2026-10-27 the ministry URL for that edition returned 404, so the 2002 15th edition and Charts 1 and 4 were used for the earlier entries.
- **Kevin's ruling, 2026-10-27:** the 23rd edition (Master Books, 2026) governs a ussher-jones year where it differs from the 15th edition or the charts. The older figure stays in a note. See section M.
- **Kevin's ruling, 2026-10-28:** the 21st edition (2019) is display only. The 23rd edition still governs the sort. The only link is the Archive.org copy. See M6.

### C3. CFAH coverage (OQ 1)
- Six of a planned twenty CFAH papers are published in ARJ, and OSF holds preprints up to CFAH-19. Many records still say "pending CFAH reference".
- **Recommendation:** re-run the OSF collation monthly; `docs/cfah-osf-collation.md` lists every file.

### C4. OSF licensing
- All 21 OSF nodes have no licence (all rights reserved). The one exception is CFAH-3 (6hpbq), which is labelled GPL-3.0 with a blank holder.
- The site only cites, links and quotes briefly. OSF figures are text cards, and ARJ figures are hotlinked, never copied.
- **Recommendation:** no change.

### C5. Jordan backlog and the Daniel scans (OQ 21)
- The Daniel charts on garynorth.com are OCR'd scans and need checking.
- Backlog candidates that are still not records: the end of the Conquest (2560), the fall of Jerusalem (3425 / 505 SBC) and the decree of Cyrus (3474 / 456 SBC). Arphaxad, Terah, Isaac, Jacob and Aaron are now records.
- **Recommendation:** add them in a later batch.

### C6. Private Drive link on a public site
- The compilation's citation link (Drive id 1dPdwn1E…) only opens for you. Visitors get a sign-in or permission page.
- **Options:**
  1. Keep the link (as now; marked `private-copy`).
  2. Drop the link and keep the page citation.
  3. Share the file publicly, which is your call.
- **Also applies to** `generations-preparing-2e` (2nd edition of *Preparing the World for Jesus*, Drive id 1oWd9zew…). Its entries link to the Drive file, which opens only for accounts it is shared with, and it is not listed among the free source links. The 1st edition keeps its public S3 link.
- **Recommendation:** option 1. It is honest about where the data came from, and the label explains it.

### C7. Maps and IIIF (OQ 11 and 18)
- LoC item pages hit a Cloudflare challenge from the box. The IIIF thumbnails and info.json return 200.
- **Recommendation:** spot-check the 6 map records in a browser.

### C8. Licensing reminder (OQ 12)
- CFAH (© AiG), Jones and Jordan texts are cited and linked, with short quotes only. Jordan's full texts are in `sources/jordan` with your stated permission.
- **Recommendation:** no change.

### C9. Mothers, and sons, daughters and adopted children, on the family chart
- Issue 6 asks each person page to show a father and a mother, and sons, daughters and adopted children.
- Person records store `father` and `children` only. There is no mother, no sex and no adoption mark. The chart shows the recorded father, a dashed card that says the other parent is not recorded, and the named children. It does not call a child a son or a daughter, and it does not mark adoption.
- **Options:**
  1. Leave the schema as it is (as now). Add a mother, a sex or an adoption mark only when a source has been read for that person.
  2. Add optional `mother`, `sex` and `adopted` fields now, still empty until a source is read.
- **Recommendation:** option 1. A new field needs your approval, and an empty field would not change the chart.

### C10. Doré plates that need a record (2026-10-29)
- The 220 canonical Doré plates are linked only to people and events that already exist. Plates that need a record which does not exist (Jesus, Mary, Peter, Paul, Eve, Abel, and the others), and plates left unmatched because the scene or the name is ambiguous, are listed in `docs/DORE-SUGGESTED-RECORDS.md`.
- The illustration file stores each link as `{ "id", "basis", "note"? }`. A person is `named-in-title` or `depicted` (the note says who is shown and where). An event is `event-depicted`, or `named-in-title` when the file title names that event (Kevin, 2026-11-07, plate 113). `in-scripture-passage` is not a basis: a person who is only named in the verse, and not drawn, is not linked. That person rule is your ruling of 2026-10-29. The plate-by-plate decisions are in `docs/DORE-AUDIT.md`.
- **Options:**
  1. Leave the gaps as a list (as now). Add a person or an event only when you ask for that record.
  2. Add the suggested records in a later pass, still without changing any sort year.
- **Recommendation:** option 1 until you mark which names to add.

### C11. Two Doré plates whose picture and event do not use the same passage — answered 2026-11-07
- Plate 113, "Artaxerxes Grants Freedom to the Jews". `scripture_ref` is null because Ezra 7 and Nehemiah 2 both fit the title. `artaxerxes-decree` cites Neh 2:1, the cupbearer's private request in the twentieth year, and its note will not choose Artaxerxes Longimanus or Artaxerxes Mnemon.
- Plate 189 is the Luke 2 nativity: Mary, the infant, Joseph with a staff, shepherds and animals in a stable. `birth-of-jesus` cites Matt 2:1–23.
- Plates 121–123 are linked to the Esther events you named. The pictures are the next moment in each chapter (Vashti's refusal; Mordecai's parade; Esther accusing Haman). Those are recorded in `docs/DORE-AUDIT.md`. They are not a question.
- **Kevin's ruling, 2026-11-07:** Plate 113 is linked to the existing event `artaxerxes-decree` with basis `named-in-title`. The caption names Artaxerxes granting freedom, and that event is the Artaxerxes decree. `scripture_ref` stays null. `artaxerxes-longimanus` and `artaxerxes-mnemon` are not linked. No person or event was created, and the event record was not edited. Plate 189 keeps `birth-of-jesus` as it is. That event was not edited.

## D. Herodotus import (2026-10-18)

### D1. Events that only Herodotus dates
- Herodotus describes events that no tier 1–4 chronology dates, such as the fall of Sardis, the Cimmerian raid on Sardis, the Scythian dominion over Asia and the Magus's usurpation. Herodotus gives durations rather than BC years, so these events have no sort year.
- They are listed as "NEW record candidates" in `data/herodotus-dates-extract.md` and not created. The import does not add a Herodotus sort tier.
- **Options:**
  1. Leave them out (as now).
  2. Create them with a sort "derived" from a CFAH anchor through Herodotus's reign lengths. The arithmetic is shown in the extract, e.g. Astyages' fall = AP-7 560/559 BC.
  3. Wait for later CFAH papers.
- **Recommendation:** option 1 for now. Option 2 would make Herodotus's reign lengths drive the sort indirectly.

### D2. Cyrus: 29 years (Herodotus 1.214) or 30 (CFAH-3, AP-8)
- CFAH counts Cyrus's 30 years from 560/559 BC to the accession of Cambyses. Herodotus says Cyrus "fell, after reigning nine and twenty years".
- The site keeps CFAH's year for the sort and flags the difference.
- **Recommendation:** no change; it is flagged on the Cyrus page.

### D3. Moeris "not 900 years" before Herodotus (2.13) and other long Egyptian figures
- CFAH AP-17 places Moeris about 1679 BC, and its own section "Conflicting Information: Herodotus Nine Centuries Below Moeris" deals with this.
- Herodotus's priests' figures conflict with a 4004 BC Creation at any placement: 11,340 years of kings (2.142), Heracles 17,000 years before Amasis (2.43), and Tyre founded 2,300 years before his visit (2.44).
- These are recorded as Herodotus's statements, marked "framework" or "CONFLICT", and never used.
- **Recommendation:** no change.

### D4. The Battle of the Eclipse (1.74) and Generations' 585 BC
- The record `thales-predicts-eclipse` sorts provisionally at Generations' "May 28th, 585 BC".
- Herodotus puts the eclipse in the reign of Cyaxares. The CFAH-derived chain (AP-7 + Astyages 35 + Cyaxares 40) ends that reign at 595/594 BC, about 10 years before 585.
- **Recommendation:** keep the provisional sort and the flag. Ask Griffith/White whether a later CFAH paper treats the Median reigns.

### D5. Unused CFAH anchor points
- The Herodotus import added these CFAH-3/5 anchor points, which `docs/cfah-osf-collation.md` listed as found but unused:
  - AP-7 Era of Cyrus 560/559
  - AP-8 Pelusium 525
  - AP-12 Fall of Troy 1184/1183
  - AP-13 Xerxes 480
  - AP-32 Deioces 710/709
  - AP-10 First Olympiad 776/775 (on `first-olympic-games`)
- These records now sort by CFAH (tier 1) instead of their provisional Generations years:
  - `median-kingdom-under-deioces`: 710 BC instead of 712 BC
  - `first-olympic-games`: 776 BC, unchanged
- **Recommendation:** no decision needed; listed so you can see what changed.

### D6. Xerxes' accession: 486 BC (Herodotus's 36 years for Darius) or 496 BC (Preparing, 2nd ed.)
- `reign-of-xerxes-i` sorts provisionally at 496 BC, from the 2nd edition of Preparing ("496–475 BC"). The 1st edition printed 486–465 BC.
- Herodotus says Darius "reigned in all six-and-thirty years" (7.4). Generations' own 522 BC for Darius plus 36 gives 486 BC.
- The chain back from CFAH AP-13 (480 BC) through Herodotus 7.1–7.37 also gives Darius's death about 486/485 BC.
- **Options:**
  1. Keep 496 (as now; flagged).
  2. Ask Generations or Griffith whether 496 is a misprint.
- **Recommendation:** option 2. The 2nd edition's 496–475 has the same 21-year length as 486–465, which looks like a 10-year slip.

### D7. Plataea, Mycale and Artemisium
- `battle-of-plataea` and `battle-of-thermopylae` sort provisionally by Generations (479, 480). CFAH AP-13 dates the invasion to 480 BC and says it "ended in June 479 B.C.".
- `battle-of-salamis` (new) is "derived" from the AP-13 record `xerxes-invades-greece`.
- **Options:**
  1. Leave Thermopylae and Plataea provisional (as now).
  2. Re-sort them as "derived" from `xerxes-invades-greece`, like Salamis, and add Artemisium and Mycale the same way.
- **Recommendation:** option 2, if you agree that a battle inside CFAH's dated campaign may take the campaign's anchor.
---

## E. CFAH complete pass (added 2026-10-18; appended, earlier items not reordered)

The full checklist (every AP 1–61, every OSF AP, every CFAH-1 Table 1 row, every king list) is `data/cfah-coverage.md`, regenerated by `node scripts/cfah/import.mjs`.

### E1. Internal CFAH inconsistencies found in the complete pass (extends B13)
- **Why it matters:** none of them changes a sort by itself. The records follow the section headings (or the later paper) and quote both readings in the note.
- **I1. AP-87 used twice (OSF CFAH-14 v1.0).** p. 16 gives "Accession of Sargon II, Fall of Samaria - 722 BC - Anchor Point #87" and "Shamshi-Adad IV - 1053 BC - Anchor Point #87". Both are recorded, each with its own record (fall-of-samaria; shamshi-adad-iv-conquers-assur). CFAH-15 p. 10 cites AP-87 for the 1053 BC event.
- **I2. AP-17: 1690 B.C. vs 1679.** CFAH-3 heading "AP-17: Joseph Alive in 1690 B.C."; CFAH-6 Table 1 lists #17 at 1679. The record death-of-moeris keeps the CFAH-6 value it already used, with both cited.
- **I3. Anchor Point #2 = founding of Thinis 2188 BC?.** CFAH-6 "Thinis Group" says "our Anchor Point #2 for the founding of Thinis in 2188 BC", but AP-2 is the Dispersion (2192/2191) and AP-3 is "Egyptian Cities Founded" 2189/2188 (CFAH-2 Table 3; CFAH-6 Table 1). Probably AP-3 was meant. No data change.
- **I4. CFAH-5 Table 3 AP column offset by one.** Table 3 "Kings after the Flood—Berossus reconstructed" numbers Period 2 and Dynasties 1–8 as AP 39–47, but the section headings of the same paper give Dynasty 1 = AP-38, Median Dynasty 2 = AP-39 … Dynasty 8 = AP-45 (and AP-46 to 48 are other events). The records follow the section headings.
- **I5. Berossus dynasty boundaries differ between CFAH-5 Table 3 and its section headings.** Table 3: Dynasty 2 from 2192, Dynasty 7 706–625, Dynasty 8 625–538. Headings: AP-39 2191–1968, AP-44 705–626, AP-45 626–539. AP-43 heading ends Dynasty 6 at 706 while its text gives Sargon II's death as 705 (CFAH-5 calls the 706 a one-year error by Berossus). Records use the headings.
- **I6. Ashur-danin-pal's death: 823 vs 824 B.C. (CFAH-5).** Section "Sardanapalus": "coreigned with his father from 843 to 823 B.C."; AP-43 section: "from 843 until his death in 824 B.C."; AP-33 says he "presumably died in the last year of Shalmaneser III, 823 B.C."
- **I7. Pepi I reign: CFAH-5 vs CFAH-6.** CFAH-5 §8 "Sargon of Akkad and Pepi I": "Pepi I reigned from about 1646 to 1593 B.C."; CFAH-6 (Userkare section): "1637 BC ±2 years, start of Pepi I sole reign". Both kept on the person record (different statements: whole reign vs sole reign).
- **I8. Sargon of Akkad: CFAH-5 range vs OSF CFAH-15 AP-92.** CFAH-5 §8: earliest start of Sargon's reign 1642 B.C., latest death 1553 B.C.; CFAH-15 (OSF) AP-92 fixes the start of his reign over Akkad at 1619 BC (inside the CFAH-5 range).
- **I9. Yu of China: AP-4 2197 BC (CFAH-2) vs AP-94 2192/2191 BC (OSF CFAH-17).** CFAH-17 revises Yu's accession to the Dispersion year. The record keeps the published AP-4 first (sets the sort) and the preprint AP-94 second.
- **I10. AP-23 Kali Yuga: February 7 vs February 6, 3104 B.C. (CFAH-3).** Heading and text give February 7; the Fig. 9 caption reads "February 6, 3104 B.C.". CFAH-3 then uses January 1, 3104 B.C. "for simplicity".
- **I11. AP-26 section: two likely typos (CFAH-3).** It counts "eight cycles back from 2967 B.C." (2697 is the Chinese first-cycle date given just above) and "down from the Saptarshi Cycle in 2176" (the Saptarshi era is 3176 B.C., AP-25).
- **I12. AP-12 Fall of Troy described differently.** CFAH-3 AP-12 is "The Fall of Troy"; CFAH-6 Table 1 lists #12 (1184/1183) as "Fall of Troy, Death of Nilus".
- **I13. AP-73 Treaty of Kadesh: 624/623 vs 623 BC (OSF).** CFAH-9 "AP-73: Treaty of Kadesh, 624/623 BC"; CFAH-13 cites it as "623 BC (CFAH-9, Anchor Point #73)".
- **I14. AP-110: two descriptions (OSF).** CFAH-19 makes AP-110 the 1450 BC high-water event "in the year of Joshua's Conquest"; CFAH-17 cites "CFAH-19, Anchor Point #110, Joshua's Long Day in 1450 BC".
- **I15. Death of Nitocris cited as AP #20 (CFAH-6).** CFAH-6 §D ("The Death of Merenre II …") prints "1479 BC death of Nitocris (CFAH-3, AP #20)"; the same paper earlier cites it as "(CFAH-3, AP #16)", and AP-16 is Nitocris (AP-20 is the Great War).
- **I16. Egyptian Dispersion year 2190 vs "2090 BC" (CFAH-6).** CFAH-6 "Heracleopolis Group": "Several of the Egyptian records seem to use a start date about six months later in 2090 BC", then counts from "the Egyptian date of the Dispersion in 2190 BC". 2090 is evidently a typo for 2190.
- **Recommendation:** keep the data as recorded. Optionally send this list to Griffith and White; I won't contact anyone without your go-ahead.

### E2. Phase 1: the remaining published anchor points now set the sort
- Recorded in this pass: AP-4, 5, 6, 9, 11, 19, 23 to 26, 33, 34 and 42 to 45. That is 12 new events and 4 existing events updated (`xia-dynasty-founded`, `alexander-conquers-egypt`, `founding-of-rome`, `neo-babylonian-empire`).
- AP-7, 8, 10, 12, 13 and 32 were added an hour earlier by the Herodotus import (section D), and those entries are kept. AP-31 was already on Enosh's death. AP-37 does not exist in the papers.
- Every hand-made CFAH anchor entry now carries its AP number (`cfah_ap`). Every OSF entry is marked `cfah_preprint` and shows an "OSF preprint" tag.
- **Sort changes:**
  - Alexander takes Egypt: 330 → 332 BC
  - the Neo-Babylonian Empire: 605 → 626 BC
  - the founding of Rome and the founding of Xia keep their years but are now tier 1
  - all are listed in `data/cfah-coverage.md` section 5 and in each record's sorting note.
- **Recommendation:** no decision needed.

## F. Morecraft import

Source: Joe Morecraft III, *A Christian Survey of World History from Creation to the Reformation* (your scanned PDF, 417 pages). The full table is in `data/morecraft-dates-extract.md`.

### F1. Provisional sorts from Morecraft
- Records that only Morecraft dates (no CFAH, Ussher–Jones, Ussher or Generations date) were created by the import and sort provisionally by his printed year, the same way Generations-only records do (A8). Every other record keeps its sort, and Morecraft is shown as a secondary row.
- **Options:**
  1. Keep the provisional Morecraft sorts until a tier 1–4 date is found (as now).
  2. Leave such records unsorted (people) or derive them from a related record (events).
- **Recommendation:** option 1. The alternative hides these events from the timeline.

### F2. Publication details
- The copy has a cover and a title page but no copyright page, so no publisher, year or edition is printed, and the PDF has no creation date. `data/sources.json` leaves the year empty and links to the Heritage Presbyterian Church listing of the book.
- **Question:** do you know the edition or year of your copy? If so, I will add it.

### F3. Morecraft against the provisional Generations dates
None of these records has a tier 1–4 date, so the sort stays on Generations and Morecraft is shown as a second row. Pages are printed (PDF).
- `ezra-returns-to-jerusalem`: Morecraft's section heading "458–445 B.C." (p. 19 (PDF 28)) vs Generations 468 BC.
- `sennacherib-besieges-jerusalem`: Morecraft gives Sennacherib's reign as 704–681 B.C. (p. 42 (PDF 50)). Generations puts the siege at 713 BC, before that reign begins. This is the familiar gap between Hezekiah's "fourteenth year" in Ussher-style reckoning and the Assyrian king lists.
- `martyrdom-of-polycarp`: Morecraft gives A.D. 162 (p. 103 (PDF 111)); Generations gives AD 156.
- `augustine-succeeds-valerius`: Morecraft gives A.D. 395 (p. 123 (PDF 131)); Generations gives AD 397.
- `alfred-the-great` death: Morecraft gives "848–901" (p. 169 (PDF 177)); Generations gives AD 899.
- `william-tyndale` birth: Morecraft gives "probably in 1484" (p. 220 (PDF 228)); Generations gives 1494.
- **Recommendation:** no change. These are display rows, and the extract lists them. Tell me if you want Morecraft preferred over Generations anywhere.

### F4. Morecraft against himself
- The fall of Babylon is dated 539 B.C. on p. 27 (PDF 35) but 536 B.C. on p. 44 (PDF 52), the "Ancient Empires" pages. Both are recorded on `fall-of-babylon-539-bc`.
- Servetus is "sentenced to death" on "October 26, 1533" (p. 187 (PDF 195), checked against the page image). The book itself places this during Calvin's second Geneva ministry (1541–1564), so 1533 is probably a misprint for 1553. The statement is listed but not mapped to any record.
- **Recommendation:** no change.

### F5. Dates to check against other sources
- Council of Ephesus: the book's table prints "(A.D. 432)" (p. 81 (PDF 89), checked against the page image). The council is usually dated 431. The new record `council-of-ephesus` sorts provisionally at 432 as printed.
- Assyria "founded as early as 1700 B.C." (p. 41 (PDF 49)) comes far after CFAH's Assyrian anchor points (e.g. Shamshi-Adad I). It is listed as a conflict and not mapped.
- **Recommendation:** for Ephesus, add a CFAH or Ussher date if one is found (it would then set the sort automatically).

### F6. New records and the "Ancient Empires" pages
- 34 new records (23 events, 11 people) are listed in the extract. Kings with only a reign (Henry VIII, Edward VI, Elizabeth I, James I, Charles I) have no birth year, so they are unsorted people; their timelines show the reign.
- PDF pp. 49–59 ("Ancient Empires") appear to reproduce outside "Fact Finder" material, with an image credited to "Daily Bible Study www.keyway.ca" (PDF p. 57). Their dates (Assyrian, Babylonian and Persian king lists) are recorded as Morecraft's, with a note.
- **Question:** keep the dates from these pages, or drop them as not the author's own?
## E (continued). CFAH complete pass

### E3. Phase 2: every CFAH-1 Table 1 row now has a record
- All 22 rows of CFAH-1 Table 1 ("Biblically derived dates from Ussher and Jones") now carry a `table1_baseline` entry.
- Six rows were missing, and are now recorded:
  - 721 or 720 BC on `fall-of-samaria`
  - 606 BC on `daniel-taken-to-babylon`
  - 597 BC on `second-siege-of-jerusalem`
  - 586 BC on `fall-of-jerusalem-586-bc`
  - 536 BC on the new `cyrus-decree-of-return`
  - 516 BC on `second-temple-completed`
- **Sort changes** (provisional Generations sort replaced by tier 2):
  - Daniel taken to Babylon: 605 → 606 BC
  - Samaria, the second siege, 586 BC and the Second Temple keep their years but are now tier 2
- **Recommendation:** no decision needed.

### E4. Phase 3: rulers and king lists
- **New person records (24), each with CFAH reign or death entries:**
  - From CFAH-6 (Egypt, Old and Middle Kingdoms): Nebka, Merenre I, Merenre II, Nitocris, Pepi I, Userkare, Unas, Inteff III, Mentuhotep IV, Amenemhat III, Senusret III, Neferhotep I and Sobekneferu.
  - From CFAH-5 (Mesopotamia): Cush's reign at Babel, Semiramis I, Ninyas/Gilgamesh, Sargon of Akkad, Ghandash, Shalmaneser I, Tukulti-Ninurta I, Kashtiliash, Ashur-danin-pal, Sargon II, Kandalanu and Nabopolassar.
- **Existing records updated:**
  - Two existing people got CFAH dates: Cush (reign) and Mycerinus/Menkaure (death "about 1790 BC").
  - Two CFAH-2 epochs were attached to existing events: Sicyon "2089 or 2076 BC" and Trier "2053 BC".
  - The rulers' 22 linked events now list them under People.
- **How these dates behave:**
  - None of these dates is an anchor point or a Table 1 row, so they use the new display-only basis `paper_text`. They never set a sort; rulers with no birth year have no sort year.
  - Their lifetime timelines use the CFAH reign (and a CFAH death year where one is printed) to set the window.
- **King lists:** `data/king-lists.json` (schema and validator check added) holds 7 lists, shown at /king-lists/:
  - Berossus's eight dynasties
  - the Dynasty 7 Royal Canon
  - the Mesopotamian rulers
  - the Egyptian rulers
  - CFAH-6 Table 6 (dynasty dates)
  - the dated rows of the Sothis King List
  - the CFAH-2 epochs
- **Not stored, with reasons** (also in `data/cfah-coverage.md` section 4):
  - Lists that give lengths or ages only: Eratosthenes, Ctesias and the Chinese patriarchs.
  - Peru and Yao–Shun: there is no event for them, and they are not anchor points (A1).
- **Open choice:** should the people schema let a CFAH reign set a ruler's sort year when no birth year exists? At present persons sort on birth only, so these rulers sit in the "undated" group of people lists. **Recommendation:** leave as is, because the sort rule is birth-based by design.
- **Importer order:**
  - The Herodotus importer keeps only the first CFAH entry per slot on its own people, and drops CFAH-only reign slots.
  - So the CFAH importer (`node scripts/cfah/import.mjs`) must run after it. It is idempotent and restores its entries.
  - I put CFAH dates on only one Herodotus person (Mycerinus), and only in the death slot.

### E5. Phase 4: OSF preprint anchor points, and what is still out
- **Every numbered OSF anchor point found (AP-62 to AP-110, 44 numbers) is now recorded.**
  - This pass added 37 of them: 29 new events, and AP entries on 9 existing events.
  - AP-82 and AP-88 to 93 were already recorded.
  - Numbers 81 and 95 to 98 occur in no OSF file.
  - All are marked `cfah_preprint`, cite "OSF preprint", and rank as CFAH anchor points (A1, option 1).
  - Six OSF sources were added (`cfah-8/9/10/17/18/19-osf`). Their licenses were checked through the OSF API: none set.
- **Sort changes:**
  - **`egyptian-hittite-peace-treaty`: 1279 BC (provisional) → 624 BC (OSF AP-73, "Treaty of Kadesh, 624/623 BC").** CFAH-9 places Rameses II in the 7th century BC, so this record moves about 650 years.
  - **`fall-of-samaria`: 721 BC (CFAH-1 Table 1, published) → 722 BC (OSF AP-87, preprint).** Under the tier rule a preprint anchor point outranks a published Table 1 row.
  - `partholan-colonizes-ireland`: 2036 → 2035 BC (AP-103).
  - `exodus` and `fall-of-nineveh` keep their years but are now tier 1.
- **Where a published anchor point exists, it still sets the sort** and the OSF entry is shown second:
  - Xia: AP-4 2197 BC over AP-94 2192/2191 BC
  - Joseph's famine: AP-58 over AP-101
  - Djoser's famine: AP-49 over AP-102
  - Death of Sargon II: AP-34 over AP-86
- **Done (2026-10-18, phase 5; see E6).** ~~Not imported:~~ the per-king rows of the OSF king lists and supplementary tables (CFAH-7B Dynasties 1–13; CFAH-9 and 10 Dynasties 19 to 26; CFAH-14 Assyria; CFAH-15 Sumer, Akkad and Babylon; CFAH-16 Israel and Judah). They are long reconstruction tables with hundreds of rows. Only their numbered anchor points are recorded.
- **Options:**
  1. Leave as is.
  2. Import them paper by paper as display-only `paper_text` preprint entries on new ruler records.
- **Recommendation:** for the 624 BC treaty, keep the CFAH sort, since that is what the tier rule says, but tell me if OSF preprints should not move records this far. For the king lists, option 1 for now, and option 2 for CFAH-16 first if you want the kings of Israel and Judah.

### E6. Phase 5: the per-king rows of the OSF tables (E5 done)
- **Done.** You asked for "the rulers and people from the six papers AND OSF", so E5 option 2 is now applied to every OSF king-list and supplementary table in docs/cfah-osf-collation.md. The data is in `scripts/cfah/osf-tables/` (76 tables), the person matching in `scripts/cfah/osf-kings-map.mjs`, and the engine in `scripts/cfah/osf-kings.mjs` (run by `node scripts/cfah/import.mjs`).
- **Rules followed:**
  - A row with BC years printed in the table gets a `paper_text` reign entry on a person record. The entry is marked `cfah_preprint` and cites the OSF file, version, table and page. The date text is the table's cells, verbatim.
  - These entries are display only: no person's sort changed (E4).
  - A row with regnal lengths only is listed in data/king-lists.json with its lengths as printed, without a record. No BC year was computed from a length.
  - Groups, gaps, totals, headings and damaged names are listed with the reason.
- **Counts:** 76 lists, 755 rows.
  - 410 reign entries on 360 people: 322 new records and 38 existing ones reused.
  - The reused records include the Herodotus kings (Cheops, Chephren, Mycerinus, Sabacos, Psammetichus I, Necho II, Psammis, Apries, Amasis II and Psammenitus), the CFAH phase 3 rulers, the Genesis and Generations people (Mizraim, Cush, Nimrod, David, Solomon, Samson and Samuel), and Morecraft's Alexander.
  - 24 more rows link to existing records without a date: AKL kings to the Genesis patriarchs, and the Median kings of CFAH-13.
  - 11 rows link to events (Xia, Shang, Zhou, the yugas and Cecrops), and 310 rows have no record.
- **Identifications taken from CFAH, please check:**
  - CFAH-9 pairs each Dynasty 19 king with a Dynasty 26 king. Seti I's row is on psammetichus-i, "Rameses B" on necho-ii, Khaemwaset on psammis, Merneptah on apries and Amenmesse on amasis-ii.
  - CFAH-11 makes Alexander the Great the alter ego of Rameses VII (331–323 BC, now a CFAH reign entry on alexander-the-great).
  - CFAH-15: Gišur and Meš-ki'ag-gašer are Cush, En-mer-kar is Nimrod, Dumuzi is Semiramis, and Gilgamesh is Ninyas.
  - CFAH-16: the kings of Qatna are Saul, Ishbosheth, David, Solomon, Jeroboam I, Nadab, Ahaziah and Jehu.
  - CFAH-7B: Menes is Mizraim, Usimare (Dynasty 12) is Userkare, and Neferirkare Kakai appears in both Dynasty 2 and Dynasty 5.
- **Still out, with reasons:**
  - Synchronism and event tables: they date events, not reigns. These are CFAH-8 Tables 1–4 and 8–10, CFAH-9 Tables 1, 3, 7–9, CFAH-13 Tables 1 and 4, CFAH-14 Tables 2 and 4, CFAH-15 Tables 1 and 2, CFAH-16 Table 3, CFAH-17 Table 2, and CFAH-19 Tables 3–7.
  - CFAH-8 Table 11 is a cross-reference grid in which a row does not name a single king. Its kings are in CFAH-9 Table 6 and CFAH-10 Tables 6–9.
  - CFAH-7B Tables 4, 5, 11 and 18 are not king lists: turning points, anchor points, Egyptologists' durations and pyramids. The timeline figures and the gmx5j master chart are graphics.
  - CFAH-6 on OSF duplicates the published paper, and t3vu5 is an older copy of CFAH-7A.
  - CFAH-16 has no full table of the kings of Israel and Judah. Only its Tables 1 and 2 give per-king dates, so most kings of Judah (and Israel after Jehu) still have no CFAH date.
  - Third-party dates quoted in CFAH tables are listed but not put on records:
    - Hamilton's Chinese sovereigns (CFAH-17).
    - The chroniclers' dates for Cecrops and Crotopus (CFAH-19).
    - Kitchen's and current scholarship's Dynasty 22 (CFAH-8 Table 12, CFAH-10 Table 2).
  - CFAH-10 Table 7, row "Osorkon III" (757/719–713 BC): listed without a person. The text gives these years to Bocchoris (I18).
- **New internal inconsistencies (continuing E1):**
  - **I17. Rameses II end year 678 vs 578 BC (CFAH-9 Table 2).** Table 3 and Table 7 have him die in 578. The entry keeps "644 | 678" and uses only 644 for the timeline.
  - **I18. CFAH-10 Table 7 "Osorkon III" in Dynasty 24.** The text interprets "the 6 years of Bocchoris/Bakenranef as his sole reign from 719 to 713 BC".
  - **I19. CFAH-10 in-table captions differ from the list of tables.** Tables 6 and 8 read "Data for Dynasty 23", and Table 9 reads "CFAH Solution for Dynasty 24". The list-of-tables titles (Dynasties 24, 25, 25) are used.
  - **I20. CFAH-8 has two tables numbered 14** (Dynasty 18 reigns; Amenemhab vs Thutmose annals).
  - **I21. Huang-di "2763 - 2863" in the Hamilton table (CFAH-17).** The end year is before the start, probably 2663.
  - **I22. Ishbosheth's end year, 1049 (CFAH-16 Table 1) vs 1048 BC (Table 2).** Both are kept.
- **Recommendation:** keep the entries display only, as now. Tell me if any of the CFAH identifications above should not attach CFAH dates to the existing records (especially Alexander and the Herodotus kings of Dynasty 26). If so, I will list those rows without a person instead.

## H. Cory, Ancient Fragments (1876 Hodges), pass 1

Source: Isaac Preston Cory, *Ancient Fragments*, new and enlarged edition, ed. E. Richmond Hodges (London: Reeves & Turner, 1876). Internet Archive `corysancientfrag00coryuoft`, opened 2026-10-23. The table is `data/cory-dates-extract.md`. Cory is display only. No sort year changed. `year_bc_ad` is null on every Cory entry.

### H1. Sammuges, his unnamed brother, and Sardanapallus
- Polyhistor (p. 87, the word "years" at the top of p. 88) prints "Then Sammuges (Saulmugina ?) reigned 21 years, and likewise his brother 21 years." The brother is not named. The next sentences give Sardanapallus the Chaldean 21 years "After Samuges".
- The three figures are stored separately. The brother has no record. Sammuges and Sardanapallus are not merged.
- **Recommendation:** leave them separate.

### H2. The parenthesis "(b.c. 878)" at the founding of Carthage
- Menander (p. 30) prints: "In the seventh year of his reign, his sister (Dido), fled from him, and founded the city of Carthage in Libya (b.c. 878)". The parenthesis sits in the sentence, immediately before the Josephus citation.
- It is stored only inside the quotation. `year_bc_ad` is null. `founding-of-carthage` stays on its Generations provisional sort ("Sometime between 800 and 900 BC"). 878, if it is a year, falls inside that range. Status in the extract: consistent.
- **Options:**
  1. Keep it as a quotation only (as now).
  2. Store 878 as `year_bc_ad` on the Cory row, still without letting Cory set the sort.
- **Recommendation:** option 1. The parenthesis may be Hodges's gloss, and Cory must not become a sort tier.

### H3. Ninus and Nimrod
- Castor (p. 91) prints "Ninus reigned over the Assyrians 52 years." That statement is a display entry on the existing person `ninus`, which the Raleigh import already created. The Raleigh document was not replaced, and its sort was not changed. He is not linked to `nimrod`.
- **Recommendation:** leave them unlinked unless you want Ninus identified with Nimrod.

### H4. Which edition: 1826, 1832, 1876, and the roadmap's 1828
- The title page prints "LONDON: REEVES & TURNER, 196, STRAND" and "1876". The editor signs "LONDON, 1876".
- The preface prints "The first edition of this work appeared in 1826".
- An advertisement footnote prints "The 2nd edition was published in 1832".
- The roadmap names an 1828 edition. That year was not on the pages opened for this pass. This pass uses the 1876 Hodges edition throughout.
- **Question:** keep 1876 as the Cory source, or do you want the 1828 printing read as well?

### H5. Hodges's introduction (printed pp. 43–50)
- Those pages are the editor's own BC dates (a Nabonassar era, dynasty lengths, an eclipse). They were not entered. They are not fragments.
- **Recommendation:** do not add them in a later pass.

### H6. Manetho as the next Cory pass
- Manetho, the Old Chronicle and the Laterculus in this volume were not read. A later pass can add them as further display rows on this same `cory` chronology, not as a new source.
- **Recommendation:** next Cory pass, same source, still display only. Hales stays a separate pull request.

### H7. Xisuthrus and Noah
- Apollodorus, Abydenus and Polyhistor place the flood in the time of Xisuthrus, the tenth antediluvian king. The text does not call him Noah. He was not added to `the-flood`'s people. The Flood's sort stays CFAH AP-29, 2348 BC.
- The 120 sari and the printed 432,000 years are on `the-flood` as display rows, status framework. They do not move the Flood.
- **Recommendation:** do not identify Xisuthrus with Noah.

### H8. Salmanasar and Shalmaneser I
- The Tyrian heading on p. 30 is "Of the Invasion of Salmanasar (or Shalmaneser)." Elulæus's 36 years were not attached to `shalmaneser-i`.
- **Recommendation:** leave them unlinked.

### H9. Eleven kings with no number
- Polyhistor (p. 85) prints "eleven kings during . . . . years". The footnote says "No number is given in the original text." CFAH's 33 years for Babylon dynasty 3 were not written into the blank.
- **Recommendation:** leave the blank.

### H10. Two kings named Hiromus, and two named Ithobalus
- Hiromus son of Abibalus (p. 28: thirty-four years, lived fifty-three; Solomon's contemporary) is `hiram-of-tyre`. Hiromus brother of Merbalus (p. 32: twenty years; "In his time Cyrus was king of Persia") is `hiram-of-tyre-ii`.
- Ithobalus priest of Astarte (p. 30: thirty-two years, lived sixty-eight) is `ithobalus`. Ithobalus of the siege (p. 32: Nebuchadnezzar "beseiged Tyre for thirteen years"; no reign length) is `ithobalus-ii`.
- **Recommendation:** keep the pairs separate.

### H11. Semiramis's 42 years
- Castor (p. 91) prints that Semiramis "reigned over the Assyrians 42 years." That length is on `semiramis-i` and on `reign-of-semiramis-i`. The person's CFAH note already says "Her 42-year reign". Status: agrees. No BC year was stored.
- An OSF king-list row elsewhere gives Dumuzi/Semiramis 30 years. This pass does not change that row and does not treat 42 as a correction of 30.
- **Recommendation:** leave both figures on their own rows.

### H12. Records Raleigh already had
- `belus` and `ninus` already exist from the Raleigh import. Cory's statements for those names were appended as display entries on those same records. Their descriptions still begin "Added from the Raleigh import". Their Raleigh entries and sorts were kept. The Cory person summaries were not applied.
- These pairs were not linked and were not merged: `sardanapallus` (Cory) and `sardanapalus` (Raleigh); `esarhaddon` (Cory) and `asarhaddon` (Raleigh); `semiramis-i` and `semiramis`; `ninyas` and `ninias`; `cambyses-ii` and `cambyses`; `evil-merodach` (Cory) and `euilmerodach` (Raleigh).
- **Recommendation:** leave each pair as two records until you say they are the same person.

### H6, addressed by pass 2 (2026-10-27)
- Manetho, the Old Chronicle and Eratosthenes are now display rows on the same `cory` chronology. This edition prints one English Manetho list, with bracketed variants, and cites Syncellus and Eusebius at the ends of the books. It does not print separate Africanus, Eusebius and Syncellus columns. The editor's note on p. 125 points to Bunsen. Those parallel lists were not copied from Bunsen.
- No Lydian king list with reign lengths was found. The Periplus of Hanno has no reign list. Castor's Assyrian canon was already in pass 1. Persian kings appear inside Manetho's 27th and 31st dynasties and in the Berossus fragments.
- **Recommendation:** keep this one list. A later pass is needed only if you want a different edition that prints the parallel columns.

### H13. One English Manetho list
- See H6. Brackets such as "[or, Assis]" and "(or Shishak)" are the edition's own words and are inside the quotation.
- **Recommendation:** do not invent an Africanus column for this edition.

### H14. Printed totals that do not match the printed reigns
- Both figures are kept, status internal. A sum we add is labelled "Our check (not a figure of the text)" and is not stored as a year.
- Dynasty 1: "253 [or 263, according to the true reckoning]". Our check is 263.
- Dynasty 4: "274 years [or 284, according to the correct computation.]" Our check is 284.
- Dynasty 5: "248 years [or, 218 years.]" Our check is 218.
- Dynasty 6: Phiops "reigned till he had completed his hundredth year". The total is 203. Our check is 203 if that hundredth year is counted as 100. The 100 is not stored.
- Dynasty 12: "Altogether 160 years", and Sesostris is "41 [or, 48]". Our check is 153 with 41, and 160 with 48.
- Dynasty 18: "Altogether 263 [or, 259]". Amōs has no length. Our check of the printed lengths is 262.
- Dynasty 19: "Altogether 209 years". Thuoris has no length. Our check of the six lengths is 204.
- Dynasty 22: "Altogether reigned 120 years". Our check is 116.
- Dynasty 29: the heading says four kings and five names are printed. "Altogether 20 years and four months". Our check of the year figures is 21, plus 4 months.
- Africanus, p. 99: the prose says 744 years from the Exodus to the Temple. The table's 4457 minus 3705 is 752. Our check only.
- **Recommendation:** keep both printed figures. Do not pick one.

### H15. Josephus's numbers are not the dynasty list's numbers
- Apachnas is 61 years in the dynasty list and thirty-six years and seven months in Josephus. Assis is 49 years, and forty-nine years and two months. The eighteenth-dynasty lengths and Josephus's lengths on pp. 129–130 were not merged by position. Ianias (fifty years and one month) was not merged with Staan (50 years).
- **Recommendation:** leave them as separate statements.

### H16. Eratosthenes' years of the world
- They are inside the quotation. `year_am` is null. Nothing was converted to BC.
- Mines, (Menes), sixty-two years, is on `menes`. Athothes (59 years) is not `athothis`. Phruron, "who is Nilus", is `phruron` and was not attached to `nilus`. Nitokris (6 years) is `nitocris-theban`, not `nitocris`.
- The 36th king is printed as dots (14 years). No person was created.
- **Recommendation:** leave the years of the world unconverted, and leave Phruron and nilus unmerged.

### H17. The Africanus table is the editor's summary
- pp. 98–99 are the biographical notice, which says it is abridged from Bunsen. It is the only printed Hebrew chronology of Africanus in the volume, so it was entered, labelled as that summary, with null year fields.
- The Incarnation is year of the world 5500, and the editor adds "(which we, following the Hebrew text, according to Archbishop Usher, make 4004)". Neither number is stored. Status CONFLICT on `birth-of-jesus`. The Flood is A.M. 2262, status CONFLICT on `the-flood`. The sort is unchanged.
- The 215 years of the sojourn, the 744, the 1020 from Ogyges and Phoroneus, the same 1020 between Moses and Solomon, and the 25 years for Joshua are the editor's prose on p. 99.
- **Recommendation:** keep them as display quotations. Say if an editorial summary is out of scope (H5) and they should be removed.

### H18. Names that were attached, and names that were not
- Attached because the 1876 text, or the existing record, is already that king: Athothis, Sethenes (`senedj`), Kenkenes (CFAH Dynasty 1), Cheops (the Suphis of 66 years, not the Suphis of 63), Nitocris (12 years), Bocchoris (6), Psammetichus (54), Nechao the 2nd and Joahaz, Vaphris/Hophra and Apries, Amosis/Amasis, Nepherites, Achoris, Psammuthis (1 year) and Nephorites, Darius son of Hystaspes (36, agrees with pass 1), Xerxes the Great (21), Artaxerxes (41, on `artaxerxes-longimanus`; the text does not say Longimanus), Cambyses, Ochus, Arses, Kephren, Diabies (Shuckford already has this Theban king at 19 years).
- Josephus p. 65, twenty-nine years, is Nabopolassar (pass 1 prints 20). p. 67, two years, is Evil-Merodach (pass 1 prints 12). Neriglissar's four years agree. Nabonidus's seventeenth year is the same reign as pass 1's 17 years, status consistent. Nebuchadnezzar's forty-three years agree.
- Not attached: the first Nechao (8 years) is `nechao-d26`, not any other Necho. Amōs of the eighteenth dynasty is `amos-d18`, not `ahmose-i`. Teos of the thirtieth dynasty is `teos-d30`, not `teos`. Nectanebes and Nectanebos are new records, not `nectanebus`. Sesonchis (or Shishak) is `sesonchis`, not `shoshenq-i`. Tarkos [Tirhakah] is `tarkos`, not `taharqa`. Sesostris is not Senusret III. Sesoosis (33 years) is not Sesostris. Zeet is not `zet`. Amyrteos is not `setnakht`. Dynasty 18 and 19 Ramesses are not Rameses I, II or III. Chembres (50 years) is not Cheops or Suphis. Phruron is not `nilus`. Sanchoniathon's Ilus is `ilus-sanchoniathon`, not Raleigh's `ilus`. Hecataeus's high priest is `hezekiah-high-priest`, not king `hezekiah`. Darius the son of Xerxes (19 years) is not `darius-nothus`. The Xerxes of 2 months is not Xerxes the Great.
- **Recommendation:** leave these pairs unmerged until you say they are the same person. The Artaxerxes of 41 years, and Tarkos [Tirhakah], are the two I would most want a yes or no on.

### H19. Diodorus's closing citation says Book ii
- The canon ends: "From Diodorus Siculus, Hist., Book ii." It was left as printed.
- **Recommendation:** do not correct the book number in the citation.

### H20. The fifteenth dynasty and Eusebius's seventeenth
- A footnote on the Hyksos says "This is the Seventeenth Dynasty according to Eusebius." The kings were recorded as the edition's fifteenth dynasty.
- **Recommendation:** keep the edition's number.

### H21. Osarsiph
- The editorial footnote on p. 132 says "By Osarsiph he means Moses." That footnote was not used as a link. The fragment itself, on p. 135, says his name was changed and he was called Moyses (Mouses or Moses). That sentence is on `moses`. Osarsiph has no record.
- **Recommendation:** keep the fragment's sentence on Moses, and do not add a record for Osarsiph.

### H22. Totals that belong to no king
- "Total 990 years" is the line after Bocchoris and is not his reign. "Total 1,050 years" closes book 3. "192, who reigned 2,308 years" and "96 kings, and 2121 years" are book totals. None of these was given a new event. An event with no tier 1–4 year cannot be created.
- **Recommendation:** leave them unmapped.

### H23. Thallus, "Theophylact"
- p. 83 prints "From Theophylact ad Autolycus". The citation was left as printed. It was not corrected to Theophilus.
- **Recommendation:** leave the printed name.

## G. Raleigh, *The History of the World* (1617), full table (2026-10-23)

The chronological table (sig. 781b to the FINIS trailer) is entered as display only. Nothing was converted from his yeere of the World to BC. No `sorting_year` on an existing record was changed. New people are tier `none`, with `sorting_year` null. Display titles of people taken from the table are modern English spelling. His printed spelling is an alternate name (G10). The importer is `scripts/raleigh/import.mjs`. Counts and every skipped cell are in `docs/raleigh-pass-log.md` and `data/raleigh-dates-extract.md`.

### G1. No chart for a person who has only his yeere of the World

A new person has a Raleigh year and a null CFAH birth. `site/build.mjs` draws a lifespan only from a tier birth or death, a CFAH reign that already has a BC year, or a linked event with a sort year. These people therefore render as `{none: true}`. His number is on the page. It is not placed on the BC axis. Say if you want a display-only AM axis for them.

### G2. No new events

The table was attached only to events the portal already had: the Flood, Enoch's translation, the Passover (Exodus), and the births of Abraham, Isaac, and Moses, plus Moses' flight to Midian. Other dated sentences stay in the skip log. One to decide:

- World 2994, sig. 786b: "Salomon beganne to build the Temple 480. yeeres compleat after the deliuerance out of Aegypt." Solomon's own reign is entered ("1. Salomon, 40", World 2991, sig. 786b). The temple sentence was not attached to `temple-dedication`.

### G3. Figures he prints twice, entered once

The table year is the one stored. The other figure is quoted in the note and has no second `year_am`.

- Abraham: body and table 2009; the 2008 line names Eusebius and Augustine (B3, now recorded).
- Passover: table and sig. 184a print 2514. Sig. 174a also prints "2514. to Codoman, or after our account, 2513."
- Moses' flight: the table row is World 2473. Sig. 184a says "in the yeere of the World 2474."
- Moses' death: the table row is "The Last yeere of Moses." at World 2553. Sig. 206b prints "yeere of the World 25 54", with a space. That spaced figure was not joined into 2554.
- Peleg: the table has "1. Peleg." at World 1758, with no length. Sig. 113a says "yeere of the World 1757. or 1758." 1757 was not entered.
- Nimrod: the table reign is "1. Nim rod. 114" at World 1788 (sig. 782a). Book II, ch. I, §VIII, sig. 164a also prints "which number of 114. necessitie bestoweth on Nimrod", and then "liued in all but one hundred seuenty nine yeeres: whereof hee reigned one hundred and twelue". The 179 and the 112 are in the note, not as years.
- Birth plus the printed span is not always the death row. Both stay as printed: Adam 1 + 920 and a death at 930; Enoch's birth cell prints 265 and the translation row is World 987; Abraham 2009 + 175 and a death at 2183; Salah 1694 + 433 and a death at 2126; Eber 1724 + 464 and a death at 2187. His own note on the table says the patriarchs' years are reckoned complete.

### G4. Year cells that are not Julian = World + 682

These were not corrected and were not entered. The full list is in the extract. The two that touch people already in the portal:

- "The last yeere of Sem." prints 3840 and 2158 (sig. 783a). 3840 − 2158 is not 682, so the row was not entered and the figures were not corrected.
- "The last yeere of Isaac." prints 2970 and 2298 (sig. 783b). The difference is 672, not 682.

Shem's birth cell is ". Sem. 600" at World 1559. It has no "1." The birth is entered, and the note says the "1." is not printed. Arphaxad's "1. Arphaxad 438" sits on a heading row with no yeere of the World and was skipped. Jared's birth "1. ●ared. 962" is illegible; "Iared dyed" at 1422 is entered. Serug's "1. Sarug. 2●0" is illegible; "The last of Sarug" at 2049 is entered. "Seth ay ed" at World 1042 is printed that way and was not read as "dyed".

### G5. Two figures after one name

His notation is "1. Name, LENGTH". Some cells then print a second figure, and the following rows of that column carry a rising pair (for example 33, then 50, then 66, then 89). The second figure was not taken as the length, and the first was not taken either, because the cell does not print a single length. They are listed. Among them:

- "1. Sesac 26 167" (World 3010, sig. 786b)
- "1. Cephrenes 50. 121" (World 3142, sig. 787b)
- "3 1. Antiochus Theus. 16 50" (World 3771)
- "4 1. Selencus Callenicus 20 66" (World 3787)
- "1. Simon the iust 28 219" (World 3792)
- "5 1. Antiochus the Great . 36. 89" (World 3810)
- "6 1. Selencus Philopator, 12. 125" (World 3846)
- "7 1. Antiochus Epiphanes, 12. 137" (World 3858)

Say if the first figure should be entered as the length, with the second quoted and unused. "247 1. Onias high Priest 39." (World 3820, sig. 793b) has one figure after the name, so 39 is the length entered. The 247 stands in the column where neighbouring rows print the rising total. It is in the date string and is not a second year.

### G6. Names that share a cell, and names that are not persons

One length for two names was not split: "Debora & Ba", "Atreus and Thyestes", "Salmanassar or Nabanassar", "Cyaxares or Darius the Mede", "Antipater and Alexander the sonne of Cassander". "1. Dynastie. 178", "1. Interregnum, 2.", and "Iehoram againe" were not made into people. "1. Philip King of Macedon 24. yeeres, and part of the 25." (World 3672) is listed. A later cell, "4 1. Philip. 42." at World 3812, is a separate person, `philip`.

### G7. People kept apart on purpose

- `cyrus-the-great` carries "1 Cyrus 7." at World 3495 (sig. 790a). "Cyras in Persia, 23" is a different new person, `cyras-in-persia`. They were not merged.
- "1. Darius the Mede 2." is `darius-the-mede`. The combined cell "Cyaxares or Darius the Mede" was not attached to `cyaxares`.
- Egyptian "1 Cham 161" is `cham`, a reign under the kings of Egypt. It was not attached to Ham son of Noah.
- `iudas-macchabaeus` is "1. Iudas Macchabaeus, 6." at World 3867 (sig. 794a), column "Iewes and Daniel". He was not attached to Judah. A rowspan on the row above had put that cell under Rome until the column was read with the span.
- `hosea` is column Israel. The same rowspan had put him under Judah.
- `demtrius` is the brace expansion of "1. Demtri{us}. 6." at World 3739. A later cell, "2 1 Demetrius 10" at World 3790, is `demetrius`. The spelling was not corrected.
- The table's "1 1. leroboam, 22." (World 3031, sig. 787a) is on `jeroboam-i`. The printed spelling was kept in the date.
- Manasseh the king was not attached to `manasseh` (son of Joseph). The high-priest cell "1. Manasses high Priest, 27. 191" is listed with the two-figure cells and was not entered.
- Death labels with no existing person were not made into people: Codrus, Amasis, Epaminondas, Alexander ("Alexander dyed 17. dayes before the Summer Solstice", World 3708; not attached to `alexander-the-great`), and "Hiero King of Syracuse dyes" (World 3815).

### G8. His own years that have no event to receive them

- Sig. 94b: Bucholzerus has Rome "in the Worlds yeere 3219", and "the account which I follow" has it "built in the Worlds yeere 3280". The table row at 3280 enters Romulus ("1 1. Romulus, 37.", sig. 788b). The 3280 was not made into a founding event. The same row's long note begins "Rome built" and then turns illegible.
- Sig. 273b: "The persecution of the Ammonites lasted 18. yeeres, and ended in the yeere of the World 2820."
- Sig. 263a: "which terme expired in the Worlds yeere 2691. In the dayes of Ehud..." Othniel and Ehud have their own reign cells. 2691 was not stored as a death.
- Sig. 161b: "the yeere of Ismaels birth was the Worlds yeere 2094". The table row is "Ismael borne" at World 2095. No Ishmael person was created.

### G9. What I need from you

1. Whether G5's first figure should be entered as the length.
2. Whether the temple sentence at World 2994 should be attached to `temple-dedication`.
3. Whether `cyras-in-persia` is Cyrus the Great, and whether `darius-the-mede` is the portal's Cyaxares.
4. Whether AM-only people should stay off the chart (G1).

### G10. Modern display names, and no BC parenthetical (2026-10-23)

People taken from the table now have a modern English display title. Raleigh's printed spelling is `alt_names`, so a search for the 1617 form still finds the person. The date string is still his cell, verbatim. Record ids were not renamed. The separations in G7 are unchanged. `demtrius` and `demetrius` are both titled Demetrius. `cham` is titled Ham (Egypt) and is not Ham son of Noah. `cyras-in-persia` is titled Cyrus in Persia. `manasses` is titled Manasseh and is not `manasseh` (son of Joseph). The printed names lephta, Iair, and Thola are alternate names on the existing judges Jephthah, Jair, and Tola. Those three were not given a second person.

No BC year was added. To the Reader, sig. 780b, says: "This IVLIAN Perioà, after the present accompt, alwayes exceedes the yeares of the World by 682." His example is Jehoshaphat beginning in the 3774th year of the Julian Period, the 3092nd of the World, and the 99th of the Temple. 3774 − 3092 is 682. He does not state a year before Christ, and he does not give the epoch that would turn that offset into one. `year_bc_ad` on his entries stays null. "seuen hundred and fourtie yeeres before Christ borne" dates the Erythraean Sibyl. It is not a rule for turning a yeere of the World into a year before Christ.

Decision (2026-10-23): Raleigh stays AM only. No BC parenthetical will be added. `year_bc_ad` on his entries stays null.

Superseded for display only on 2026-10-28. See G11. `year_bc_ad` on his entries still stays null.

### G11. Derived BC beside Raleigh's yeere of the World — decided 2026-10-28

Kevin's ruling, 28 October 2026: "All of Raleigh's AM dates should provide the BC calculated date in parentheses based on his Year of creation in 4032 BC."

**Decided by Kevin on 2026-10-28: keep the anchor. AM 1 = 4032 BC (`RALEIGH_CREATION_BC = 4032`).**

Raleigh's Julian Period column (JP 683 = AM 1, sig. 781b) implies 4031 BC under JP 1 = 4713 BC. Kevin chose 4032. The 4031 reading is recorded here and is not the formula.

The page shows `AM 1656` and an italic `2377 BC`, written `AM 1656 (<em>2377 BC</em>)`. Only the BC or AD year is italic. Adam is `AM 1` and italic `4032 BC`. A year of our Lord, from AM 4033, is italic the same way, for example `AD 1`. The word "derived" is not written beside the year. A page that shows at least one italic year says "Dates in italics are derived" and names this Creation anchor. The year is not written into `year_bc_ad`. It does not set `sorting_year`, a standby placement, a span, or a tier. A cell marked "Not derived" stays as printed.

A year before Christ is 4033 minus AM. When AM is 4033 or later, the year of our Lord is AM minus 4032. There is no year 0.

To the Reader begins on sig. 780b. On sig. 781a he writes: "This IVLIAN Perioà, after the present accompt, alwayes exceedes the yeares of the World by 682." On sig. 780b the worked example is: "That IEHOSOPHAT began his 〈◊ 〉 in the 3774. of the IVLIAN Aera, in the 3092. of the World, and in the 99. yeare os the Temple." 3774 − 3092 is 682. The table's first year cell, sig. 781b, is "683 1. Adaˉ 920", so AM 1 is Julian Period 683. The portal takes Julian Period 1 as 4713 BC, so Julian Period 683 is 4031 BC, one year earlier than the 4032 anchor. Kevin chose 4032.

He does print a few years of our Lord, and one span "before Christ borne". None of them converts a yeere of the World:

- sig. 302a: "who liued seuen hundred and fourtie yeeres before Christ borne" (the Erythraean Sibyl; already noted in G10).
- sig. 97b: "the yeere of our Lord 1557".
- sig. 169a: William, Archbishop of Tyre, "about the yeere of our Lord, one thousand one hundred eightie".
- sig. 191b: "before Christs comming" (no year).
- sig. 382b: a council "about the yeere of our Lord 368".
- sig. 524b: "yeere of our Lord, One thousand, foure hundred, ninetie and fiue".
- sig. 781a: Queen Elizabeth, "the 17. of Nouember, in the yeare of our LORD 1558".

**Closed.** Kevin confirmed on 2026-10-28 that the italic year stays on 4032 BC, one year later than the Julian Period reading of 4031 BC.

## I. Names on person pages (2026-10-24)

### I1. Approve the name-form file, and say how far the witnesses should go

- **Why it matters:** every person page now has a Name section (alternate spellings, original-language letters, and footnotes). The letters live in a new file, `data/name-forms.json`, with `schema/name-forms.schema.json`. A new field or file needs your approval before merge.
- **What is entered:**
  - Biblical Hebrew, Aramaic and Greek are the forms printed by STEPBible TIPNR (CC BY 4.0), read 2026-10-24. The TIPNR file is not copied into the repo. A form is attached only when one of its verses is already a `scripture_refs` entry on that person, and the English name matches. 109 of 110 people who have a scripture reference matched. None were ambiguous.
  - History spellings are letters already printed inside a passage stored on the person: Raleigh 1617, Josephus (Whiston), Herodotus (Rawlinson), Ussher 1658, and Cory 1876. The footnote quotes the name, not the whole sentence.
  - `alt_names` that do not appear in one of those passages stay on the page as “Written source not yet attached.”
  - No inscription is entered. The page says so.
- **Not equated:** `apries` cites Jeremiah 44:30. TIPNR’s individual for that king is headed Hophra, and it does not list the English “Apries,” so the Hebrew was not copied onto Apries. Herodotus’s English spelling “Apries” is footnoted from the passage already on the record.
- **Options:**
  1. Keep this boundary: original letters only from a verse the person record already cites; Greek only when that verse is one of them; inscriptions empty until a writing has been read.
  2. Also show the Greek form TIPNR gives for a matched individual even when the person record does not cite the New Testament verse (Abraham would gain Ἀβραάμ at Matthew 1:1).
  3. Add a named Hebrew edition (for example a facsimile of the Leningrad Codex) as a second check before the letters are called the Masoretic writing rather than “as printed in TIPNR.”
  4. Name the inscription editions to read next. Nothing is invented in the meantime.
- **Recommendation:** option 1 for this merge, and option 3 before any caption says “Masoretic text” rather than “TIPNR.” The footnotes already say the letters are the ones TIPNR prints.

## J. Bible reference popover (2026-10-24)

### J1. Amundson Interpretive Version address — answered 2026-10-25

- **Answer:** the files are at `https://aivbible.kevinamundson.me/usx/`, with each book in a subfolder.
- **What the popover does now:** the Berean Standard Bible still comes from `https://bible.helloao.org/api/BSB/{book}/{chapter}.simple.json`. The Amundson Interpretive Version is read as USX. For 1 Samuel it tries, in order, `/usx/1SA/08-1SA.usx`, `/usx/08-1SA/08-1SA.usx`, `/usx/08-1SA.usx`, and `/usx/1SA/1SA.usx`. The other books use the same pattern. The names `08-1SA.usx` and the rest are the file names in the local AIV USX set. Footnotes are left out. If every request fails, the Berean Standard Bible still shows and the AIV block says it could not be loaded.
- **Still open:** on 2026-10-25 the host returned HTTP 520 for `/usx/` and for those files, with no `Access-Control-Allow-Origin` header, so the filename inside the folder could not be confirmed from the live site. When the host is up it still has to send that header, or the browser cannot read the USX.

## K. Shuckford, *The Sacred and Profane History of the World Connected* (1819, ed. Creighton), volume 1

Source: Samuel Shuckford, fifth edition, revised by James Creighton (London: William Baynes, 1819), volume 1. Read 2026-10-24 in a Tolle Lege Press facsimile of that edition (ISBN 978-1-60702-153-7). Links point at the Princeton Theological Seminary scan, Internet Archive `sacredprofanehis01shuc`, full view, published 1819. The table is `data/shuckford-dates-extract.md`. Shuckford is display only. No sort year changed. Anno Mundi is not converted to BC. A BC year is stored only where the page prints “before Christ” or “before our Saviour”.

These items were first written as section J. The Bible reference popover already uses J, so this section is K.

### K1. Only volume 1 was in the file
- The supplied PDF is volume 1. It ends with “END OF VOL. I”. Volumes 2–4 were not imported.
- The preface says tables that adjust his years of the world to the Julian period and the Christian era will come when the whole work is done. Those tables are not in this volume.
- **Recommendation:** ship this volume as display only. Read volumes 2–4 in a later pass on the same chronology, still without converting Anno Mundi to BC.

### K2. Adam’s birth is year of the world 1
- The Hebrew table on printed p. 44 counts Adam’s birth as year of the world 1, and his death as 930. The same row prints a life of 930 years.
- The repo’s Masoretic check uses AM 0 for Adam’s birth. His death at AM 930 agrees with `masoretic-genealogy`.
- The display row records 1. The sort is unchanged.
- **Recommendation:** leave both figures. Do not move the Masoretic birth to year 1, and do not rewrite Shuckford’s 1 as 0.

### K3. Abraham born A. M. 2008 and A. M. 2001
- Printed p. 169: “by the Hebrew chronology, that Abraham was born A. M. 2008”.
- Printed p. 251: “Abram was born in the one hundred and thirtieth year of Terah, three hundred and fifty-two years after the Flood, A. M. 2001”. Page 252 says this birth was fixed by the Hebrew chronology.
- Page 44 places the Flood at anno mundi 1656. He does not reconcile 2008 with 2001, or 1656 plus 352 with 2001.
- Both years are on `abraham` birth and on `abraham-birth`. Neither changes the sort.
- The Tolle Lege facsimile prints a clear 1 in A. M. 2001. Internet Archive leaf `page/n344` is printed p. 251 and has the same sentence. The last digit on that leaf is blotted, so the scan alone does not confirm 1 or 8. The stored year is the clear facsimile digit.
- **Recommendation:** leave both of his printed years, with 2001 taken from the facsimile. Do not change 2001 to 2008 because of the blot. Scripture governs.

### K4. Ninus at A. M. 2017 and at A. M. 1957
- Printed p. 164: “after a reign of two and fifty years, died A. M. 2017”.
- Printed p. 171: “A. M. 1957, the year in which I have placed the beginning of Ninus’s reign”, counted 1,300 years back from Sardanapalus at A. M. 3257.
- A start of 1965 is not printed in the death sentence and is not stored. 1957 plus 52 is not 2017. Both statements are entered.
- **Recommendation:** leave both. Do not store a computed start.

### K5. Mizraim, or Menes, at A. M. 1772 and at A. M. 1805
- Printed p. 183 and p. 186: Menes began A. M. 1772, called the Hebrew chronology.
- Printed p. 187: another computation “consequently began A. M. 1805”. He writes that he cannot say which of them, or whether either, is the exact truth.
- A rejected count that would place Mizraim A. M. 1633, twenty-three years before the Flood, is in the extract only. It is not on the person.
- **Recommendation:** keep 1772 and 1805. Do not adopt 1633.

### K6. Enoch’s table column is headed “Died”
- The Hebrew table’s last column is “Died in the year of the world”. Enoch’s cell is 987.
- The entry is on `enoch` translated, which is where this repo keeps his end. The note says the heading is “Died”.
- **Recommendation:** keep it on translated. Do not add a death slot for Enoch.

### K7. Athothes and the existing Athothis
- Printed p. 246: “A. M. 2034, when Athothes, the second king of Thebes, died”. The spelling is Athothes.
- The year is on the existing person `athothis`. CFAH equates that person with Narmer. Shuckford does not say Narmer.
- **Recommendation:** leave the attachment, with the doubt in the note. Do not rename the person, and do not add Narmer as his name.

### K8. Fohi and Noah
- Printed p. 26 reports Fohi about 2952 years before Christ, and a second figure of 2847 years before our Saviour. Shuckford says the age of Fohi coincides with that of Moses’ Noah, and he treats them as the same person.
- `fohi` is a separate unsorted person. He is not an alternate name on `noah`.
- **Recommendation:** keep the records apart. Scripture’s Noah is not renamed from a Chinese king-list.

### K9. Sardanapalus, and Ananim
- Printed p. 171: “The death of Sardanapalus happened A. M. 3257”. That year is on Raleigh’s `sardanapalus`, not on Cory’s `sardanapallus`.
- Printed p. 191: Ananim, also called Curudes, “reigned sixty-three years, and so died A. M. 2006”, from Syncellus. The year is on the Genesis 10 person `anamim`. No second person was created.
- **Recommendation:** leave both attachments. Do not merge the two Sardanapalus records.

### K10. Dated statements with no record to receive them
- No new events were created. A new event would need a sorting year, and this chronology must not supply one. These stay in the extract only:
  - Abraham’s move from Ur to Haran, A. M. 2078 (the year is the first line of p. 252).
  - Jacob’s pillar, “even as ancient as A. M. 2246” (p. 314).
  - The start of Chaldean astronomy, A. M. 1771 (p. 170).
  - A later Scythian settlement, “about A. M. 3400” (p. 89).
  - The rejected Mizraim year A. M. 1633 (p. 185).
  - The Parian Chronicon composed A. M. 3741, a footnote reporting Ussher (p. 306).
- **Recommendation:** leave them unmapped until an event already exists, or until you approve a new event that can sort from a tier 1–4 year.

### K11. The facsimile and the 1819 scan
- The file that was read is a modern Tolle Lege facsimile. The dates were read in that facsimile. Printed pages 13, 44, and 246 were also opened on the 1819 scan (`page/n100`, `page/n131`, `page/n339`) and agree. Links use the scan.
- The Septuagint table on p. 50 was seen. Only the prose result, “so fix it A. M. 2263, instead of 1657”, is entered, and it is marked framework. He does not adopt it. Individual Septuagint cells are not entered: Seth’s death-year in that table does not agree with that row’s own addition.
- **Recommendation:** keep the links on the 1819 scan. Do not enter the Septuagint cells in this pass.

### K12. Six new people stay unsorted
- `fohi`, `nilus`, `egialeus`, `diabies`, `syphis`, and `danaus` have no tier 1–4 birth year. Each is tier `none`, with `sorting_year` null.
- **Recommendation:** do not make Shuckford a provisional sort tier.

### K13. Branch name
- You asked for the branch `Samuel-Shuckford`. The standing rule is `gb/<task-slug>`. The branch was cut from `origin/main` at `999da18` and was not pushed to `main`.
- **Recommendation:** keep the name you asked for on this pull request.

### K14. The letters on p. 26 are Sevedo
- The page prints “Alvarez Sevedo places his reign not so early, imagining it to be but 2060 years”.
- The clause does not repeat “before Christ”, so no BC year is stored. The name is entered as Sevedo. It was not corrected to another spelling.
- **Recommendation:** keep Sevedo, as printed. A later pass can cite another edition if that edition prints a different name.

## L. Hales, *A New Analysis of Chronology* (1830, 2nd ed.), pass 1

Source: Rev. William Hales, D.D., second edition, corrected and improved, four volumes (London: printed for C. J. G. & F. Rivington, 1830; printers Gilbert and Rivington, St. John’s Square). Title pages and imprints of all four volumes were opened on 2026-10-27. The scans are Boston Public Library copies, Internet Archive `newanalysisofchr01hale` through `newanalysisofchr04hale`, full view. The table is `data/hales-dates-extract.md`. Hales is display only. No sort year changed. He prints a B.C. column in these tables, so that figure is `year_bc_ad`. Anno Mundi is not stored and is not converted.

### L1. The edition is 1830, not the 1809–1812 first edition
- The roadmap names *A New Analysis of Chronology* (1809–12).
- The full-view scans that were opened are the second edition, 1830, four volumes. Each title page prints “SECOND EDITION, CORRECTED AND IMPROVED” and “MDCCCXXX”.
- No 1809 URL was used.
- **Recommendation:** keep the 1830 second edition as the source of these rows. A later pass can add the first edition only after its own title pages are opened.

### L2. The synopsis opening is cited as p. xxxii
- Volume II, the first synopsis leaf, has no page numeral in the header. The next leaf is headed xxxiii.
- The link is Archive `page/n35`. The citation says p. xxxii.
- **Recommendation:** keep p. xxxii, with that note. Do not invent a printed numeral that is not on the leaf.

### L3. He adopts the longer ages. Creation is B.C. 5411
- The parenthesis on a patriarchal line is the Hebrew age. The other age is the one he adopts. Only the B.C. column is stored.
- His Creation is B.C. 5411 and his Deluge is B.C. 3155. Both conflict with the Masoretic years. Scripture governs. The sort is unchanged.
- Period 2 goes Arphaxad, Salah, Heber, Peleg. He prints no second Cainan. None was added.
- The line “1. Deluge, Shem 2 3155” is not stored as Shem’s birth. The 2 is the Y-column interval to Arphaxad at 3153.
- **Recommendation:** leave his printed B.C. years on display. Do not store the parenthetical Hebrew ages, and do not move the Masoretic figures.

### L4. Judah’s kings were not merged with Israel’s
- Abijah, Jehoshaphat, Jehoram, Ahaziah, Joash, Amaziah, Uzziah, Jotham, Ahaz, Amon, Jehoahaz, Jehoiachin, and Zedekiah of Judah had no record. New people were created, tier `none`.
- They were not attached to Raleigh’s Israel-column records (`iehoabaz`, `ioas`, `ahaziah-king-of-israel`).
- Manasseh the king is on `manasses`. He is not `manasseh`, the son of Joseph.
- Jehoiakim the king is on `iehoiakim`. Jehoiakim the high priest is a new person.
- Jeshua the high priest is not Joshua the son of Nun.
- **Recommendation:** keep the Judah kings and the high priests apart from the lookalikes.

### L5. Darius the Mede, Darius Hystaspes, Menes, and Sesostris
- “Darius the Mede, or Cyaxares” is on `darius-the-mede` only. The existing `cyaxares` record was not used.
- “Darius Hystaspes” is on `darius-i` only. `darius-hystaspis` was left unlinked.
- “Menes reigns in Egypt” 2412 is on the existing person `menes` (Cory, Ancient Fragments). It is not a new person, and it is not `menes-abdul-noor`. CFAH-7B identifies “Menes / Iry-Hor / Hor-Aha” with `mizraim` (“Menes is Mizraim”). That link is noted here. The Hales year was not copied onto `mizraim`.
- “Sesostris reigns in Egypt” 1308 is in the extract only. It was not placed on `reign-of-senusret-iii`.
- “Cecrops reigns at Athens” 1558 is on `reign-of-cecrops`, not Cecrops II.
- **Recommendation:** leave the Darius and Sesostris attachments. Keep the Hales Menes year on `menes`, and do not copy it onto `mizraim` or `menes-abdul-noor`.

### L6. The Temple lines
- Synopsis “Temple begun” 1027 and Table XI “Foundation of Solomon’s Temple” 1027 have no foundation event. They stay in the extract.
- “finished” 1020 is on `temple-dedication`. The note says the record is the dedication.
- “Second Temple begun” 535 is on `temple-rebuilding-begins`. “Temple finished” 516 is on `second-temple-completed`.
- **Recommendation:** do not put 1027 on the dedication. Leave 1020 there, labelled as his “finished”.

### L7. Lines with no event to receive them
- No new events were created. A new event would need a sorting year, and this chronology must not supply one.
- Unmapped lines include the servitudes, Job’s trial, Abraham’s move to Charran and to Egypt, the rescue of Lot, Gerar, the intended sacrifice, Nathan’s prophecy, the offences and flights in Saul’s and David’s reigns, Esther’s marriage, Sesostris, the Cali yuga, the Chinese Tcheou line, the Julian Period, and the Era of Iphitus.
- “Dispersion of mankind” 2614 and “Division of the Earth” 2614 are on `first-territorial-division`. “Nimrod’s kingdom and Confusion of Tongues” 2554 is on `dispersion` and on `nimrod` reign. Those are different years in his table.
- “takes Babylon” 536 is on `fall-of-babylon-539-bc`. His year and the event’s year disagree. The attachment is kept so the conflict is visible.
- **Recommendation:** leave the unmapped lines in the extract until an event already exists, or until you approve a new event that can sort from a tier 1–4 year.

### L8. What this pass does not contain
- The rest of Table XI on p. 101: the Seleucid era (312), Era Cæsarea (49), Era Juliana (46), Era Hispanica (38), and Vict. Actiaca (30).
- All of p. 102, headed A.D., from the Vulgar Christian Era through the Netherlands (1566), then the Arundel Marbles.
- Synopsis Periods VIII–X, which begin on the same page as Nehemiah’s reform (high priests from Eliashib’s last 7 years, the Maccabees, and the New Testament).
- The narrative of volumes I–III, and the patriarchal comparison tables in volume I.
- Volume IV, the synopsis of profane king lists.
- **Recommendation:** stop here. A later pass can take the next clean block, still display only.

### L9. Nineteen new people stay unsorted
- `abijah-of-judah`, `jehoshaphat`, `jehoram-of-judah`, `ahaziah-of-judah`, `joash-of-judah`, `amaziah`, `uzziah`, `jotham`, `ahaz`, `amon`, `jehoahaz-of-judah`, `jehoiachin`, `zedekiah`, `ishmael`, `gedaliah`, `zerubbabel`, `jeshua-high-priest`, `jehoiakim-high-priest`, and `eliashib` have no tier 1–4 birth year. Each is tier `none`, with `sorting_year` null.
- These nineteen were checked again against every person now on main, including Cory pass 2. No further duplicate was found. The Judah kings stay apart from Raleigh’s Israel-column records, as in L4. Jehoiakim the high priest stays apart from `iehoiakim`. Jeshua the high priest stays apart from Joshua the son of Nun.
- Hales’s Belshazzar is Raleigh’s `balthasar`, the same king. “3. Belshazzar 5 558” is on `balthasar` reign, and “his feast and death 553” is on `balthasar` death. “Belshazzar” is an `alt_names` entry. No `belshazzar` person is created. The rows are not on Nabonidus and not on `belshazzar-co-regent`.
- Jehoahaz and Jehoiachin print “3 m.” and have no B.C. year. Nebuchadnezzar’s “25 last” and Darius Nothus’s “3 first” are stored as he prints them, not as worked-out accessions.
- **Recommendation:** do not make Hales a provisional sort tier.

### L10. “Our check” is not a stored year
- The adopted ages from Adam through Noah sum to his printed 2256, and 5411 minus 2256 is his Deluge 3155. The period totals 1002, 545, 498, 120, 404, and 166 match the B.C. column the same way. Accession steps inside Judah match the reign lengths he prints, including the interregnum of 11 years after Amaziah.
- Those products are already his printed figures. The notes say “Our check”. Nothing extra is stored.
- **Recommendation:** leave the checks in the notes. Do not add a derived year.

### L11. Judges stay in dates.reign
- Kevin’s ruling, 2026-10-27: Samuel and the other judges keep the figures Hales prints in `dates.reign`. The same slot is used for every such row that has a person record: Joshua and the Elders, Othniel, Ehud, Gideon, Abimelech, Tola, Jair, Jephthah, Ibzan, Elon, Abdon, Samson, Eli, and Samuel (the call, the twelve years, and the joint judgeship).
- Deborah and Barak have no person record. “4. Deborah and Barak 40 1406” stays on the event `deborah-and-barak`. Shamgar has no person record. His name stays on Ehud’s reign entry and on the event `shamgar-judges-israel`.
- **Recommendation:** leave these rows in `dates.reign`. Do not move them to birth.

## M. Jones, 23rd edition, Appendix F (2026)

Floyd Nolen Jones, *The Chronology of the Old Testament: A Return to the Basics*, 23rd edition ("Classic, Color with Additions – Final Edition"), Master Books, 2026, ISBN 978-1-61458-210-6 (digital). Appendix F, "Dates for Major Biblical Events", printed pp. 278–280 (PDF pp. 313–315). Source id `jones-chronology-ot-2026`. The 15th-edition source `jones-chronology-ot-2002` stays. Earlier ussher-jones citations were not bulk-retargeted where the printed AM is the same.

### Kevin's rulings (27 Oct 2026)

Applied on `gb/jones-sort`. The tier order is unchanged: a CFAH anchor point, then CFAH-1 Table 1, then Ussher–Jones, then Ussher.

1. Jones sets the sort for any record with no CFAH year. That covers the Old Testament, the intertestamental period, and the New Testament. Where a CFAH or Table 1 year is present, that year keeps the sort and Jones stays on display.
2. A Jones row sets a record's sort only when it names the same event. A row that names a different event is display only, or its own record, and does not move the other record.
3. Sennacherib's 713 BC "1st invasion as Tartan" is `sennacherib-besieges-jerusalem`. The record `sennacherib-first-invasion` was merged into that slug. On 2026-10-28 Kevin ruled that `/events/sennacherib-first-invasion/` redirects there (301). The alias stays on the event, and the build writes `site/dist/_redirects`. The 709 BC "2nd invasion as pro-rex" is the separate record `sennacherib-second-invasion`. It does not set the siege.
4. The 23rd edition governs a ussher-jones year where it differs from the 15th edition or the charts. The older figure stays in a note with its citation. AD years stay as printed. Exception: Othniel, Ehud, and Deborah and Barak keep the oppression-start years 1418, 1378, and 1298 BC. The 23rd-edition deliverance years (1410, 1360, and 1278) stay in the notes.
5. Jones's birth years set the sort for the undated people in M4. Sarah's printed pair is AM 2018 and 1987 BC. Both figures are stored. The sort uses the printed 1987 BC, and the mismatch is flagged.
6. Where the Jones year matches the year already stored, and the row is the same event, the tier is `ussher-jones` and the citation is the 23rd edition.
7. Reign-start sorting was left open on 2026-10-27 and resolved on 2026-10-28. See M3. A person with `dates.reign` and no tier-ranked birth year sorts on the reign start. A tier-ranked birth year still wins.
8. The notes that said the New Testament and intertestamental scope was pending were removed.

### M1. New Testament and intertestamental scope — closed 2026-10-27
Appendix F continues through the intertestamental period and the New Testament. Those rows were entered on `ussher-jones` with the printed AM and AD years. The first pass left a note on each that the New Testament and intertestamental scope was pending Kevin's ruling.
- **Question:** should these figures stay on `ussher-jones` and sort, or stay display-only until you rule on scope?
- **Recommendation:** leave them sortable and flagged. Do not blank the printed AD year.
- **Kevin's ruling:** they sort. Jones governs the New Testament and the intertestamental period until a CFAH year exists. The pending-scope notes were removed. The printed AD year was not blanked. Rows 325–334 keep the first-printed AD figure, flagged where it does not match Jones's usual AM check.

### M2. Which edition later citations should use — answered 2026-10-27
Existing ussher-jones entries still cite the 15th edition (2002) or the charts. The 23rd edition was added for Appendix F.
- **Question:** should a later pass retarget old Jones citations to the 23rd edition?
- **Recommendation:** keep both source ids. Do not retarget old citations in this pass.
- **Kevin's ruling:** where the 23rd edition prints a different year for the same event, that year governs the ussher-jones entry and the sort. The older figure stays in a note. Citations were not bulk-retargeted where the figure is the same. The 15th-edition source id stays. For the patriarch births, the 15th-edition compendium printed an AM and no BC. That AM-only entry is kept. The 23rd edition's printed BC is the new entry in front of it, and it sets the tier. No AM was converted. Cushan stays 1418 BC (A2). Othniel, Ehud, and Deborah and Barak keep their oppression-start years by the exception in ruling 4.

### M3. Reign-start sorting — resolved 2026-10-28
The northern kings and Roman emperors added in the Jones pass have an accession and no birth year. Appendix F prints no end years, so no spans were stored. That includes Trajan's "until AD 117", Zimri's 7 days, and Shallum's 1 month.
- **Question:** should a reign start sort a person who has no birth year?
- **Recommendation (2026-10-27):** no. That would need a validator change. Not in that pass.
- **Kevin's ruling, 2026-10-27:** do not sort on reign-start years yet. Whether a later pass should do so stayed open.
- **Kevin's ruling, 2026-10-28:** a person whose record has a `dates.reign` slot, and who has no tier-ranked birth year, sorts on the start year of the reign. The year is the `year_bc_ad` already stored on that slot. It is not derived from a length. Tier order is unchanged: a CFAH anchor point, then CFAH-1 Table 1, then Ussher–Jones, then Ussher. Only those four tiers may set it. Within Ussher–Jones, the 23rd edition (2026) governs over an older Jones edition. Display-only sources stay display-only. A tier-ranked birth year still wins over a reign start. `sorting_basis.slot` is `reign_start` when the reign start sets the sort, and is omitted when the sort comes from birth. The person page says which one, for example "Sorted by reign start (Ussher–Jones)". Records already sorted from a birth year are not changed. Othniel, Ehud, and Deborah and Barak remain events. Their oppression-start years stand. Judges stay in `dates.reign`. A judge sorts on a reign start only when that slot already holds a tier 1–4 year.

### M4. Printed AM and BC/AD that do not match
Jones's own rule is that a BC number added to its AM counterpart yields 4004. Where the printed pair does not, both figures are stored and neither was adjusted. The sort uses the printed BC or AD year.
- Row 81, dreams of the baker and the butler: AM 2286 and 1717 BC (sum 4003). Entered.
- Row 276, Esther made queen: AM 3490 and 515 BC (sum 4005). Entered.
- Row 280, deliverance of the Jews: AM 3496 and 509 BC (sum 4005). Entered.
- Row 40, Sarah's birth: AM 2018 and 1987 BC (sum 4005). Entered on 2026-10-27. `sarai` sorts at the printed 1987 BC. AM 2018 is stored, and the mismatch is flagged.
- Row 99, Moses' death: AM 2553 and 1452 BC (sum 4005). Not entered.
- Row 303 prints AM 4004 as 1 AD. A derived check, not stored, is AM minus 4003. These printed AD years do not match that check: row 325 (AM 4055, AD 51; derived 52), row 328 (AM 4059, AD 54; derived 56), rows 329 and 330 (AM 4063, AD 58; derived 60), rows 331 and 332 (AM 4065, AD 60; derived 62), row 333 (AM 4066, AD 61; derived 63), row 334 (AM 4068, AD 63; derived 65). Row 326 Felix, AD 52, matches AM 4055. Row 335, Nero's persecution, is the same kind of offset and was not entered.
- **Recommendation:** leave the printed pairs. Do not adjust either figure.
- **Kevin's ruling, 2026-10-27:** that recommendation stands. Sarah uses the same first-printed rule. Rows 325–334 keep the first-printed AD figure.

### M5. Identifications and rows left alone
- Job is Issachar's third son (Gen 46:13), on `job`, not `jobab`. The trial and the death print "year fairly accurate".
- Promise of Isaac is a new event. It was not added to `covenant-of-circumcision`.
- Founding of Solomon's Temple, 1012 BC, is a new event. It was not placed on `temple-dedication`. The 23rd edition's dedication line ("3000 1004 Dedication of Solomon's Temple") is now on `temple-dedication` as display only. CFAH-1 Table 1, 1012 BC, keeps the sort.
- Sennacherib's first invasion (713) was first entered as `sennacherib-first-invasion`. On 2026-10-27 Kevin ruled that it is the same event as `sennacherib-besieges-jerusalem`. The new record was merged into the existing slug. On 2026-10-28 the old URL redirects there. The 185,000 (709) stays `angel-slays-the-assyrians`. The second invasion (709, as pro-rex) is `sennacherib-second-invasion` and does not set the siege.
- Artaxerxes' decree was not linked to `artaxerxes-longimanus` or `artaxerxes-mnemon`.
- Ahasuerus is linked to `darius-i`. Jones prints "Darius I". `xerxes` was not used.
- The Shalmaneser who besieges Samaria was not linked to `shalmaneser-i`.
- Zimri king of Israel is not `zimri-lim`. Joram of Israel is not `jehoram-of-judah`. Jeroboam II is not `jeroboam-i`.
- The printed row "2187 1817 Death of Eber" is in Appendix F and was missing from the working assessment. Eber already has a record. The death was not added.
- No Israel or Rome location was created. Leah, Bilhah, and Zilpah were not created.
- Excluded, because they are another authority's date or have no figure: row 29 (Chaldean date for Babylon), row 32 (Ctesias on Nimrod), row 35 (Seder Olam on the Tower), row 345 (John the Apostle dies, printed "? ?").
- `sennacherib` has no Jones birth year, so his own sort fields stay unset. `merodach-baladan` is the same. Standby may place either from a linked record.
- **Same-event holds from the 2026-10-27 pass.** These Jones rows do not set the named record:
  - Row 100, "Israel crosses Jordan: Enters Canaan", is not `conquest-of-canaan`. The crossing is already on `crossing-the-jordan`. The war through 1445 stays as it was.
  - Row 161, "Rehoboam becomes king over Judah", does not set `division-of-the-kingdom`. The division uses "Secession under Jeroboam I of Israel".
  - Row 224, the 709 BC second invasion, does not set the 713 BC siege.
  - Row 281, "Ezra beautifies Temple-Artaxerxes 7th", is `ezra-beautifies-the-temple`. `ezra-returns-to-jerusalem` keeps its sort.
  - Row 286, "Nehemiah comes to Jerusalem", is `nehemiah-comes-to-jerusalem`. The wall uses "Wall of Jerusalem built & dedicated".
  - Row 290, "Persian Empire falls to Alexander", is `persian-empire-falls-to-alexander`. It does not name Gaugamela, so `battle-of-gaugamela` keeps its sort.
  - Row 291, "Alexander dies, Empire divided 4 ways", is `alexander-dies-empire-divided`. `wars-of-the-diadochi` keeps its sort.
  - Row 292, "Antiochus Epiphanes plunders Temple", is `antiochus-plunders-the-temple`. `persecution-under-antiochus-iv` keeps its sort.
- **Recommendation:** accept the flags as entered. The 2026-10-27 rulings above are applied.

### M6. 21st edition (2019) is display only — ruled 2026-10-28
Kevin ruled on 2026-10-28 that the Jones 21st edition (2019) is a display-only comparison. The 23rd edition (2026) still sets the Ussher–Jones sort (tier 3). The 21st edition must never set or change `sorting_year`, `sorting_basis`, or `sort_order_within_year`.

Source `jones-chronology-ot-2019`. Chronology `jones-2019`. The original ministry URL floydnolenjonesministries.com/files/131144963.pdf now serves the 23rd edition (2026). The only link is the Archive.org copy: https://web.archive.org/web/20221023135542/https://www.floydnolenjonesministries.com/files/135786316.pdf

Where the editions differ, the 2019 value is one sub-row under the Ussher–Jones row, labelled 21st ed. (2019). Where they agree, no 2019 row is stored. No new records.

| Item | 2019 | 2026 | 2019 cite | 2026 cite | On the record |
|---|---|---|---|---|---|
| Moses' death | 2552 AM, 1452 BC | 2553 AM, 1452 BC | Appendix F, printed p. 278 | Appendix F, printed p. 278 (PDF p. 313) | not added (no record; AM only) |
| Encampment table heading, Sinai to Kadesh | 1490 BC | 1491 BC | Wilderness encampments table, printed p. 262 | printed p. 262 (PDF p. 296) | not added (no record) |
| `esther-made-queen` | 3490 AM, 514 BC | 3490 AM, 515 BC | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `ahasuerus-sleepless-night` | 3495 AM, 510 BC | 3495 AM, 509 BC | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `haman-hanged` | 3495 AM, 510 BC | 3495 AM, 509 BC | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `martyrdom-of-stephen` | 4033 AM, AD 30 | 4035 AM, AD 32 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `conversion-of-paul` | 4035 AM, AD 32 | 4036 AM, AD 33 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `paul-stoned-at-lystra` | 4049 AM, AD 46 | 4048 AM, AD 45 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `second-missionary-journey` | 4056 AM, AD 53 | 4055 AM, AD 51 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `third-missionary-journey` | 4059 AM, AD 56 | 4059 AM, AD 54 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `paul-arrested-at-the-temple` | 4063 AM, AD 60 | 4063 AM, AD 58 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `paul-before-felix` | 4063 AM, AD 60 | 4063 AM, AD 58 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `festus-procurator` | 4065 AM, AD 62 | 4065 AM, AD 60 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `paul-before-festus-and-agrippa` | 4065 AM, AD 62 | 4065 AM, AD 60 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `paul-arrives-in-rome` | 4066 AM, AD 63 | 4066 AM, AD 61 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |
| `persecution-under-nero` | 4067 AM, AD 64 | 4068 AM, AD 64 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row (AM only; the year is the same) |
| `paul-released` | 4068 AM, AD 65 | 4068 AM, AD 63 | Appendix F, printed p. 280 | Appendix F, printed p. 280 (PDF p. 315) | display sub-row |

- **Recommendation:** keep this. Do not let the 21st edition set a sort.

## N. Raleigh body (2026-11-07)

The Preface (sig. 3b–23a), the contents (sig. 23b–42b), and Book I, Part I, Chapter I (sig. 43b–54a) were read. Four creation-day statements are on `creation-week`. Nothing else was given a year. The quotes and the resume point are in `data/raleigh-body-extract.md` and `docs/raleigh-body-pass-log.md`.

### N1. Preface years, and contents lines, that have no event to receive them

- **Why it matters:** a new event cannot sort on Raleigh. These figures were left in the extract.
  - Preface, sig. 8b: “the Treaty at Gambray in the yeare, 1559”. No era is named in the sentence.
  - Preface, sig. 9a: “had the Duke of Parma in the yeare 1588, ioyned the army”. The sentence is contrary to fact.
  - Contents, sig. 26a: Egypt peopled “within two hundred yeeres after the Creation”.
  - Contents, sig. 27a: Abraham “borne in the yeere 292. after the Floud, and not in the yeere 352.”
  - Contents, sig. 27a: Terah might “beget Abraham in his hundred and thirtieth yeere.”
  - Contents, sig. 27b: “Chams reigne in Aegypt began in the yeere after the Floud 191.”
  - Contents, sig. 30b: Jephthah’s “three hundred yeeres”, with one illegible word.
  - Contents, sig. 33b: the Scythians “ruled in Asia eight and twentie yeeres.”
  - Contents, sig. 33b: “the 70. yeeres” of the captivity, with two illegible words, and “during the 70. yeeres” in Babylon.
- **Options:**
  1. Leave them until the chapter that states them is read, and do not make an event that only Raleigh dates.
  2. Make the event anyway, with `sorting_year` taken from an existing record (`derived`). That would put a new event on the timeline.
  3. Store the words on the person already in the portal (Abraham, Terah, Ham of Egypt, Jephthah) even when the line is only a contents summary.
- **Recommendation:** option 1. The contents line is a summary of a later chapter. The Preface years do not name an era, and one of them is contrary to fact.

### N2. Darius who begged water

- **Why it matters:** Preface, sig. 16a–16b, says God “gaue vnto Darius the part of the greatest Emperour, and the part of the most miserable begger, a begger begging water of an Enemie”. No year and no length. `darius-d31` is the Cory thirty-first-dynasty king, and the note there already says he is not Darius son of Hystaspes. The sentence was not attached. Book I, Part I, Chapter VIII, §. IX, sig. 120b–121a, reports that “the Macedonian, the Sonne of PHILIP, went forth of the Land of Cethim, and slew DARIVS King of the Persians and Medes.” That Darius is Alexander’s opponent. It was not attached to `darius-d31`, and no second Darius was made. `darius-d31` has no Raleigh account from this range.
- **Options:**
  1. Leave it unattached, as now.
  2. Attach the sentence to `darius-d31` as a Raleigh note with no year.
- **Recommendation:** option 1, until you say that this Darius is that king.

### N3. Names with no year

- **Answered 2026-11-07, option 2.** Make a person record for every person Raleigh names, dated or not. An undated person gets a null CFAH date, the note `pending CFAH reference`, tier `none`, and `sorting_year` null, as the undated Shuckford people do. Check for an existing record or name form first. Do not split a group into invented individuals. A named individual only.
- **What was done:** 271 people were added from the Preface, the contents, and Book I, Part I, Chapters I–VIII. 230 are first named before Chapter VIII. 41 are first named in Chapter VIII. Existing person files were not rewritten. The passages that name a person are on that page, from `data/raleigh-accounts.json`.
- **Still open inside this ruling:** N7 to N11. A bare name that could be two people was not split.

### Ruling B. Quote length

- **Answered 2026-11-07.** The 1617 text is public domain. The EarlyPrint and EEBO-TCP transcriptions in `sources/raleigh/` are CC0. There is no quote-length limit for Raleigh. AGENTS.md section 5 says the short-quote rules apply to copyrighted works only.

### Ruling C. Raleigh’s account on the page

- **Answered 2026-11-07.** Every person and event the covered text discusses has a `<details>` section, closed by default, summary “Raleigh’s account”. The passages are his words, in book order, each cited by book, part, chapter, section, and signature. Original spelling is in the page. Modern spelling is the default, with the same toggle as the chronological table. The passages are stored once in `data/raleigh-accounts.json`, and `accounts` maps a record id to passage ids. Kevin approved that file (`schema/raleigh-accounts.schema.json`). `scripts/validate.mjs` requires each passage to occur verbatim in `sources/raleigh/A10357.earlyprint-unadorned.xml` after notes and tags are removed and whitespace is collapsed. Example pages: `/events/creation-week/` and `/people/moses/`. The check covers Chromium and WebKit.

### N4. The illegible word in Chapter I, §. IX

- **Why it matters:** after “a power” the next word is illegible in both XML copies (unadorned 〈◊ 〉; TCP P5, gap of one word). The clear clause before it is on `creation-week`. The word was not guessed.
- **Options:**
  1. Leave the gap, as now.
  2. If a page image is read later and the word is clear, add it.
- **Recommendation:** option 1. No page image is in this repository.

Pass 2 read Book I, Part I, Chapter II, §. I, sig. 54a, through Chapter VII. Twenty-seven statements are on existing records. No person, place, or event was created. The quotes are in `data/raleigh-body-extract.md`. N1 to N4 stay the defaults.

### N5. Deucalion’s yeere of the World 2356

- **Carried out as option 2, because of ruling A (2026-11-07).** Kevin did not answer this item in these words. Ruling A requires a person for every named person, and option 2 of this item is that person. Say if it should be undone.
- **What was done:** `deucalion` exists. Book I, Part I, Chapter VII, §. III, sig. 95b–96a: “Now Deucalion was borne in the yeere of the World 2356.” is stored with `year_am` 2356, `year_bc_ad` null, and `sorting_year` null. The age word is still 〈◊ 〉 and was not stored. “( which added to 2356. make 2438.)” is stored with `year_am` null, because the age that produces 2438 cannot be read. “his Floud was after Noahs Floud ended 782. yeeres.” is stored with `year_am` null. No flood event was made. Functius, Mercator, Codoman, and the historians’ 82 were not entered.

### N6. Ogyges born 67 yeeres after Jacob

- **Carried out as option 2, because of ruling A (2026-11-07).** Kevin did not answer this item in these words. Ruling A requires the person. Say if it should be undone.
- **What was done:** `ogyges` exists. Book I, Part I, Chapter VII, §. II, sig. 94b: “was borne 67. yeeres after him” is on that person, with `year_am` null, `year_bc_ad` null, and `sorting_year` null. “him” is Jacob, named in the same sentence. The birth was not put on `flood-of-ogyges`. Eusebius’s yeere of the World 3440 was not entered. His own 580 and his own 613 stay on the flood.

Pass 3 also read Book I, Part I, Chapter VIII, and stopped at the end of that chapter. The quotes are in `data/raleigh-body-extract.md`. N1, N2, and N4 stay open.

### N7. God, Jehovah, the Holy Ghost, and Christ

- **Why it matters:** The covered text names the Holy Ghost, and it prints IEHOVAH inside a Latin sentence of Vatablus (Book I, Part I, Chapter III, §. IX, sig. 68a–68b). No person was made for God, for Jehovah, or for the Holy Ghost. Christ is named often. `christ` was made, with no birth year. He was not linked to `birth-of-jesus`, `death-and-resurrection-of-christ`, `baptism-of-jesus`, `jesus-begins-public-ministry`, or `jesus-at-the-temple-aged-twelve`.
- **Options:**
  1. Leave the divine names off the person list. Keep `christ` as a display-only person, unlinked to those events.
  2. Make person records for God, Jehovah, and the Holy Ghost as well.
  3. Link `christ` to the Gospel events that already exist.
- **Recommendation:** option 1. The Gospel events already have their own records. A link would say that Raleigh’s sentences are about those events, which this pass did not judge one by one.

### N8. Ianus of Italy, and the years that were not entered

- **Why it matters:** `ianus` was made and kept apart from Noah. Book I, Part I, Chapter VIII, §. V, sig. 116b–117a: he “liued at once with Ruth, who marryed Booz, in the Worlds yeere( as some reckon) 2717. after the floud 1064. and Noah dyed 350. yeeres after the 〈◊ 〉.” The 2717 is printed as some other men’s reckoning and was not stored as `year_am`. The word after “after the” is illegible, so 350 was not stored. Annius’s “liued 92. yeeres” in Italy, which Raleigh says Moses’s silence disproves, was not stored. “704. yeeres” between Ianus of Italy and Noah surnamed Ianus was not stored.
- **Options:**
  1. Keep `ianus` apart from Noah, and leave 2717, 350, 92, and 704 unentered, as now.
  2. Store 2717 as his yeere of the World, with `year_bc_ad` null and `sorting_year` null, and say in the note that the words are “as some reckon”.
  3. Treat this Ianus as Noah and do not keep a separate person.
- **Recommendation:** option 1. He marks 2717 as someone else’s reckoning, and the 350 depends on a word that cannot be read.

### N9. Bare names that were not attached, and merges that may be too coarse

- **Why it matters:** A bare Darius, Philip, Xerxes, Sheba, Havilah, Demetrius, Nilus, or Abimelech was not attached by that word alone. Nilus is often the river, and the portal’s Nilus is an Egyptian king. Sheba and Havilah were attached only when the same passage names Joktan or Raamah, or Joktan or Cush. Abimelech of Gerar is `abimelech-of-gerar` when the passage also says Gerar or Philistim. Abimelech son of Gideon stayed on the existing record when the passage says Gideon. Ham is Noah’s son. A sentence that also names Noah, Shem, or Japheth is on `ham`. `cham`, the Egyptian table king, received no passage from this range. A sentence that did not show which Ham or Cham was meant was left off both.
- **Also one record where the spelling was folded in:** bare Alexander onto `alexander-the-great`; bare Antiochus onto `antiochus-the-great`; Cainan and Cenan onto `kenan`; Hiram onto `hiram-of-tyre` (not `hiram-of-tyre-ii`); bare Ptolemy onto one `ptolemy`, with Philadelphus kept as `ptolemy-philadelphus`; bare Cecrops as a new `cecrops`, while “Cecrops the second” stays `cecrops-the-second`. Julius and Caesar go to `julius-caesar`.
- **Options:**
  1. Leave these attachments as they are, and split one only when you name the second person.
  2. Detach the bare-name merges and leave those passages on no person until you say which one.
- **Recommendation:** option 1. The passage is still on the page of the record it was attached to, so a wrong attachment can be moved without losing his words.

### N10. One record where a repeated name was not split

- **Why it matters:** Splitting these would invent a distinction the sentence does not make. Each is one person, and the account shows every passage. `john` (title Iohn) holds Don Iohn and “Duke Iohn of Burgoigne” with the other Iohns in the covered text. `henry` holds the Preface sentence “Prince Henry, the successiue hope”. The same record also received the paragraph that says “the same King Henry” after “King Henry the eight”; that paragraph is on `henry-viii` as well. “Henry the seauenth” is on `henry-vii` (the spelling is seauenth). `francis` is the Preface son in “Francis Charles, Henry, and Hercules”, besides `francis-i` and `francis-bacon`. `frederick` is “his brother Don Frederick” in the Preface, sig. 10b–11a. `alphonso` is “Don Alphonso Prince of Portugall”, Preface, sig. 11b. `niger` is one small-caps name in Chapter III, §. IX, sig. 68a–68b, kept apart from `marius-niger`; the river Niger was not made a person. `hicromes` (“in Saint Hicromes time”) is not `jerome`. `eliam` is not `elijah`. `gregorie` is not `gregory-nazianzen`. `adonis` is both a river of Phoenicia and the lamented figure. `simoni` is the printed dative “SIMONI DEO SANCTO”. The city called Enoch is “after the name of his first 〈◊ 〉” (Chapter VIII, §. XI, subsection IV, sig. 125b–126a). The son’s name is illegible, so no person was made from that gap.
- **Options:**
  1. Leave each as one record until you name the split.
  2. Name the second person, and this intake will move the passages you mark.
- **Recommendation:** option 1.

### N11. Mesech the son of Aram

- **Why it matters:** `meshech` already existed, as the son of Japheth. Book I, Part I, Chapter VIII, §. VII, sig. 118b–119a: “betweene Mesech the sonne of Aram, and Meshech( or Mosoch) the sonne of Iapheth, there is little difference in name”. Those sentences are on `meshech`. A second person was not made. The same spelling is also the place in Psalm 120. The existing file was not rewritten.
- **Options:**
  1. Leave the son of Aram on `meshech`, as now.
  2. Make a separate person for Mesech the son of Aram, and move the sentences that say so.
- **Recommendation:** option 1, until you want the son of Aram kept apart. Raleigh himself says the names are close, and the passage does not give him a yeere of the World.

Pass 4 read Book I, Part I, Chapter IX through Chapter XII, and stopped at “Finis Libri primi.” The quotes are in `data/raleigh-body-extract.md`. N1, N2, N4, and N7 to N11 stay open.

### N12. Africanus, and the bare Alexander beside Polyhistor

- **Why it matters:** Book I, Part I, Chapter X, §. IV, sig. 145a, names “Iulius Africanus surnamed Saturne”. Chapter X, §. III, sig. 143a–144b, says Nimrod “tooke vpon him that name of Assur … as Scipio did of Africanus”. Both sit on `julius-africanus`, because the bare spelling Africanus is sent there. Chapter XI, §. II, sig. 150a, says “ALEXANDER( saith he, meaning ALEXANDER POLYHISTOR)”. The phrase is on `alexander-polyhistor`. The bare ALEXANDER is on `alexander-the-great`, which is the rule already in N9.
- **Options:**
  1. Leave both attachments, as now.
  2. Make a separate person for Scipio’s agnomen Africanus, and move that one sentence.
- **Recommendation:** option 1, until you name the split. The words are on the page of the record that holds them.

### N13. Cyril’s Arbelus

- **Why it matters:** Chapter X, §. VI, sig. 145b: “Cyrillus against Iulian cals the Father of Ninus Arbelus”. Chapter X, §. VII, sig. 146a–146b, is the sepulchre of Belus, and Cyril “writes of him( calling him ARBELVS.)” Both sentences are on `belus`. No second person was made.
- **Options:**
  1. Leave Arbelus on `belus`, as now.
  2. Make a separate person for the father of Ninus whom Cyril calls Arbelus, and move the sentences you mark.
- **Recommendation:** option 1. In the sepulchre paragraph he applies Cyril’s name to Belus.

### N14. The four Zoroasters, and Hostanes beside Hostianes

- **Why it matters:** Chapter XI, §. I, sig. 149a, distinguishes four men and then a fifth whom Suidas remembers. All of those passages stay on the one `zoroaster`. “betweene whom and Cyrus there past threescore and eighteene yeeres” was not stored, because it is a gap between the fourth man and Cyrus, not a yeere of the World for the one record. Chapter XI, §. II, sig. 149b, “SOSTHENES( for so M. Foelix calleth him, not HOSTANES)”, is `hostanes`. “the Nephew of Hostianes” in §. I is `hostianes`. They were not merged.
- **Options:**
  1. Leave one `zoroaster`, leave the 98 years unentered, and keep Hostanes and Hostianes apart, as now.
  2. Split the Zoroasters you name, and say whether the 98 years belongs on one of them.
- **Recommendation:** option 1. He argues about which Zoroaster is which, and the page shows every passage.

### N15. Names that were not made into people

- **Why it matters:** “His Maiestie”, in the Preface and again where the Daemonologie is cited, was not made a person and was not attached to `james` or `james-v`. “thou shalt call mee ISHI” (Chapter X, §. VI, sig. 145b–146a) is the Lord speaking, and it was not made a person. See N7. Chapter X, §. VII, sig. 146b, “bidding battaile to Caucasus of the Stocke of Iapheth”, names a man. The other ten hits of that word in the covered text are the mountains. No person was made, so the mountain passages would not be swallowed.
- **Options:**
  1. Leave His Maiestie, ISHI, and the man Caucasus unmade, as now.
  2. Name the record that should receive His Maiestie, and make a person only for the man in the battle sentence.
- **Recommendation:** option 1, until you want the man kept apart from the mountains.

### N16. Buildings and a length that have no event

- **Why it matters:** Chapter XII, §. V, sig. 157a, describes “the Temple of Bel” and “the Pyramides by Memphis”. Neither was attached to `great-pyramid-of-giza`, and no new event was made. Chapter X, §. VII, sig. 147a: “The Romanes … refusing to set them in their Temples for 170. yeeres”. That is a length. No event was made. Chapter XII, §. I, sig. 155b, “Ninus finished Niniue”, is not a second event. The passages in which he says Nimrod built or began Nineveh are on the existing `nimrod-builds-nineveh`. Its `sorting_year` was not changed.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them.
- **Recommendation:** option 1. A new event cannot take a sort year from Raleigh.

### N17. Words printed entirely in capitals, and Roman numerals

- **Why it matters:** Kevin's reading rule of 2026-11-08 changes a word that begins with two capitals and then lowercase letters (`THat` to `That`) in the modern view only. It does not say what to do with a word printed entirely in capitals (`GOD`, `ABRAHAM`, `MOSES`) or with a Roman numeral (`II`, `IIII`, `XIV`). The modern view leaves both as printed. The spelling of an all-capital English word still updates, and the capitals stay: `VPON` becomes `UPON`, and `HATH` becomes `HAS`. A Roman numeral is not respelled.
- **Options:**
  1. Leave all-capital words and Roman numerals as printed, as now.
  2. Reduce all-capital English words to a capital and lowercase (`GOD` to `God`) and say what should happen to Roman numerals and to headings such as `CHAP`.
- **Recommendation:** option 1. The two-capital rule is a print habit. A word set entirely in capitals, and a numeral, may be a heading or a name, and reducing them would be a different decision.

Pass 5 read Book II, Part I, Chapter I, and stopped at the end of that chapter. The quotes are in `data/raleigh-body-extract.md`. N1, N2, N4, N7 to N17 stay open.

### N18. The king printed BrRSHA, and the writer printed Percrius

- **Why it matters:** Book II, Part I, Chapter I, §. X, sig. 165a–165b (p01602): “made warre with BERA, king of Sodome, BrRSHA king of Gomorha, SHINAB king of Admath, and SHEMEBAR king of Zeboim, and the king of BELA which is Zoar.” Bera, Shinab, and Shemebar are people, titled as printed. BrRSHA is the king of Gomorrah in that sentence. The letters are not a clean name, so no person was made. §. X, sig. 165b (p01603): “And Percrius himselfe remembreth other opinions”. The same section also prints “Pererius fauoureth”, and those sentences stay on the existing `pererius`. Percrius was not attached there and was not made a second person.
- **Options:**
  1. Leave BrRSHA and Percrius unmade, as now.
  2. Name the spelling you want for the king of Gomorrah, and say whether Percrius is `pererius`.
- **Recommendation:** option 1. Correcting either spelling would be a guess.

### N19. Names that were not made into people in this chapter

- **Why it matters:** “Doct. Gibbons, and Moore” (Chapter I, §. VII, sig. 163b–164a) names a chronologer. “a Negro, or Blacke-Moore” is already in Book I (p01268). One token cannot be both, so neither was made a person. Iudith is three uses: the wife of Charles in the Preface (p00034), “the Historie of Iudith” in the contents (p00481), and the book named again in §. X (p01603). No person was made. “Xerxes, id est, Victor” (§. XII, sig. 166b) is a gloss of the name Xerxes, not a person. “the king of BELA which is Zoar” is unnamed, so he was not invented. “ELLAS, whereof he is said to haue beene King” (§. X, sig. 165a) is the country Ellasar, not a person. “The Hebrew writes it Goijm” (§. XI) is Tidal’s title “king of the Nations”, not a further person.
- **Options:**
  1. Leave Moore, Iudith, Victor, the king of Bela, Ellas, and Goijm unmade, as now.
  2. Name the record that should receive one of them.
- **Recommendation:** option 1. Each spelling is doing more than one job, or it names nobody.

### N20. One record where he offers two names

- **Why it matters:** “Sarah or Iscah” and “that Iscah was Sarah, Rab. Solomon affirmeth” are on `sarai`. `rab-solomon` is that writer, not `solomon`. “Ninias or Zameis” stays on `ninias`. “Arius … whom Suidas calleth Thuras” stays on `arius`, the Assyrian table king. “Baleus or Balaneus, otherwise Xerxes” and the later “Xerxes or Balanius” are on `baleus`. He says the king was called Xerxes, meaning Victor. They were not moved to `xerxes`. “Caluin, Innius, Beza” puts Innius on `junius`, whose title is already Iunius. Amraphel is his own record. §. VIII says “Amraphel may seeme to haue beene this Ninias”, and “the reasons to the contrary … are not easily answered.” §. IX says he “may probably be thought to haue beene NINIAS”. §. XIII says “we neede not say that AMRAPHEL was NINIAS”. No year of Ninias was copied onto `amraphel`.
- **Options:**
  1. Leave these attachments, and leave Amraphel apart from Ninias, as now.
  2. Name a split: Iscah, Zameis, Thuras, Balaneus, Innius, or Amraphel with Ninias.
- **Recommendation:** option 1. He is arguing the identifications, and the page shows both names on the record that holds the sentence. Amraphel’s own last word in the chapter is that the identification need not be made.

### N21. The same spelling for two referents

- **Why it matters:** Haran the son of Terah is `haran-son-of-terah` (ten passages that name the son, including “Haran was the parent of Lot, Sarah, and Milcah”). The location `haran` stays the city. Passages that name only the city were left off the son. Midian the son is `midian-son-of-abraham`, the one name in “Zimron, Iockshan, Medan, Midian, Ishbak, and Shuah”. The location `midian` stays the land, and the land was not attached. Oleaster the writer is the name in “Caietan, Oleaster, Musculus”. The tree Jerome calls Oleaster, in Book I, was not attached. Arioch of Ellasar is `arioch`. §. X also says “the same also of Arioch who commanded vnder Nabuchodonosor”. That later man was not made a second record.
- **Options:**
  1. Leave one record for each spelling, with the attachments above, as now.
  2. Name a second record for the city, the land, the tree, or the later Arioch, and say which passages move.
- **Recommendation:** option 1. A second record would invent a person the chapter does not separate by a yeere of the World.

### N22. No printed year for Naamah

- **Why it matters:** Naamah is now a person (Genesis 4:22; Raleigh’s Noëma, Noema, Naamath, and Naamah). No CFAH row and no Generations row prints a year for her. `data/generations-dates-extract.md` says Timeline Review 2 charts Naamah (and Shem through Terah) and that those records already have CFAH dates. There is no such row in the extract, and there was no Naamah record until now. Noah’s 2nd-edition death prints “1998 BC” and “Died at 950, four years before Naamah.” That year stays on Noah. Her Generations entry has no date and no `year_bc_ad`. 1994 BC was not calculated.
- **Options:**
  1. Leave her undated until a printed CFAH or Generations year is read, as now.
  2. Point to the printed row that should be copied, with the page, and say which slot it fills.
- **Recommendation:** option 1. A year computed from Noah’s 1998 BC would be a new date.
- **Kevin's ruling, 2026-11-08, 11:29 AM CT:** "Naamah should be dated, but properly tiered so that as higher tiers arrive, they set the rule. This should be true for any calculable date for a person." Naamah's death is calculated as 1994 BC. Noah's 2nd-edition death prints 1998 BC, "four years before Naamah," so 1998 BC + 4 years = 1994 BC. There is no year 0. The year is stored in `calculated`, not in `year_bc_ad`. The tier is `calculated`, below provisional. A printed or provisional year for the same person replaces it. The same rule fills every other calculable person. The list is `docs/calculated-dates.md`. Reign lengths were not turned into end years (N29). A lifespan was not added to a birth year (N30).

### N23. Johnson’s Naamah, and his Flood figure

- **Why it matters:** Robert Bowie Johnson Jr., *Genesis Characters and Events in Ancient Greek Art* (2016), is a source (`johnson-genesis-characters-greek-art`, private copy; the public URL is the Amazon listing). On Naamah’s record, as his view only: she was Ham’s wife and was carried through the Flood; she is the Sumerian Nammu and the original of Ishtar, Inanna, Astarte, Asherah, Isis, Demeter, Artemis, and Athena (Athana, Athanatos); through Ham she is the mother of Cush (he calls him Hermes) and the grandmother of Nimrod (he calls him Herakles); Tubal-cain, Zillah, Lamech, Jubal, and Jabal were left behind and drowned. He places the Flood at about 2420 BC. That figure is not a `year_bc_ad`. No goddess was made a new person. Baring and Cashford are not a source; Johnson cites them.
- **Options:**
  1. Keep this as attributed identification in the description, as now.
  2. Name a date slot or a spouse link you want stored, and the printed page it comes from.
- **Recommendation:** option 1. The book is copyrighted, and the figure was not read as a chronology entry in this repo.
- **Note, 2026-11-08:** the spouse link Naamah–Ham is stored under N24, marked uncertain (`?`). Johnson's Flood figure of about 2420 BC was not stored.

### N24. No mother or spouse field

- **Why it matters:** Zillah and Adah are wives of Lamech, not his daughters. Naamah’s mother is Zillah. Johnson calls Naamah the wife of Ham. The family chart has `father` and `children` only. Zillah and Adah have `father` null. Lamech, Zillah, and Ham are Related. Tubal-cain’s existing `father` is still null, so the chart does not draw him as Lamech’s son. Naamah, Jubal, and Jabal name `lamech-cainite` as father, which draws them on his chart without editing his file.
- **Options:**
  1. Leave mothers and spouses in the description and Related, as now.
  2. Approve a schema field for mother or spouse, and say whether `tubal-cain.father` should become `lamech-cainite`.
- **Recommendation:** option 1 until you want a schema change. Setting Tubal-cain’s father would change an existing line.
- **Kevin's ruling, 2026-11-08, 11:29 AM CT:** "Yes to mother and spouse fields. Use '?' for uncertain references." `mother` and `spouse` are on the person schema. A certain link is the person id. An uncertain link is `{id, uncertain: true, source}` and the page shows `?` after the name. The id does not contain `?`. Filled only where Scripture or a source already in the repo names the relation: Naamah's mother is Zillah, and her spouse is Ham? (Johnson); Zillah and Adah are spouses of Lamech the Cainite; Jubal and Jabal's mother is Adah; Tubal-cain's mother is Zillah and his father is now `lamech-cainite`; plus the other plain links listed in the PR (Sarah, Hagar, and Keturah). Rebekah has no record (N31). Those people were removed from Related when they are now mother, spouse, or father. The only `?` is Naamah and Ham, each way.

### N25. Raleigh’s Tubal, Jabal, and Japheth’s Tubal

- **Why it matters:** Book I, Part I, Chapter V, §. III and Chapter VI, §. IV print Tubal with Iubal and Tubalcain, a son of Ada. Genesis 4:20’s son of Adah is Jabal (`jabal`), and those passages were not attached to him. Japheth’s son is the existing `tubal`. The Other people list matches a whole token, so the word Tubal on those pages links to Japheth’s son. No second Tubal record was made.
- **Options:**
  1. Leave the Cainite Tubal unmade, and leave the token pointing at `tubal`, as now.
  2. Add a Cainite Tubal and say which passages move off Japheth’s son.
- **Recommendation:** option 2 when you want the two men apart. A silent merge with Jabal or with Japheth’s son would be a guess.
- **Kevin's ruling, 2026-11-08, 11:31 AM CT:** Context-aware linking. No second Tubal record. In a passage or note about Cain’s line, the token Tubal resolves to Tubal-cain. Otherwise it resolves to Japheth’s son. Cain’s line means the unit is linked to, or uniquely mentions, Lamech the Cainite, Zillah, Adah, Naamah, Jubal, Jabal, or Cain. A unit linked to Tubal-cain, or that uniquely names him Tubalcain or Tubal-cain, is the same line. A bare Lamech does not count, because two records share that name (N34). `data/name-link-overrides.json` can pin any one passage or note either way. A pin wins over the rule. The list is empty: the rule covered the stored units, so nothing was pinned. Book I, Part I, Chapter V, §. III (p01028, p01029) and Chapter VI, §. IV (p01070), and the descriptions of Adah, Zillah, Jabal, and Jubal, resolve to `tubal-cain`. The Chapter VIII passages, including “IAPHETS sonnes TVBAL in Spaine”, resolve to `tubal`. Nine Tubal tokens resolve to Tubal-cain and forty to Japheth’s son. The passages stay on the records they were already attached to. The list is `docs/name-link-review.md`.

### N26. The 1617 index line for Noema

- **Why it matters:** The 1617 XML index prints “Noema, or Naamath, the sister of Tubalcain, expounded by Saint Augustine.” That line is not one of the stored passages in `data/raleigh-accounts.json`. It was not extracted. Pass 6 read Book II, Part I, Chapter II, and did not take the index. Naamah’s account is the two body passages already stored, p01028 and p01070.
- **Options:**
  1. Leave the index line out of the account until a later extract, as now.
  2. Ask for that index line to be stored as its own passage.
- **Recommendation:** option 1. An index line is not the body text already verified.

### N27. Capital I in displayed names

- **Why it matters:** Stored titles and Latin forms that begin with consonantal I now display with J, except where that would change the name. The original 1617 view is unchanged. All-capital prose stays capital: IOSEPHVS displays as JOSEPHUS. The name table title-cases that cell to Josephus. A date-as-stated cell uses the same I/J rule, so “1. Ioseph. 110” displays as “1. Joseph. 110”, and the figures and the word “yeere” stay. The footnote still quotes the printed form, including IOSEPHVS, and that quotation is left out of the search index. A possessive of a stored name follows the letter rule: IACOBS displays as JACOBS, and Iaphets as Japhets. Ianias stays Ianias. Iustine displays as Justin (the record id is `justin`). Iockshan displays as Jokshan. Iaphet displays as Japheth. Iwenal stays Iwenal, because the letter after I is w, not a vowel. Ionia, Iona, the Iones, Iapetus, and Ieyasu stay, because they are not stored I-for-J names. King-list names stay as printed, including Iannas. The CFAH note “Death of R. Iubass” stays, because Iubass is not a stored name.
- **Options:**
  1. Keep these exceptions, as now.
  2. Name a title that should stay in I, or say that Iwenal should display as Juvenal.
- **Recommendation:** option 1. Iwenal to Juvenal would change more than the initial letter.

### N28. Other people links an existing record when the history names it

- **Why it matters:** The Other people list is built at page build from the histories on that page. It links a person when a whole name matches a title, an alternate name, or a Latin name form. Isis already has a record, so Johnson’s name Isis on Naamah’s page links to that record. Heracles is a record titled separately from Johnson’s spelling Herakles, so that spelling does not link. No new goddess records were added.
- **Options:**
  1. Leave the list as a match against existing records, as now.
  2. Name a match that should be suppressed, or a goddess that should become her own record.
- **Recommendation:** option 1. A new goddess record would invent a person the sources have not been given a year for.
- **Note, 2026-11-08:** the whole-token match is unchanged. Herakles still does not link to Heracles. The Names table and the Other people list now show the top 5, with "See more (N)" for the rest. Other people rank by mention count in that page's histories, then by `sorting_year`, then by name. Names put the page title first, then the forms with the most witnesses, then original before rendering before alternate, then the order in `name-forms.json`.
- **Kevin's ruling, 2026-11-08, 11:31 AM CT:** Herakles, and Hercules, are name forms on the existing Heracles record. A token that matches more than one person stays unlinked unless a context rule or an override selects one record. The linker does not guess. Herakles matches only `heracles`, so Johnson’s spelling on Naamah’s page links there. The letters were already printed in her description. The footnote quotes that sentence and links to the Amazon listing. The book is not quoted. Hercules was not already a form on `heracles`. Cory, p. 111, prints “Heracles (i.e. Hercules)”. That form is now on `heracles`. The same folded token also matches the separate record `hercules`, so Hercules is left unlinked (28 occurrences, including the Preface’s French prince, Hercules Aegyptius, and the Altars of Hercules). Those passages are in the review, with both candidates. A pin in `data/name-link-overrides.json` can send one of them to `heracles` (N33). The same rule leaves every other shared token unlinked. Lamech is the largest biblical case (N34). Names in the 1617 passages and in summaries and descriptions that match no person are listed in `docs/name-link-review.md`. Citation boilerplate is not. Sentence-initial capitals are included, so the list is wider than personal names.

### N29. Reign length was not turned into an end year

- **Why it matters:** Some records print a reign start and a length. Adding the length to the start would produce an end year. That arithmetic is off by a year in inclusive counts, and a length from one chronology must not be added to a start from another.
- **Options:**
  1. Leave reign ends uncalculated, as now.
  2. Name a printed start and a printed length that are the same chronology, and say whether the count is inclusive.
- **Recommendation:** option 1 until a single source prints both figures and the count is explicit.

### N30. A lifespan in years was not added to a birth year

- **Why it matters:** `scripture_facts` stores a lifespan for some patriarchs. Adding that number to a birth year from another chronology would mix the Masoretic age with a BC year the text does not print, and the count of the year of death is easy to get wrong.
- **Options:**
  1. Leave those deaths uncalculated, as now.
  2. Name a person whose source prints both the birth year and the age at death in one place.
- **Recommendation:** option 1. Calculate a death only when one source prints the anchor year and the offset together, as Generations does for Naamah.

### N31. No record for Rebekah, Leah, Bilhah, Zilpah, or Zimran

- **Why it matters:** Scripture names them, and some existing people are their children or husbands. There is no person record to point a `mother` or `spouse` field at. Sarah is the record `sarai`. Zimran is named with Keturah's sons and has no record. Those links were not stored. No new person was created.
- **Options:**
  1. Leave the links out until those people exist, as now.
  2. Approve a new person for one of these names, with the verse that creates the record.
- **Recommendation:** option 1. A new person needs a record of its own, not a spouse id invented in this pass.

### N32. Raleigh intake lines still say there is no sort year

- **Why it matters:** Many people taken from the 1617 text still say "there is no sort year" in the description. Some of them now have a calculated sort. The sentence is stale. It was not rewritten in bulk. Ogyges's sentence was rewritten because this pass calculated his birth. The others were left.
- **Options:**
  1. Leave the intake sentences, and let the sort badge say `calc.`, as now.
  2. Approve a rewrite of every sentence that says there is no sort year when `sorting_basis.tier` is `calculated`.
- **Recommendation:** option 2 when you want the descriptions to match the badge. A bulk rewrite of Raleigh's intake text was not part of this ruling.

### N33. Hercules matches two records, so it stays unlinked

- **Why it matters:** Hercules is now a name form on `heracles`, from Cory’s “Heracles (i.e. Hercules)”. The record `hercules` already has that folded spelling (title Hercules, and Raleigh’s HERCVLES). The token matches both, so the linker leaves all 28 occurrences unlinked. They are not all one man. The Preface names a French prince, “Francis Charles, Henry, and Hercules”. Other lines are Hercules Aegyptius, the Altars of Hercules, and Hercules parua. Johnson’s Herakles does link to `heracles`, because that spelling matches only one record.
- **Options:**
  1. Leave Hercules unlinked, and pin a passage in `data/name-link-overrides.json` only when you name the unit and the record.
  2. Name the passages that should pin to `heracles`, and the ones that should pin to `hercules`.
- **Recommendation:** option 1. Pinning every Hercules to the demigod would attach the French prince and the altars to `heracles`.

### N34. Lamech matches two records, so it stays unlinked

- **Why it matters:** `lamech` and `lamech-cainite` are both titled Lamech. Forty-four tokens match both, so none of them link. That includes the descriptions of Adah, Zillah, Jabal, and Jubal, which mean Lamech the Cainite, and the Sethite passages, which mean the other. The Tubal rule does not treat a bare Lamech as Cain’s line. No Lamech context rule was added.
- **Options:**
  1. Leave Lamech unlinked until a pin or a context rule is stated, as now.
  2. Give Lamech the same kind of rule as Tubal, and say which names or links select `lamech-cainite`.
- **Recommendation:** option 1. A silent choice between the two Lamechs would be a guess. The occurrences are in `docs/name-link-review.md`.

Pass 6 read Book II, Part I, Chapter II, and stopped at the end of that chapter. The quotes are in `data/raleigh-body-extract.md`. N1, N2, N4, N7 to N17, and N18 to N34 stay open.

### N35. Cham’s An. Mundi 1847 beside the table’s 1848

- **Why it matters:** The chronological table (sig. 782a) prints Cham at the yeere of the World 1848. Book II, Part I, Chapter II, §. I, sig. 168a, prints An. Mundi 1847 for Cham (An. dil. 191). Both are stored. `year_bc_ad` is null on both. The calculated sort on `cham` stays −2185 from 1848.
- **Options:**
  1. Keep both figures, as now.
  2. Drop 1847, or drop 1848, and say which year the sort should follow.
- **Recommendation:** option 1. He prints both. The body table is one year earlier than the chronological table.

### N36. Two Busirises, and Belus father of Danaus

- **Why it matters:** `busiris` is Busiris or Orus the second, the oppressor of Israel (An. Mundi 2438). The same chapter’s pedigree, §. VIII, sig. 172b, names “Agenor, Belus, and Busiris” as the children of Lybia. That Busiris was not split off. `belus` is already the Assyrian table king. The sentence “Belus the father of Danaus & Aegyptus” stays on `belus`.
- **Options:**
  1. Leave one Busiris and one Belus, as now.
  2. Name a second Busiris for Lybia’s son, and a second Belus for the father of Danaus, and say which passages move.
- **Recommendation:** option 1. He is arguing a pedigree, and a second record would invent a split he does not date.

### N37. Amenophis, Themosis, and the Cory kings of the same names

- **Why it matters:** `amenophis` is new. The chapter places Amenophis next before Busiris, and after Ramesses as the king Mercator thinks drowned in the red Sea. `amenoph-d18` and `amenophis-d18` (and the Josephus Amenophis records) were left alone. `themosis` is new (Eusebius’s Amasis). `amasis-ii` was left alone.
- **Options:**
  1. Keep the new records apart from the Cory dynasty kings, as now.
  2. Name the Cory record that should receive Amenophis or Themosis.
- **Recommendation:** option 1. Folding them into a dynasty-18 or dynasty-26 king would guess which Manetho row he means.

### N38. Names that were not made into people in this chapter

- **Why it matters:** “the Caliphe, or Mulene 〈◊ 〉” is damaged, so Mulene was not made a person. The Soldans and the Visier are offices. The Sicyonians are a group. “Hier ome” in “S. Hier ome in quaestionibus Hebraicis” is Jerome, split in the italic; it is on `jerome`. SESOSTRES is the plural of Sesostris, on `sesostris`. CHAMS and NOES are the possessives of Cham and Noah.
- **Options:**
  1. Leave Mulene, the Caliphe, the Soldans, the Visier, and the Sicyonians unmade, as now.
  2. Name the record that should receive one of them.
- **Recommendation:** option 1. An office or a damaged name is not a named individual.

### N39. Dynasty lengths, and intervals that have no event

- **Why it matters:** The twelve first dynasties at seven years each (84), the thirteenth at 14, the fourteenth at 26, the fifteenth at 37, and the fifteen together at 161, are lengths of dynasties, not of a named king. Cham’s 161 is already the chronological-table reign. “From the death of Orus to the departure of Israel … 122. yeeres”, “75. yeeres” from the first of Busiris to that departure, and the sum 352 + 75 + 430 = 857, are intervals. The 43rd year of Ninus is a synchronism with Abraham’s birth, already stored as World 2009. Krentzhemius’s 297 for Osiris is a figure Raleigh rejects. Mercator’s 112 or 113, Bunting’s 87, and Angelocrator’s three years for Typhon were not entered. No new event was made for the drowning in the red Sea; those passages are on `exodus` and `chencres`.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them.
- **Recommendation:** option 1. A new event cannot take a sort year from Raleigh.

### N40. Hercules Aegyptus and Hercules Lybius

- **Why it matters:** “Lehabim the sonne of Mizraim called Hercules Lybius” is on `lehabim` and on `hercules`. The heading HERCVLES AEGYPTVS is on `hercules`. N33 already leaves the token Hercules unlinked, because `hercules` and `heracles` share it. No third Hercules record was made.
- **Options:**
  1. Leave Hercules Aegyptus and Hercules Lybius on `hercules`, with the Lehabim sentence also on `lehabim`, as now.
  2. Name a second record for the Egyptian Hercules, and say which passages move.
- **Recommendation:** option 1. He identifies the Egyptian Hercules with Lehabim. The page of each record shows the sentence.

Pass 7 read Book II, Part I, Chapter III, and stopped at the end of that chapter. The quotes are in `data/raleigh-body-extract.md`. N1, N2, N4, N7 to N17, N18 to N34, and N35 to N40 stay open.

### N41. Joseph’s body 2370 beside the table’s 2369

- **Why it matters:** The chronological table prints Joseph’s death at the yeere of the World 2369. Book II, Part I, Chapter III, §. I, sig. 174a, prints “who left the World when it had lasted 2370. yeeres.” Both sentences are stored. `year_bc_ad` is null on both. The body sentence has `year_am` null. The calculated sort on `joseph` stays −1745 from 2369. This is the same method as Cham’s 1847 beside 1848 (N35).
- **Options:**
  1. Keep 2370 with `year_am` null, and keep 2369 as the only `year_am` in that slot, as now.
  2. Store 2370 as a second `year_am`, and say which year the sort should follow.
- **Recommendation:** option 1. He prints both. The body is one year later than the chronological table.

### N42. Ascatades’s 41 beside the table’s 40, and Chencres’s 16 beside “reigned 10”

- **Why it matters:** Book II, Part I, Chapter III, §. I, sig. 173b–174a, prints “and held the Empire 41” for Ascatades. The chronological table already stores 40 yeeres, and that length was not entered again. His sort stays −1527. The same chapter, §. VIII, sig. 180a–182b, prints that Chencres “perished in the 16. yeere of his reigne.” Chapter II already stores “reigned 10.” The table cell at World 2498 is damaged (“Ch●cres, 16”) and was not imported. His sort stays −1536 from An. Mundi 2497. Both new sentences have `year_am` null.
- **Options:**
  1. Keep both lengths, with the new sentences at `year_am` null, as now.
  2. Drop one figure, and say which.
- **Recommendation:** option 1. He prints both. The table length was not entered again.

### N43. Sephora the midwife, and Thua

- **Why it matters:** Book II, Part I, Chapter III, §. III, sig. 175a, names the midwives “Sephora and Thua.” `sephora-midwife` holds that Sephora. `thua` is new. The other Sephora in the covered text stays on `zipporah`. This chapter does not attach a Sephora sentence to `zipporah`.
- **Options:**
  1. Keep the midwife apart from Zipporah, and keep Thua, as now.
  2. Move the midwife sentence onto `zipporah`, and say what happens to Thua.
- **Recommendation:** option 1. The sentence names two midwives. Zipporah is Moses’s wife.

### N44. Names kept apart from a record that shares the letters

- **Why it matters:** These chapter-III names were given their own records, or were left unattached, because another record already uses part of the same spelling.
  - Ptolomie Philopater is `ptolemy-philopator`. Ptolomie a Priest of Mendes is `ptolemy-of-mendes`. The geographer stays `ptolemy`.
  - Demetrius Phalereus is `demetrius-phalereus`. Bare Demetrius stays blocked.
  - Salmanassar is `salmanassar`. `shalmaneser-i` was left alone.
  - Artapanus is `artapanus`. `artabanus` was left alone.
  - Lysimachus, named with Cornelius Tacitus, is `lysimachus-writer`. The table Macedonian `lysimachus` (sort −287) was left alone.
  - Mahomet the prophet is `mahomet`. `mahomet-aben-alhamar` was left alone.
  - Pope Gregorie the 13 is `gregorie-xiii`. Saint Gregory stays `gregorie` (N10).
  - King Iuba is `iuba`. `jubal` was left alone.
  - Eusebius’s Sanchoniato is `sanchoniathon`. `ilus-sanchoniathon` was left alone.
  - Antonius who “giues it the name of Thanis” is `antonius`. Antonius the Eremite was not attached.
  - Apollonius in the lives of the Fathers is `apollonius`. The earlier Apollonius of Tyana, the Argonaut verses, and the Epistles were not attached.
  - Virgin Mary is `virgin-mary`. Queen Mary stays `mary`. Ioseph her husband is `joseph-husband-of-mary`. “whose daughter Ioseph married” stays on the patriarch `joseph`.
  - Ioachim, the name Clement gives Moses, was not made a person and was not put on `iehoiakim`.
  - The contents name Perseus, king of Macedon, was not created. `perseus` in this chapter is Erythraeus’s father.
  - Steaen Gama keeps the printed Steaen on `steaen-gama`.
- **Options:**
  1. Leave these records apart, as now.
  2. Name a fold, and the passages that should move.
- **Recommendation:** option 1. A silent merge would attach a different man.

### N45. Spellings folded onto a record that may be a second man

- **Why it matters:** These spellings were put on a record that already existed.
  - Amesis, and Appion’s Amosis (“the same perchance” as Thmosis), are on `amosis-mendesius`. `thmosis`, `sethosis`, and `amenophis` stay on their own records. `amasis` stays on `themosis`.
  - Chenephis and Thermothes are on `thermutis`.
  - Eupolemus is on `eupolemon`.
  - Erythras and Erythraeus are on `erythrus`. The Greek word Erythros (“signifieth Red”) was not folded.
  - Abulensis is on `tostatus`.
  - Bocchoris in this chapter is on `bocchorus`, whose calculated sort is −835 from the table’s World 3198.
  - “Inachus ruled the Argiues” is on `inachus` (no sort year). `inachus-of-argiues` and `inachus-of-sicyon` were left alone. Three records are titled Inachus, so the bare token is not forced.
  - “Apis the third” is on `apis-of-argiues` (sort −1754). The other Apis record was left alone.
  - Zeno Eleates is on `zeno`.
  - Herod is on `herod-the-great`.
  - William Tyrius, Gul Tyrius, “saith Tyrius,” and “Tyrius in the Holy Warre” are on `william-of-tyre`. Bare Tyrius was not forced.
  - Musaeus is on `musaeus`, including the earlier poet passages.
  - Pagnin is on `pagninus`, Commestor on `comestor`, and Porphyrie on `porphyrius`.
- **Options:**
  1. Leave these folds, as now.
  2. Name a spelling that should be a second person, and the passages that should move.
- **Recommendation:** option 1. Each fold is a spelling he uses for a man who already has a record. Bocchoris and Zeno Eleates are the two to split if you want them apart: the table Bocchorus is World 3198, and Zeno Eleates may be the Eleatic.

### N46. Figures in this chapter that have no event

- **Why it matters:** A new event cannot take a sort year from Raleigh.
  - Zoan “was built seuen yeeres after Hebron” (Chapter III, §. II, sig. 174a). No event.
  - The Nicene Council “Anno Dom. 324,” and the Council of Trent ordinance (Chapter III, §. VI, sig. 177b–178b). No events. 324 was not stored on a person.
  - “333. yeeres after the foundation by Onias” is on `onias-high-priest`. No temple event. His sort stays −213.
  - “in the yeere 1544” of Steaen Gama names no era. The person exists. 1544 was not stored as `year_am`. The Preface’s “yeare 1559” was left the same way (N1).
  - Sigonius’s months of 22 and 23 days are a reckoning he calls deceived. They were not stored.
  - World 2513 and 2514 are already on `exodus`. They were not entered again.
  - Tudalensis’s sentence names a city Mizraim. The token still attaches to the person `mizraim` (N21). The city was not made a place.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event, or a place, that should receive one of them.
- **Recommendation:** option 1. A new event cannot take a sort year from Raleigh.

Pass 8 read Book II, Part I, Chapter IV, and stopped at the end of that chapter. The quotes are in `data/raleigh-body-extract.md`. N1 through N46 stay open.

### N47. Jethro’s four names, and Peter Belonius

- **Why it matters:** Book II, Part I, Chapter IV, §. II, sig. 185b, prints “That Iethro, or Iothor, Raguel, or Reuel, and Hobab, were but one person.” The same page prints the other opinion: “Others take Iethro and Hobab to be the same, but not Raguel.” All four spellings, and Iethroes, are on `jethro`. No Hobab record and no Raguel record were made. Peter Belonius, “who in the yeare 1588” (Chapter IV, §. III, sig. 185b–186a), is on `bellonius`. 1588 names no era and was not stored. The spelling map already sends the English verb put to `phut`. Five sentences in this chapter use that verb (“thou hast put thy nest in the Rocke,” and four sentences about the law). Those five passages are on `phut`. Earlier passages already used the same map. Blocking the verb would also drop those earlier passages.
- **Options:**
  1. Leave the four names on `jethro`, leave Peter Belonius on `bellonius`, and leave the verb put on `phut`, as now.
  2. Name a second person for Raguel, or for Peter Belonius, or say that the verb put should stop attaching, and name the passages that should move.
- **Recommendation:** option 1. He says the four names are one person, and he records the dissent. Bellonius already holds Pierre Belon. The verb put is the old map, not a new person.

### N48. Names kept apart from a record that shares the letters

- **Why it matters:** These Chapter IV names were given their own records because another record already uses part of the same spelling.
  - Heber the Kenite, of the children of Hobab, is `heber-the-kenite`. Eber son of Salah stays `eber`.
  - Dartus, who cut the canal after Sesostris and before Ptolemie the second, is `dartus`. The Darius records were left alone.
  - The Iulian who interpreted the edicts presented to Adrian is `iulian-jurist`, titled “Iulian the jurist”. A one-word title would fold onto `julian` and unlink the Julian Period notes. Adrian the Emperour is `adrian-the-emperor`. Julian the Apostate stays `julian`. The lex IVLIA and the lex CORNELIA were not made people.
  - Danaeus the collector is `danaeus`. An older name form already lists the spelling Danaeus on `danaus`. The other-people linker therefore leaves the token unlinked. The account passages are on `danaeus`. The old form was not removed.
  - Antoninus, named with Reinerius and Valentia, is `antoninus`. `antonius` was left alone.
  - G. Valentia, the writer, is `valentia`. No place was made.
  - Baldwine the first is `baldwin-the-first`. `baldwin-the-third` was left alone.
  - Prince Edward, in Fortescue his discourse, is `prince-edward`. `edward-iv` and `edward-vi` were left alone.
  - Tamar, against whom Judah gave judgement, is `tamar`. The event `amnon-and-tamar` was not attached.
  - Monsieur de Fumet of France is `monsieur-de-fumet`. `anthonie-fume` was left alone.
  - Iustinian is `justinian`. `justin` and `justin-martyr` were left alone.
  - Ptolomie the second is on `ptolemy-philadelphus`. The geographer stays `ptolemy`. The stored title Philadeiphus was not rewritten.
  - “so S. Iohn expounds it” stays on `john`. N10 already asks that split. The Baptist sentences are on `john-the-baptist`.
- **Options:**
  1. Leave these records apart, as now.
  2. Name a fold, and the passages that should move.
- **Recommendation:** option 1. A silent merge would attach a different man. S. Iohn waits on N10.

### N49. Figures in this chapter that were not given a yeere of the World

- **Why it matters:** A `year_am` is stored only when he prints a yeere of the World. `year_bc_ad` stays null.
  - “this yeare 2515” (Chapter IV, §. III, sig. 185b–186a) is on `moses` with `year_am` null. He does not print yeere of the World.
  - “the world had stood 2513. whole yeeres” (Chapter IV, §. VII, sig. 190a) is on `moses` with `year_am` null. The Passover yeere of the World 2514 is already on `exodus`, and that note already says the account’s 2513 is not a second year. The same method as Joseph’s 2370 beside the table’s 2369 (N41).
  - “Commandements receiued by Moses in the worlds yeere 2514” (Chapter IV, §. X, sig. 192a) prints a yeere of the World. That year is already stored. It was not entered again.
  - “in the yeere 2514” at Zoan (Chapter IV, §. I, sig. 184a) does not say yeere of the World. The same year is the Passover. It was not stored again.
  - Peter Belonius “in the yeare 1588” names no era. The same treatment as Steaen Gama’s 1544 (N46).
  - The birth at the yeere of the World 2434, the flight at 2474 beside the table’s 2473, and the Passover at 2514 were already entered. They were not entered again.
- **Options:**
  1. Keep 2515 and 2513 at `year_am` null, and do not store 2514 or 1588 again, as now.
  2. Store one of them as `year_am`, and say which record and which slot.
- **Recommendation:** option 1. He does not print yeere of the World for 2515 or for 2513. 2514 is already stored.

### N50. Figures in this chapter that have no event

- **Why it matters:** A new event cannot take a sort year from Raleigh.
  - The law given the 50th day, and the stay at Sinai, are one sentence on `moses`. The passages are on `arrival-at-sinai`. No giving-of-the-law event was made.
  - “Troy itselfe was cast downe 335. yeeres, after Moses led Israel out of Aegypt” is on `fall-of-troy`. The 335 was not converted into a year. The sort stays −1184.
  - “303. yeeres after the foundation of the Citie” is on `twelve-tables`. It was not added to `founding-of-rome` at the yeere of the World 3280. The Decem-viri were not split into persons. The sort stays −450.
  - “wherein himselfe and Israel had wandered 40 yeare” is on `moses` and on `wilderness-wanderings`. The sort stays −1490.
  - The Amalekites met the Israelites (Chapter IV, §. I). No event was made.
  - “Moses had broken the golden Calfe … which Aaron set vp” (Chapter IV, §. III, sig. 186a). No event was made.
  - “and two yeeres after was 〈◊ 〉 borne” (Chapter IV, §. I, sig. 184a). The name is a gap. No person was made.
  - Malachie and Ecclesiasticus are books. They were not made people. “the first of Samuel” still attaches to `samuel`, and “Esay” still attaches to `isaiah`, because those forces were already in the map.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them.
- **Recommendation:** option 1. A new event cannot take a sort year from Raleigh.

Pass 9 read Book II, Part I, Chapter V, and stopped at the end of that chapter. The quotes are in `data/raleigh-body-extract.md`. N1 through N50 stay open.

### N51. The spaced yeere of the World 25 54

- **Why it matters:** Book II, Part I, Chapter V, §. IX, sig. 206a–206b, prints “which happened in the yeere of the World 25 54”. The space is in the 1617 XML. The figures were not joined. The chronological table already stores “The Last yeere of Moses.” at World 2553, and that note already quotes this spaced sentence and says it is not entered as a year. Joshua’s table start at 2554 is a different row. No `year_am` was stored. No calculated sort was written. `moses` stays −1571.
- **Options:**
  1. Leave the spaced figure unentered, as now.
  2. Store it, and say which record, which slot, and whether `year_am` is 2554 or null.
- **Recommendation:** option 1. The space is printed. The table year already stored for the last yeere of Moses is 2553.

### N52. Figures in this chapter that have no event

- **Why it matters:** A new event cannot take a sort year from Raleigh.
  - The Passover “on the foureteenth day of the second moneth of the second yeere”, and “on the 20. day of the same”, are one Passover sentence on `moses`. The 20th day is not stored apart. No second-year departure event was made.
  - The quails “about the 23. day of the same Moneth” and “to the 24. day of the third moneth” were not stored. No quail event was made.
  - “which continued vpon her seuen daies” is the leprosy, on `miriam`. Her death was not given an event.
  - Korah, Dathan, and Abiram, the 250 Captaines, and “14700. of their partie” have person records. No rebellion event was made.
  - The refusal at Kadesh-barnea, and “there were consumed 38. yeeres”, are on `moses` and on `wilderness-wanderings`. The sort stays −1490. No separate refusal event was made. `battle-of-kadesh` is the Egyptian battle. It was not attached.
  - “Aaron died in the first day of the fifth Moneth of the fortieth yeere” is on `aaron`. No death event was made. The sort stays −1574.
  - “in the first Moneth of the fortieth yeere after they left Aegypt” is on `return-to-kadesh`. The sort stays −1452.
  - The brazen serpent was not made an event. `the-fall` was not attached.
  - Og of Bashan, his 60 cities, and the war at Edrei have no event. Sehon’s war is on the existing event `sihon-of-heshbon-conquered`.
  - The war against the five Midianite dukes, the 12000, and the plague of 24000 at Beth-peor have no event. `gideon-defeats-midian` and `midianite-oppression` were not attached. The same paragraph says Phineas slew the five princes and that they were “slaine by Eleazar”. Both men are attached, as printed.
  - Moses’s death and burial, and the spaced World year in N51, were not made an event. The retrospect in §. X is on `moses-birth`, `moses-flees-to-midian`, `burning-bush`, and `exodus`.
  - “60 1730” at the third numbering was not joined.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them.
- **Recommendation:** option 1. A new event cannot take a sort year from Raleigh.

### N53. Names kept apart or folded in this chapter

- **Why it matters:** These Chapter V spellings were folded onto a record that already existed, or given a new record because another record shares the letters.
  - “yong Adad”, who fled from Ioab into Egypt, is on `hadad`. The form Adad was added. `adad-nadin-shumi` was left alone.
  - Cambyses in this chapter is on `cambyses`. The sort stays −531. `cambyses-ii` was left alone.
  - Iair the sonne of Manasse is `iair-son-of-manasse`, titled Iair. The judge stays `jair`. The title unlinks the token Iair (12 occurrences in the name-link review).
  - Iehu the sonne of Hanani is `jehu-son-of-hanani`, titled Iehu. Hanani is the father named in that phrase. No other Hanani was made. The king stays `jehu`. The title unlinks the token Iehu (7 occurrences).
  - Zimri, a prince of the Simconites, is `zimri-of-simeon`, titled Zimri. `zimri` and `zimri-lim` were left alone. The title unlinks the token Zimri (2 occurrences).
  - Zippor, the father of Balac, is `zippor`. `zipporah` was left alone.
  - The prophet Amos is `amos`. Passages p00949, p01057, p01317, p01344, p01428, and p01875 are on that record. p01317 and p01428 also stay on `amos-d18`. They were not removed. The two titles Amos unlink the token Amos (17 occurrences).
  - “Miriam or Mary” is on `miriam`. No Mary form was added.
  - Schon and Sihon are on `sehon`, with Sehon. VAHEBVM is on `vaheb`. Nathaniel is on `nethaneel`, with Nethaneel. Naashon is on `naason`, with Naason.
  - Eliasaph is one record for the prince of Gad and the commander on the west side of the camp.
  - Ieedo the Seer (2 Chronicles 9:29, as Raleigh cites it) is `ieedo`. Iddo (2 Chronicles 12:15, as Raleigh cites it) is `iddo`. They were not merged.
  - “sonnes of Korah” stays on `korah`, the mutineer. It was not moved to `kohath`.
  - Manasse the king, “concerning Manasse” in the book of Chozai, is on `manasses` (p01897). Manasse son of Joseph is `manasseh`, including the new link at p01603, “halfe tribe of Manasse” in Book II, Chapter I, and this chapter’s regiment and half-tribe sentences.
  - Rabbi Salomon is on `rab-solomon`. p00912, the Book I sentence, stays on `solomon` and is also on `rab-solomon`. p01896 is this chapter.
  - “Balac Peor” is on `balak`. Peor was not made a person. The form Balac Peor was kept.
  - Theodoret and Theodoretus are one record, `theodoretus`. Book I “Theodoret” is on that record with this chapter’s “Theodoretus”.
  - Geshurites, in the camp order, was left as printed. It was not corrected to Gershon and was not made a person. “slaine by Eleazar” was left beside Phineas.
  - Emoreus and Amoreus were not made a person. Moses calls the Basanites Amorites.
- **Options:**
  1. Leave these folds and these separate records, as now.
  2. Name a spelling that should be a second person, or name the passages that should move. In particular, say whether p01317 and p01428 should leave `amos-d18`.
- **Recommendation:** option 1. A silent merge would attach a different man. p01317 and p01428 can leave `amos-d18` if you want the Cory king to stop carrying the prophet. This pass only added the prophet’s passages. It did not remove them from the king.

### N54. Names in this chapter that were not made people

- **Why it matters:** Ordinary title case was not treated as a name unless the spelling had been checked and forced. A group was not split. A printed gap was not filled.
  - Suph and SVPH, Zoob, the city Berenice, the river Corys, and the stations Thara, Tharah, and Thare. Thara in the list of marches is not Terah.
  - The books Chozai, Hascirim, Iasher, Canticum Canticorum, and the book of the battles of the Lord. Two “Samuel” hits in §. VII are the book. They stay on `samuel`, because that token was already mapped. The same pattern as N50.
  - The nations and the giant-groups: Emims, Anakims, Zamzummims, Rephaims, Zuzims, Horites, Simconites, Sidonians, Amalekites, Canaanites, and Amorites. Gessuri and Machati. Anabaptist, Brownist, Lutheran, Sectaries, and Electo.
  - “descended of Cham” is on `ham`. The token Cham stays blocked.
  - The unnamed daughter of Pharaoh was not identified with `thermutis`. The unnamed Egyptian, the King of Edumaea besides the EDOM token already on `esau`, the King of Arabia, and the King of Horma were not made people. Horma is the city.
  - The gaps left empty include the nation in the chapter heading, the captain names in the camp order, “〈◊ 〉 and Caleb”, “the other sonne of 〈◊ 〉” beside Benjamin, “〈◊ 〉 the sonne of Eleazar”, and Arbah “the Father of the 〈◊ 〉”.
- **Options:**
  1. Leave these without a person record, as now.
  2. Name one that should be a person, and the passage that names him.
- **Recommendation:** option 1. A group, a place, a book, or a gap is not an individual.

Pass 10 read Book II, Part I, Chapter VI, and stopped at the end of that chapter. The quotes are in `data/raleigh-body-extract.md`. N1 through N54 stay open.

### N55. Two Iabins of Hazor, and two Deucalions

- **Why it matters:** Chapter VI names Iabin of Hazor, slaughtered by Joshua, and “Iabin the second, who as it seemeth had rebuilt Hazor.” They have two records, `jabin-of-hazor` and `jabin-the-second`. The title Iabin unlinks the bare token. Homer’s later Deucalion, son of Minos, is `deucalion-son-of-minos`. The flood Deucalion, son of Prometheus, stays `deucalion`.
- **Options:**
  1. Leave the pairs as two records each, as now.
  2. Merge one pair, and say which passages move.
- **Recommendation:** option 1. He numbers the two Iabins, and he says Homer “must needes haue meant some other Deucalion.”

### N56. Five Mercuries, and Hermes Trismegistus

- **Why it matters:** He says Cicero and others reckon five Mercuries, and that Augustine and Lactantius find it difficult to set them in their times. Hermes, Trismegistus, Ter maximus, Thoyth, Taautus, and Mercurie are on the existing `mercurius`. The slayer of Argus was not made a second record. The 300 yeeres some writers give him is on that one record.
- **Options:**
  1. Leave one Mercurius record, as now.
  2. Name which Mercury is a second man, and the passage that names him apart.
- **Recommendation:** option 1. He says the names are confounded.

### N57. Figures in this chapter that have no event

- **Why it matters:** A new event cannot take a sort year from Raleigh.
  - Eusebius’s 8 yeeres between Joshua and Othniel, Bunting’s 9, Bucholzer and Reusner’s 1, Codoman’s 20, Nicephorus’s 33. He rejects a gap. The sentence is on `othniel-judges-israel`. No gap event was made.
  - “Hierusalem itselfe did the Iebusites defend aboue foure hundred yeeres, euen till Dauids time.” No event was made.
  - The 70 kings of Adonibezek, the 31 kings, and the 120000 Midianites are counts of men.
  - Hermes’s 36525 books, and the 36 of Physicke, are counts of books.
  - The sixth, ninth, tenth, and fourteenth days of the first moneth of the 41st yeere of the Egression are on `crossing-the-jordan` only as the 41st-year sentence. The days were not stored apart. The table already prints 41 in the Exodus column on `iosua`.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them.
- **Recommendation:** option 1. A new event cannot take a sort year from Raleigh.

### N58. Names kept apart or not made people in this chapter

- **Why it matters:** These Chapter VI spellings were folded onto a record that already existed, or given a new record because another record shares the letters, or left as a group or a place.
  - Dathan in Jethro’s Midianite line is `dathan-ancestor-of-jethro`. Korah’s Dathan stays `dathan`.
  - Sichem son of Hamor is `sichem-son-of-hamor`. The city was not attached.
  - Nun father of Joshua is `nun-father-of-joshua`.
  - Recem is on `rekem`. Salmana is on `zalmunna`. Nabeth is on `nabaioth`.
  - Seleucus with Menaetus is the historian pair. The phrase was attached to `menaetus`. `seleucus-nicanor` was not given that sentence.
  - Hercules, including the Theban and the Egyptian, stays unlinked (N33).
  - The nations, the cities, the Latin Adinuenta, and the ordinals Secondly, Thirdly, Fourthly were not made people. Hazor the city was not made a person.
- **Options:**
  1. Leave these folds and these separate records, as now.
  2. Name a spelling that should be a second person, or name the passages that should move.
- **Recommendation:** option 1. A silent merge would attach a different man. A group or a city is not an individual.

Pass 11 read Book II, Part I, Chapter VII, and stopped at the end of that chapter. The quotes are in `data/raleigh-body-extract.md`. N1 through N58 stay open.

### N59. Chapter VII was attached by hand, and the tribes go to the patriarchs

- **Why it matters:** Chapter VII describes the land of each tribe. It prints most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings, such as Tribe, Halfe, Marbech, and Iabes. So `scripts/raleigh/ch7-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. A passage that names a tribe, such as “the Tribe of Asser”, is on the patriarch: `asher`, `naphtali`, `zebulun`, `issachar`, `manasseh`, `gad`, `reuben`, `dan`. Earlier passes did the same. The land of Canaan, Zidon, Tyre, and other cities were not made people.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches passes 1–10, and the tribe takes its name from the son.

### N60. Kings and writers who share a name

- **Why it matters:** Chapter VII names several men with the same name. Each was attached only where the passage says which man it means.
  - **Ptolomie** in the chapter is the geographer, on `ptolemy`. The Ptolemy kings named only in passing were not attached. Ptolemie Lathurus is `ptolemy-lathurus`. Acon’s Ptolemy, brother of the king, is `acon-brother-of-ptolemy`.
  - **Herod:** Herod the Great stays on the existing record. Herod Antipas, Philip the Tetrarch, Herod Agrippa, and Agrippa the younger have four new records. The bare Herodes in p02141 was not attached.
  - **Philip:** the Tetrarch, the Apostle, and Philip king of France are three records.
  - **Iohn:** the Apostle and Iohn of Gischala are separate. Iohn the Baptist stays on the existing record.
  - **Benhadad and Benadad:** the king of Syria who threatened Ahab is `benhadad`. The Benadad who took the cities of Nephtalim is `benadad`. They may be the same man. They were not merged.
  - **Baldwine:** where Raleigh numbers him, the first, second, and third are on `baldwin-the-first`, `baldwin-the-second` (new), and `baldwin-the-third`. The bare Baldwine in p02052 and p02169 was not attached.
  - **Enoch** son of Cain is on `enoch`, as in earlier passes.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man.

### N61. Demetrius and Antiochus

- **Why it matters:** Chapter VII names several Seleucid kings in the Maccabean wars. Demetrius son of Antiochus the Great (Demetrius I Soter) was made `demetrius-son-of-antiochus-the-great` only where Raleigh says whose son he is. Antiochus son of Demetrius is `antiochus-son-of-demetrius`. Antiochus Epiphanes is on the existing `antiochus-iv-epiphanes`, and Antiochus the Great on `antiochus-the-great`. The other Demetrius and Antiochus passages, Antoninus, Apollonius, Nicephorus, Macrob, and Pharao were not attached. Raleigh does not say which man he means.
- **Options:**
  1. Leave those passages unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man.

### N62. Iabin the second, 137 yeeres after the first

- **Why it matters:** Raleigh says “a second King Iabin, 137. yeeres after the death of this first Iabin, inuaded the Israelites”. He adds that “he preuailed against them, and held them in a miserable seruitude twentie yeeres”. The 137 is on `jabin-the-second` as a reign statement. The 20 is on `oppression-of-jabin`. Neither has year_am or year_bc_ad. No sort year moved. N55 still keeps two Iabins.
- **Options:**
  1. Leave both as display statements, as now.
  2. Use the 137 to place the second Iabin from the first. Raleigh does not print a yeere of the World, so the year would be derived.
- **Recommendation:** option 1. Raleigh is display only.

### N63. How old Tyre is

- **Why it matters:** Raleigh writes “Iosephus, and 〈◊ 〉 make this Citie elder than Salomons Temple 240. yeeres: Cedrenus 361.” The second author is illegible in the EarlyPrint text. The sentence is on `founding-of-tyre` as printed, with the gap. Nothing was converted to a year. On Nebuchadnezzar, “about 200. yeeres before the victorie of Alexander” and “after thirteene yeeres siege or more” are on `nebuchadnezzar-ii`. Elulaeus’s “sixe and twentie yeeres” are on `elulaeus`. Salmanassar’s “fiue yeeres” are on `salmanassar`.
- **Options:**
  1. Leave the gap as printed, as now.
  2. Supply the second author from another copy of the 1617 edition, and name the copy.
- **Recommendation:** option 2 if you have a copy. Otherwise option 1.

### N64. Figures in this chapter that have no event

- **Why it matters:** A new event cannot take a sort year from Raleigh. These figures were not entered.
  - Years after Christ in the medieval history of the cities: 363, 636, 1104, 1107, 1112, 1124, 1157, 1189, 1250, 1289, and 1291. They are not yeeres of the World. They are already in the passage text.
  - Tyre’s spans: “about 300. yeeres” before Christ, “neere 600.” in the faith, held by the Saracens 488 yeeres, and by the Christians 165 yeeres. Origen buried “940. yeeres before”.
  - Hazor taken by Teglatphalasar “about 260. yeeres after”.
  - Christ at Capernaum three yeeres, and at Nazareth foure and twenty yeeres. Herod built Caesaria in twelue yeeres.
  - The tribal musters: 41500 and 53400, 53400 and 45400, 57400 and 65000, 54400 and 64300, and 32200 and 52700.
  - Counts of men, talents, and distances, and Iosua’s 24 kings.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them. Or say how you want medieval and New Testament dates after Christ handled.
- **Recommendation:** option 1 for the counts. Option 2 is for you to decide for the years after Christ.

Pass 12 read Book II, Part I, Chapters VIII and IX, and stopped at the end of Chapter IX. The quotes are in `data/raleigh-body-extract.md`. N1 through N64 stay open.

### N65. Chapters VIII and IX were attached by hand, and the Kings of Tyre are the Cory records

- **Why it matters:** As in Chapter VII (N59), each passage’s people and events are named by hand, now in `scripts/raleigh/ch8-9-attach.mjs`. The Ephraim sections print most places in capitals. The Kings of Tyre in §. II are attached to the records the Cory import already made: Baleastartus is `baleazarus`, Astarimus is `aserymus`, Phelles is `pheles`, Mettimus is `matgenus`, Pygmalion is `phygmalion`, Eluleus is `elulaeus`, Ethobales is `ithobalus-ii`, Baal is `baal-of-tyre`, Chelbis is `chelbes`, Abarus is `abbarus`, Mittonus is `mytgonus`, Gerastus is `gerastratus`, and the second Irom is `hiram-of-tyre-ii`. Abibalus and Suron had no record and were made. In these two chapters a printed spelling that is already the title or a stored form of another record is not added as a spelling, so a shared name does not unlink the other record. Libya, Baal, and Abia were also kept off, because elsewhere in the book they name a country, the idol, and a river.
- **Options:**
  1. Leave these attachments, as now.
  2. Name a Tyrian king that should be a separate record from the Cory one.
- **Recommendation:** option 1. Raleigh and Cory both follow Menander through Iosephus.

### N66. The Catalogue of the Kings of the ten Tribes differs from the narrative

- **Why it matters:** The Catalogue at the end of Chapter IX prints Ela 20 yeeres, Omri 11, and Menahem 10. The narrative before it gives Ela “two yeeres”, Ambris “twelue yeeres, sixe in Thersa, and sixe in Samaria”, and Menahem “twentie yeeres”. The narrative figures are stored on `elah`, `omri`, and `menahem`, and each note names the Catalogue figure. Achab’s 22 and Ioram’s 12 are only in the Catalogue, so they were taken from it. The Catalogue lengths that are already on A Chronological Table (Ieroboam 22, Iehu 28, Ioachaz 17, Ioas 16, Pekahia 2, Hosea 9) were not entered again.
- **Options:**
  1. Leave the narrative figures, as now.
  2. Store the Catalogue figures as well, as second statements.
- **Recommendation:** option 1. The Catalogue’s 20 for Ela looks like a misprint of 2. All of these are display only.

### N67. Carthage, and the yeere of the World for the ten Tribes

- **Why it matters:** Raleigh says Elisa built Carthage in the 7th yeere of Pygmalion, “143. yeeres and 8. Moneths, after the Temple of Salomon: which by our accompt was 289. yeeres after Troy taken, and 143. before Rome.” The sentence is on `founding-of-carthage`. It was not converted. He also prints “the yeare of the world 3292” for the carrying away of the ten Tribes. That is stored as `year_am` 3292 on `fall-of-samaria`. The event keeps its tier 1–4 sort (722 BC), so nothing moved.
- **Options:**
  1. Leave both as they are.
  2. Derive a Carthage year from the Temple year, and say which Temple year to use.
- **Recommendation:** option 1. Raleigh is display only.

### N68. Raleigh’s Kings of Tyre against Cory

- **Why it matters:** Most of Raleigh’s figures agree with Cory: Hiram lived 53, Badezor reigned 6 and lived 45, and Eluleus reigned 36. Two do not. Abdastartus “liued but 20. yeeres according to Iosephus”, where Cory gives 29. A second author, whose name is illegible (〈◊ 〉), gives him 12 yeeres and 54 of life. Pygmalion reigned 40 yeeres, where Cory gives 47. Both are stored as printed, and each note names the Cory figure. The usurper, eldest of the four sonnes of the Nurce, who held the Kingdome 12 yeeres, has no name, so no record was made. The Iudges after Baal, who held Tyre “some 7. yeeres, and odde Moneths” among them, share one figure, so it was not stored on any one of them. Pass 11 stored Eluleus’s 26 yeeres at the siege. The 36 here is his whole reign.
- **Options:**
  1. Leave the figures as printed, as now.
  2. Supply the illegible author from another copy of the 1617 edition.
- **Recommendation:** option 1, and option 2 if you have a copy.

### N69. Men who share a name in these chapters

- **Why it matters:** Each was kept apart only where the passage says which man it means.
  - **Benhadad:** the Benhadad whom Asa hired against Baasha is `benadad`, as in pass 11. That is the one who took the cities of Nephtalim. Achab’s Benadad and the Benhadad of Elisha’s time are `benhadad`. Benhadad the son of Azael is `ben-hadad-son-of-hazael`.
  - **Hiram:** Iosephus calls the first Hiram Irom, and Raleigh calls the last King of his list Irom. The spelling Irom is on both records, so it does not link by itself.
  - **Ahijah:** the Prophet stays on `ahijah`. Ahijah the father of Baasha is `ahijah-father-of-baasha`.
  - **Eliphaz:** Eliphaz the Temanite, who disputed with Iob, is kept apart from Eliphaz the sonne of Esau, as Raleigh argues.
  - **Others kept apart:** Aeneas of Lidda, Anna the sister of Elisa, Ioseph of Arimathea, Abdias the Prophet, Cyrus the sonne of Agenor, Ochus of Phoenicia, Hephaestion, Theophilus Antiochenus, and the Ptolomie who slew Simon Maccabeus.
  - **Not attached:** Ioas the third sonne of Achab (p02257), Phul (p02268), the Antiochus of Seron and Lysias (N61), Nicephorus, Pharao, and the second Strato in S. Hierome’s story. Phulassar or Tiglat-Phylassar is on `tiglath-pileser-iii`. So, or Sua, or Sebicus is a new record. It was not merged with `sabacos` or `sabacus-the-ethiopian`. Shishak is on `sesac`. Eusebius’s Osochores was not attached to `osochor`.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man.

### N70. Figures in these chapters that have no event

- **Why it matters:** A new event cannot take a sort year from Raleigh. These figures were not entered.
  - “there were consumed 130. yeeres and somewhat more betweene Xerxes and Alexander Macedon.”
  - Tyre defended itself “13. yeeres” against Nabuchodonosor. Pass 11 already stored the 13 on `nebuchadnezzar-ii`.
  - Counts: Xerxes’s 300 Gallies, Hiram’s 120 talents and 20 townes, Ephraim’s 45000 and 32500, the 600000 of Israel, Iudas’s 3000, Ioachaz’s 50 horse, 20 chariots, and 10000 foot, Menahem’s ten thousand talents and fiftie shekels, the Moabites’ tribute of 20000 sheepe, and Achab’s seuentie sonnes.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them.
- **Recommendation:** option 1.

Pass 13 read Book II, Part I, Chapter X, and stopped at the end of that chapter. The quotes are in `data/raleigh-body-extract.md`. N1 through N70 stay open.

### N71. Chapter X was attached by hand, and the tribes go to the patriarchs

- **Why it matters:** Chapter X describes the memorable places of Dan, Simeon, Iuda, Ruben, Gad, and the other halfe of Manasse. It prints most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/ch10-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. A passage that names a tribe is on the patriarch: `dan`, `simeon`, `judah`, `reuben`, `gad`, `manasseh`, and where the borders are named, `ephraim`, `benjamin`, `naphtali`, `issachar`, `asher`. The cities, rivers, and mountains were not made people. A spelling that is already the title or a stored form of another record is not added as a name form.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59 and N65.

### N72. Men who share a name in this chapter

- **Why it matters:** Each was kept apart only where the passage says which man it means.
  - **Philip:** Philip the Apostle baptized the Eunuch (`philip-the-apostle`). Philip the brother of Herod Antipas, Tetrarch of Ituraea and Trachonitis, is `philip-the-tetrarch`. Philip the Father of Alexander the Great is `philip-ii-of-macedon`.
  - **Herod:** the wicked Herod who sought the children, who restored Anthedon, who built Herodium and Massada, and Herod surnamed Ascalonita, is `herod-the-great`. Herod Antipas, who built Iulias in Peraea, is `herod-antipas`.
  - **Agrippa:** the fauourite of Augustus, after whom Anthedon was called Agrippias, is `agrippa-of-augustus`. He is not Herod Agrippa, and not Agrippa the younger.
  - **Antiochus:** the learned man of Ascalon is `antiochus-of-ascalon`. The great Antiochus whom Philopater ouerthrew at Raphia is `antiochus-the-great`. Antiochus Eupator, who forst Bethsur, is `antiochus-eupator`.
  - **Apollonius:** the lieutenant beaten by Iudas and Ionathas is `apollonius-syrian`. He is not the Apollonius of the liues of the Fathers.
  - **Vrias:** Vrias whom Ioachim slaughtered, as in Ieremie, is `urias-the-prophet`. Vrias shot at Rabba by Dauid’s order is `urias-the-hittite`.
  - **Hus:** Hus the sonne of Aram stays on `uz`. Hus the sonne of Nachor, whom Raleigh prefers, is `hus-son-of-nachor`. Nachor Abrahams brother is `nachor-brother-of-abraham`, kept apart from Nahor son of Serug.
  - **Talmai / Tholmay:** Talmai son of Anak is `talmai-son-of-anak`. Tholmay King of Gessur is `tholmay-king-of-gessur`.
  - **Ioash:** Ioash of the issue of Iuda in Moab is `ioash-in-moab`. He is not Ioas king of Israel, and not Joash of Judah.
  - **Ismael:** Ismael who slew Gedaliah is `ismael-who-slew-gedaliah`. He is not Ismael the sonne of Abraham.
  - **Baldwine:** Baldwine King of Damascus, who rebuilt Gerassa in 1120, is `baldwin-king-of-damascus`. Baldwine de Burgo King of Hierusalem is `baldwin-the-second`.
  - **Ammon:** Ammon whom Absalom slew is `amnon`. The nation of Ammon was not made a person.
  - **Constantine:** Constantine the Great stays on `constantine-the-great`. Constantine the yonger is `constantine-the-younger`. Constance his son, after whom Maioma was called, is `constance-son-of-constantine`.
  - **Iudas:** Iudas Macchabaeus stays on `iudas-macchabaeus`. Iudas the Traitor is `judas-iscariot`.
  - **Zacharias:** Zacharias the sonne of Barachias, or lehoida, is `zacharias-son-of-jehoiada`. The prophet Zacharie stays on `zacharie-the-prophet`.
  - **Anthonie:** Anthonie, husband of Cleopatra Queene of Aegypt, is `anthonie`. He is not the Antonius who names Thanis.
  - **L. Annius:** Lieutenant to Vespasian is `l-annius`. He is not Annius of the earlier books.
  - **Eliphaz:** Eliphaz the Themanite stays on `eliphaz-the-temanite`. Eliphaz the sonne of Esau stays on `eliphaz-son-of-esau`.
  - **Mesha:** Mesha King of Moab is `mesha-king-of-moab`. The location `mesha` (the boundary of Joktan’s sons) was left alone.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man.

### N73. Names that were not attached in this chapter

- **Why it matters:** Hercules stays unlinked (N33). Demetrius, named only as the master of Bacchides and Alcimus, was not attached (N61). The gap “〈◊ 〉 the fourth King of Hierusalem” (p02279) was not guessed. The gap “Abraham and 〈◊ 〉” at Beersheba (p02307) was not filled with Abimelech. “Aram died” at Hor (p02397) is printed Aram for Aaron’s death; it was not folded onto `aaron` or `aram`. Bede is not printed in the Oswald sentence. The Kenites as a group, the Anakims as a group except where Anak, Arbah, Achiman, Sheshai, and Talmai are named, the unnamed King of Moab who received Dauid, and the unnamed King of Moab in Hieremie’s time, were not made people.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man. Option 2 if you have a copy that fills a gap.

### N74. Hebron seuen yeeres before Tanis, and Iephtah’s three hundred

- **Why it matters:** Hebron was “built seuen yeeres before Tsoan or Tanis in Aegypt”. There is no event for the building of Hebron, so the 7 was not stored. Iephtah’s “three hundred yeeres time to recouer them” is the Judges 11 figure already discussed in the contents and in earlier notes. It was not stored again. The 450 yeeres since the Zamzummims were expelled, the Ammonites’ two yeeres of tribute, and the fortie yeeres in the Wildernesse (already on the table) were not entered.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them.
- **Recommendation:** option 1.

### N75. Cleopatra Queene of Aegypt, and Iohn the sonne of Simon

- **Why it matters:** Cleopatra Queene of Aegypt, who sent for the balsam trees, is on the existing `cleopatra` (Cleopatra VII). She is kept apart from `cleopatra-daughter-of-ptolemy`. Iohn, Simon Maccabeus his Sonne and Successour at Gaza, is on `hircanus-the-high-priest`, the Hircanus whose sonnes beat Samaria.
- **Options:**
  1. Leave these attachments, as now.
  2. Name a different record for either.
- **Recommendation:** option 1.

### N76. Figures in this chapter that have no event

- **Why it matters:** A new event cannot take a sort year from Raleigh. These figures were not entered.
  - Years after Christ: 1250 (Lodouick at Ioppe), 1301 (the earthquake at Emaus), and 1120 (Baldwine at Gerassa). They are not yeeres of the World.
  - The male-children of two yeeres old and vnder, slain by Herod.
  - The Macchabee pillars that remained many hundreds of yeeres.
  - Tribal musters: Dan 62700 and 66400, Simeon 59300 and 22200, Iuda 74600 and 76500, Dauid’s 500000 in Iuda, Reuben 46000 and 43700, Gad 45550 and 45000.
  - Zara’s Million of fighting men; Iudas’s ten thousand Dragmas; Adoni-bezec’s 70 kings; Herod’s 200 marble steps, 27 towers, and furniture for 100000 men; Og’s bed of nine cubites by foure; the Ammonite crowne of 60 pound; Mesha’s 100000 Lambes and 200000 Rammes; Ehud’s 10000 of Moab; Amasias’s 10000 of the Arabians; Vespasian’s 1000 at Gerassa, and 5000 plus 4000 at Gamala; the 2000 swine; Iair’s threescore walled cities; Iulias’s fourteene Villages; the Dead Sea lengths in furlongs and miles; Christ filling 5000 with fiue loaues.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them. Or say how you want medieval years after Christ handled.
- **Recommendation:** option 1 for the counts. Option 2 is for you to decide for the years after Christ.

Pass 14 read Book II, Part I, Chapters XI–XIII, and stopped at the end of Chapter XIII. The quotes are in `data/raleigh-body-extract.md`. N1 through N76 stay open.

### N77. Chapters XI–XIII were attached by hand, and the tribes go to the patriarchs

- **Why it matters:** Chapter XI is the Syrians. Chapter XII describes Beniamin and Hierusalem. Chapter XIII is the Judges from Iosua’s death to Iephtha, with Greek contemporaries. They print most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/ch11-13-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. A passage that names a tribe is on the patriarch: `benjamin`, `judah`, `ephraim`, `reuben`, `gad`, `manasseh`, `dan`, `simeon`, `naphtali`, `asher`, `issachar`, `zebulun`, `levi`, `joseph`. The cities, rivers, and mountains were not made people. A spelling that is already the title or a stored form of another record is not added as a name form.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, and N71.

### N78. Men who share a name in these chapters

- **Why it matters:** Each was kept apart only where the passage says which man it means.
  - **Rezin / Rezon:** Rezon, also printed Razon and Rezin the sonne of Eliadad, the second of the Adads and an enemie to Salomon, is `rezon`. Rezin the last King of Damascus stays on `rezin`.
  - **Adad:** Adad the Edomite stays on `hadad`. Adadezer stays on `hadarhezer`. Adad of Damascus, slain with Adadezer, is `adad-of-damascus`.
  - **Eliezer:** Eliezer of Damasco, Abrahams Steward, is `eliezer-of-damascus`. He is not Eliezer the sonne of Moses.
  - **Ioram:** Ioram sonne of Tohu of Emath is `joram-son-of-tohu`. Ioram sonne of Achab stays on `joram-king-of-israel`.
  - **Phul Belochus:** Phul Belochus, who with Arbaces overthrew Sardanapalus and took tribute of Menahem, is `phul-belochus`. Teglath his sonne stays on `tiglath-pileser-iii`. He is not Belochus Priscus.
  - **Darius:** Darius their last King, with whom the Persians held Syria, is `darius-iii`. He is not Darius who begged water.
  - **Tantalus:** Tantalus King of Lydia in Ehud’s time is `tantalus-king-of-lydia`. Tantalus sonne of Hymenaeus, brother of Ascalus, stays on `tantalus`.
  - **Perseus:** Perseus sonne of Iupiter and Danae is `perseus-son-of-danae`. Perseus father of Erythraeus stays on `perseus`.
  - **Lynceus:** Lynceus the Argonaut, sonne of the gap, is `lynceus-argonaut`. Lynceus husband of Hypermnestra stays on `lynceus`.
  - **Iotham:** Iotham the youngest of Gideon’s sonnes is `iotham-son-of-gideon`. Jotham king of Judah stays on `jotham`.
  - **Helen:** Helena wife of Menelaus is `helen-of-troy`. Helen the Empress stays on `helena-empress`.
  - **Ioash:** Ioash father of Gideon is `ioash-father-of-gideon`. Ioas king of Israel stays on `ioas`.
  - **Abiram:** Abiram eldest sonne of Chel of Bethel is `abiram-son-of-chel`. Abiram of Korah stays on `abiram`.
  - **Lycurgus:** Lycurgus Lord of Nemaea is `lycurgus-of-nemea`. The Spartan lawgiver stays on `lycurgus`.
  - **Argus:** Argus sonne of Phryxus, who built the Argo, is `argus-son-of-phryxus`. Argus of the Argiues stays on `argus`.
  - **Europe:** Europe, by whom a sonne of Pelops had Agamemnon and Menelaus, is `europe-mother-of-agamemnon`. Europa the Daughter of Phoenix stays on `europa`.
  - **Benhadad:** Asa’s Benhadad stays on `benadad`. Achab’s Benhadad stays on `benhadad`. Hazael’s son stays on `ben-hadad-son-of-hazael`.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man.

### N79. Names that were not attached in these chapters

- **Why it matters:** Hercules stays unlinked (N33). The three unnamed Adads between Benhadad the third and Rezin were not invented. A second Hazael, which Raleigh calls “not improbable,” was left on `hazael`. Gaps were not filled: Gedaliah in p02433, Ibzan in p02558, Gaal in p02534, Adonizedek as King of Hierusalem in p02443, and the 〈◊ 〉 that subjected Damascus in p02405. Mars, Pallas, Thetis, and the Sphinx were not made people. Isis was not. Baalberith was not. The 70 Elders, the Argonauts as a group, and the unnamed 70 brethren of Abimelech were not split into individuals. The nations, the cities, rivers, and mountains, and the headings, were not made people.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached. Or say the second Hazael should be a second record.
- **Recommendation:** option 1, unless you know the man. Option 2 if you want a second Hazael.

### N80. Othniel the judge and the table record

- **Why it matters:** Pass 13 created `othniel` (title Othoniel) as the man who took Dabir and became the first Iudge. The chronological table already has `othoniel` (title Othniel) with a yeere of the World. Chapter XIII attaches the judge passages to `othniel`. The table record was not merged.
- **Options:**
  1. Leave both records, as now.
  2. Merge them onto `othoniel` (the table king) or onto `othniel` (the body record).
- **Recommendation:** option 1 until you say which id should keep the table year.

### N81. The Worlds yeere 2691

- **Why it matters:** “the Land and People of Israel liued in peace vnto the end of fourescore yeeres from the death of Othoniel, which terme expired in the Worlds yeere 2691.” It is stored on `ehud-delivers-israel` with `year_am` 2691. That event already has a tier 1–4 sort, so no calculated sort was written. `year_bc_ad` stays null.
- **Options:**
  1. Leave 2691 on `ehud-delivers-israel`, as now.
  2. Move it to `ehud`, or to `othniel-judges-israel`, or to both.
- **Recommendation:** option 1. The sentence is the end of Ehud’s 80 yeeres of peace.

### N82. Figures in these chapters that have no event

- **Why it matters:** A new event cannot take a sort year from Raleigh. These figures were not entered.
  - Years after Christ: 636 (Haomar at Damascus, and the Saracens at Hierusalem), 1147 (Conrad at Ptolomais), 1262 (Halon), 1400 (Tamberlaine), 1517 (Selimus, and the Turkes at Hierusalem), 1099 (Godfrey), 1197 (Saladine). They are not yeeres of the World.
  - 40 yeeres after Christ’s death to Titus; 65 yeeres to Aelius Adrianus; 500 yeeres of Christian inhabiting; 400 and odde yeeres of the Saracens; 88 yeeres of Godfrey’s successors.
  - 132 yeeres from the captivity of Israel to the burning of Hierusalem; about 200 yeeres of Assyrian and of Persian hold on Syria.
  - Hadad’s 23 yeeres in Aegypt; 49 yeeres between Benhadad the first and the siege of Samaria; Josephus’s 1100 yeeres; Pandion’s 40; Acrisius’s 31; Tros in the 47th of Ehud; Phaestus’s 8, Adrastus’s 4, Polyphides’s 13; Iephtha’s 6 and Elon’s 10 (table lengths); Iephta’s three hundred (N74); 400 yeares misreckoned; the Argonauts’ four moneths.
  - Counts: Tamberlaine’s 1200000, 9000 lanternes, 30000 burnt, 40 gates; Benhadad’s 32 kings, 700 Israelites, 100000 and 27000 Aramites; Ehud’s 10000 of Moab; Samgar’s 600; Gideon’s 300 of 32000; Abimelech’s 70 brethren and 70 pieces of siluer; Iephta’s 42000 of Ephraim; Homer’s armour of 100 and 9 beeues.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them. Or say how you want years after Christ handled.
- **Recommendation:** option 1 for the counts. Option 2 is for you to decide for the years after Christ.

Pass 15 read Book II, Part I, Chapters XIV–XVII, and stopped at the end of Chapter XVII. The quotes are in `data/raleigh-body-extract.md`. N1 through N82 stay open.

### N83. Chapters XIV–XVII were attached by hand, and the tribes go to the patriarchs

- **Why it matters:** Chapter XIV is the war of Troy. Chapter XV is Samson, Eli, and Samuel. Chapter XVI is Saul. Chapter XVII is David. They print most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/ch14-17-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. A passage that names a tribe is on the patriarch: `judah`, `benjamin`, `levi`, `simeon`, `ephraim`, `gad`. The cities, rivers, and mountains were not made people. A spelling that is already the title or a stored form of another record is not added as a name form. Darius stays a form of `darius-i`. Iosua stays a form of `iosua`. Abimelech, Aminadab, Ioel, Ioas, Eleazar, and Pyrrhus were not copied onto the new men who share those letters.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, N71, and N77.

### N84. Men who share a name in these chapters

- **Why it matters:** Each was kept apart only where the passage says which man it means.
  - **Teucer:** Teucer the founder is `teucer`. Teucer the sonne of Telamon is `teucer-son-of-telamon`.
  - **Aiax:** Aiax the sonne of Telamon stays on `aiax`. Aiax the sonne of Oileus is `aiax-son-of-oileus`. The drowned Aiax in p02608 is not attached. The father’s name is a gap.
  - **Ida:** Ida, parent of Teucer the founder, is `ida-parent-of-teucer`. Ida who found iron stays on `ida`.
  - **Phoenix:** Phoenix, Tutor of Achilles, is `phoenix-tutor-of-achilles`. Phoenix the father of Europa stays on `phoenix`.
  - **Thoas:** Thoas at Troy is `thoas-at-troy`. Thoas the Lemnian stays on `thoas`.
  - **Proteus:** Proteus, then King of Egypt, is `proteus-of-egypt`. Praetus of the Argiues stays on `proetus`.
  - **Pyrrhus:** “Pyrrhus the sonne of Achilles” is `pyrrhus-son-of-achilles`. Pyrrhus of Macedon stays on `pyrrhus`. The form Pyrrhus was not copied.
  - **Euripilus:** Euripilus in the Greeke catalogue at Troy is `euripilus`. Eurypylus sonne of Mecisteus, one of the Epigoni, stays on `euripylus`.
  - **Iosua:** One Iosua of the place the gap leaves unnamed, in whose field the kine stood, is `iosua-of-bethshemesh`. Iosua who led Israel stays on `iosua`. Bethshemesh is named earlier in the same passage. The gap was not filled.
  - **Eleazar:** Eleazar sonne of Abinadab is `eleazar-son-of-abinadab`. Eleazar sonne of Aaron stays on `eleazar`.
  - **Hannah:** Hannah, also Hanna, mother of Samuel, is `hannah`. She is not Anna the mother of Mary and not Anna the sister of Dido.
  - **Leui Ben:** Leui Ben, whose surname is a blank, is `leui-ben`. Leui who had three sonnes stays on `levi`.
  - **Ioel and Abijah:** Samuel’s sonnes are `joel-son-of-samuel` and `abijah-son-of-samuel`. The form Ioel stays on the Iudaean prophet. Abijah king of Iuda stays on `abijah-of-judah`.
  - **Gad:** Gad the Prophet in Dauid’s time is `gad-the-seer`. Gad the sonne of Iacob, and the tribe, stay on `gad`.
  - **Abimelech:** The priest of Nob is `abimelech-of-nob`. The first, who loued Sara, stays on `abimelech-of-gerar`. “The second Abimelech” who liued with Isaac is `abimelech-of-gerar-ii`.
  - **Diomedes and Solinus:** Diomedes King of Thrace is `diomedes-of-thrace`. Diomedes sonne of Tydeus stays on `diomedes`. Solinus who raigned in Aegialia is `solinus-of-aegialia`. The writer stays on `solinus`.
  - **Asclepius:** “one Asclepius a Physician” is `asclepius-the-physician`. The earlier Asclepius stays on `asclepius`.
  - **Abinadab:** Abinadab, also printed Aminadab where Vzzah is his sonne, is `abinadab`. Aminadab Prince of Iuda stays on `aminadab`. The form Aminadab was not copied.
  - **Shimei:** Shimei, also Semei, who fetched his seruant, is `shimei`. Simei ouer the vineyards is `simei-over-the-vineyards`.
  - **Adad:** Adad, king of Damascus, is `adad-of-damascus`. The yong Adad of Idumaea stays on `hadad`. Adadezer stays on `hadarhezer`.
  - **Acastus:** Acastus sonne of Pelias is `acastus`. Acastus the second Athenian prince stays on `agastus`.
  - **Left on the existing man:** Mnestheus and Mnesteus on `mnestheus`. Ion the Athenian on `ion`. Deucalion father of Hellen on `deucalion`. Hesion in Helicon on `hesiod`. Vriah on `urias-the-hittite`. The fisher Iacob on `james`, and Iohn with him on `john-the-apostle`. Ioas King of Iuda on `joash-of-judah`. Manasse King of Iuda on `manasses`. Xerxes against the Graecians on `xerxes`. Abias in the prophet list on `ahijah`, not on `ahia-silonites`. Iphitus, whom Solinus calleth Iphiclus, is one man, `iphitus`. Senyes, or Senemires, is one king, `senyes`.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man.

### N85. Names that were not attached in these chapters

- **Why it matters:** Hercules stays unlinked (N33), including the arrowes of Hercules and the labours. Mars, Minerua, Pallas, Proserpina, and the great god Pan were not made people. The drowned man in p02608 is printed “Aiax the sonne 〈◊ 〉” and was not attached to either Aiax. Other gaps were not filled: the second founder beside Teucer, Dardanus’s daughter, the sonne of Poean, Antenor’s sonnes, Samson’s father and mother, the Gyant in p02648, and the Kings of Ascalon and Gaza. The Heraclidae, the Dores, the Ionians, the Amazons, the Philistims, the Adads, the Agidae, the Medontidae, the Silvii, and the sonnes of Korah were not split into individuals. The nations, the cities, rivers, and mountains, and the headings, were not made people. Xanthus and Simois are riuers. Odysses in p02590 is Homer’s book.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man.

### N86. The worlds yeere 2848

- **Why it matters:** “Troy fell betweene the times of Abdon and Samson Iudges of Israel, about the worlds yeere 2848 and Dauid died in the yeere 2991.” 2848 is stored on `fall-of-troy` with `year_am` 2848. That event already has a tier 1 sort (−1184), so no calculated sort was written. `year_bc_ad` stays null.
- **Options:**
  1. Leave 2848 on `fall-of-troy`, as now.
  2. Move it, or store it on `trojan-war` as well.
- **Recommendation:** option 1. The sentence is the fall of Troy.

### N87. 2991 and Mercator’s 3046 were not stored

- **Why it matters:** The same sentence says “Dauid died in the yeere 2991.” It does not say yeere of the World. Dauid’s table row already has a start and a length. 2991 was not stored. Paterculus’s 950 yecres before Marcus Vinutius, “which Mercator casteth vp in the worlds yeere 3046,” is another man’s reckoning for Homer. It was not stored, on the same rule as Ianus 2717.
- **Options:**
  1. Leave both unstored, as now.
  2. Store 2991 on `david`, or 3046 on `homer`, as `year_am`.
- **Recommendation:** option 1. One is not a yeere of the World. The other is Mercator’s sum, not Raleigh’s.

### N88. Figures in these chapters that have no event

- **Why it matters:** A new event cannot take a sort year from Raleigh. These figures were not entered.
  - 780 and 408 yeeres between Troy and the Olympiads; the 94th Olympiad; Rome 24 yeeres into the seventh Olympiad; Iphitus 480 yeeres after Troy; the tenne yeeres of the siege.
  - Dares and Dyctis on the slain, aboue 600000 and more than 800000, against Homer’s lesse than 1200 saile and about 100000 men.
  - Saul’s 40 yeres with Samuel and 20 after; Dauid’s birth in the second, ninth, or tenth yeere of Samuel, and his age of thirtie; the Heraclidae at 140 and 60 yeeres; Homer’s 950 yecres, about 260 after Troy and about 250 before Rome; Troy 103 yeeres before Dauid.
  - Dauid’s 7 yeeres in Hebron; the Arke after three yeeres; about seuen yeeres of quiet; an Assyrian reign of 38 yeeres from Dauid’s 13th; Labotes in Salomon’s 13th; Sibylla 740 yeeres before Christ; Carthage in Dauid’s 31st, which he rejects; Hiram’s 12th yeere and the Temple.
  - Counts: the 4000 and 30000 at the taking of the Arke; the 85 priests of Nob; the hundred foreskinnes; Ioab’s thousands and the thousand talents.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them.
- **Recommendation:** option 1.

Pass 16 read Book II, Part I, Chapters XVIII–XXIII, and stopped at the end of Chapter XXIII. Kevin asked on 2026-11-17 that the work which would have been pass 17 be folded into this pass. The quotes are in `data/raleigh-body-extract.md`. N1 through N88 stay open.

### N89. Chapters XVIII–XXIII were attached by hand, and the tribes go to the patriarchs

- **Why it matters:** These six chapters are Solomon through Uzziah. They print most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/ch18-23-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. 320 of the 335 passages carry at least one link. The fifteen without one are p02782, p02833, p02878, p02891, p02897, p02911, p02918, p02925, p02927, p02931, p02951, p02959, p02990, p03053, and p03071. A passage that names a tribe is on the patriarch. Iudaea the invaded country, and the word Iudaean, are on `judah`. The printed “Bcniamin” is on `benjamin`. The kingdom called Israel is not `jacob`. A spelling that is already the title or a stored form of another record is not added as a name form. `Iehorams` is the exception: p02859 names the two kings, so the form is on both `jehoram` and `joram-king-of-israel`, and the name-link review leaves that token unmatched.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, N71, N77, and N83.

### N90. Men who share a name in these chapters

- **Why it matters:** Each was kept apart only where the passage says which man it means.
  - **Jehoram and Joram:** The son of Jehoshaphat, king of Judah, including the Ioram who married Athalia, stays on `jehoram`. He is the same king as `jehoram-of-judah`, and the Raleigh passages stay on `jehoram`. The king of Israel, including the brother of Ahazia son of Ahab, Ieboram, and “Iehoram the sonne of Ahab,” stays on `joram-king-of-israel`. Where one paragraph names both, both are attached. The form IEHORAM stays on `jehoram`.
  - **Joash:** Ioas king of Israel stays on `ioas`. Ioas and Ioash king of Judah, including the child saved from Athalia, the Ioas of the Cheops count, and the Ioash who slew Zachariah, stay on `joash-of-judah`. They are not `ioash-father-of-gideon`, `ioash-in-moab`, or `ioash-over-the-oyle`.
  - **Ahaziah and Azaria:** The son of Iehoram and Athalia stays on `ahaziah-of-judah`. The son of Achab stays on `ahaziah-king-of-israel`. Chapter XXI says Ahazia himself is also called Azaria, so that Azaria is on `ahaziah-of-judah`, and the form Azaria was stored there. Chapter XXII and Chapter XXIII, “Vzzia, who is also called Azaria,” are `uzziah`. The form was not copied. p03002 prints “VZZIA, who is also called Azaria the sonne of Iotham” and is attached as printed, so Uzziah is the son of Jotham on that passage.
  - **Jeroboam:** The calves, the son of Nebat, and p02920 “securitie of Ieroboam in Izreel” stay on `jeroboam-i`. The printed name was not changed, though the sentence reads like Joram. The son of Ioas stays on `jeroboam-ii`. p03006 names both.
  - **Benhadad:** The king who dealt with Baasha and Asa stays on `benadad`. The Syrian whom Ahab defeated, who restored the cities his father won, stays on `benhadad`. The son of Hazael stays on `ben-hadad-son-of-hazael`.
  - **Jehu:** The king stays on `jehu`. “Iehu the Prophet” and “Iehu the sonne of Hanani” are `jehu-son-of-hanani`. The man who slew the priests of Baal on p02811 is a gap and was not filled.
  - **Adad:** Adad of Idumaea with Jeroboam and Sesac stays on `hadad`. Adad of Damascus slain with Adadezer stays on `adad-of-damascus`. Hadadezer, Adadezer, and Adidezer stay on `hadarhezer`.
  - **Nathan:** The prophet stays on `nathan`. The contents line is already in that description, and the file was not rewritten. “Nathan the sonne of Dauid” is `nathan-son-of-dauid`. p02913 names both.
  - **Hosea and Ioel:** The king after Pekah stays on `hosea`. The lesser prophet is `hosea-the-prophet`. Ioel the lesser prophet is `joel-the-prophet`, not `joel-son-of-samuel` and not `adon-the-judaean-prophet`. The form Ioel stays on `adon-the-judaean-prophet`. Obadia is `obadia`. The passage does not call him Abdias.
  - **Pul and Belesis:** Pul, Phul, Beleses, Belestis, Phul Belosus, and the Belochus of that argument are `phul-belochus`. He is not `tiglath-pileser-iii` and not `belochus-the-second`. The form Belochus stays on `belochus-the-second`. Belesis, or Belosus, the Chaldaean who prophesied to Arbaces, is `belesis`. The form Belosus was stored on `belesis`, because that chapter was written first. Later passages still hand-attach those spellings to `phul-belochus`. The blank in “Belesis or 〈◊ 〉” was not filled. Raleigh leaves open whether Pul is that Belosus.
  - **Darius, Cyaxares, and Artaxerxes:** Darius of the Greek war, of Atossa, and of Sardes is `darius-hystaspis`. The form Darius stays on `darius-i`. Xerxes who pursued that war stays on `xerxes`. p03029 says Cyaxarcs is the Greek name of Darius the Mede, so it is `darius-the-mede`. No `cyaxarcs` record was made. The form Cyaxarcs is on `darius-the-mede`. p03032 lists Cyaxares beside the historian names and is also hand-attached to `darius-the-mede`. The form Cyaxares stays on `cyaxares`. The passage does not pair the names one by one. Nebuchadnezzar stays `nebuchadnezzar-ii`. Nabopollassar stays `nabopolassar`. Artaxerxes, the name the passage gives Artashasht, is `artaxerxes-artashasht`. It does not say Longimanus or Mnemon.
  - **Uzziah’s court:** ZECHARIA the king is `zecharia`, not `zachariah-king-of-israel` and not `zacharias-son-of-jehoiada`. Azarias who reprehended Uzziah is `azaria-the-priest`. Merodach who supplanted Asarhaddon is `merodach`. Mardocempadus and Merodach Baladan are `merodach-baladan`. Baladan the father is `baladan`.
  - **Other shared letters:** Claudius of the Livy journey is `claudius-against-asdrubal`. The title is three words so it does not fold onto the emperor. Asdruball stays on `asdrubal`. Iehoahas is `iehoahas`. Raleigh will not affirm that he is Ioas or Ahazia. He is not `iehoabaz` and not `jehoahaz-of-judah`. Iehoahaz the father of Ioas king of Israel is `iehoabaz`. The king Iehosaphat stays on `jehoshaphat`, not the stub `iehosaphat`. French “Henrie the fourth” is `henrie-the-fourth`, not `henry-iv`. Amaziah the king stays on `amaziah`. Amazia the priest of Bethel is `amazia`. Amasia the captain is `amasia`. Hadoram son of Joktan stays on `hadoram`. Adoram the tax collector is `adoram`. Achia the prophet to whom Jeroboam’s wife went stays on `ahijah`. “Ahia Silonites” is `ahia-silonites`. The father of Baasha stays on `ahijah-father-of-baasha`. Shemai and Shemeiah are `shemaiah`. Hiddon with Shemeiah is `iddo`. No second Hiddon was made. Abdastrartus is `abdastartus`. “Astartus, the sonne of Baleastartus” is `astartus` and `baleazarus`. Labotes is `achestratus`. Syluius Alba stays on `syl-alba`. Syluius Atys is `syluius-atys`. Agrippa Syluius is `syl-agrippa`, not `agrippa-ii`. Syluius Auentinus is `syl-aventinus`, not the historian `aventinus`. Sesac, Shishak, Shisak, Sheshack, Susac, and Susesinus stay on `sesac`. Where the sentence says Smendes is the same man, `smedes` is attached too. Sesostris the great stays on `sesostris`. Ptolomie the geographer stays on `ptolemy`. Rabbi Salomon is `rab-solomon`. Rabbi Moses Kimchi is `moses-kimchi`. Moses the lawgiver stays on `moses`. “Iediddia, or Theophilus” is Solomon, not `theophilus`. Theophitus Antiochenus is `theophilus-antiochenus`. Eupolemus and Eupolemon stay on `eupolemon`. Suron, Huram, and Hyram, where the sentence says Hiram of Tyre, stay on `hiram-of-tyre`, not `suron`. Pigmalion in Tyre is `phygmalion`. Iehoiada the priest stays on `jehoiada`. Benaiah’s father is `iehoiadah-father-of-benhaiah`. Elizeus the prophet stays on `elisha`, not `elishah`. Zimri the king stays on `zimri`, not `zimri-of-simeon`. Abijah the successor of Rehoboam stays on `abijah-of-judah`. The queen of Sheba in Chapter XVIII is `nicaules`. Sheba son of Bichri stays on `sheba-son-of-bichri`. The tribe Manasse stays on `manasseh`. The later king of Judah stays on `manasses`. Baal and BAALIM stay on `baalim`. No second idol was made. “Saturne or Satan” on p03083 is another name of Moloch, so it is on `moloch` and `saturn`, and not also on `satan`. The form Satan stays on `satan` by its title. The Queene of Heauen is `queene-of-heauen`, not `astarte`. King Edward and King Richard in prison are `king-edward` and `king-richard`. The sentence does not say the Second. Agamemnon in Corinth is `agamemnon-of-corinth`. The Mycenaean stays on `agamemnon`, and the form Agamemnon stays there. Obed Edom is `obed-edom`, not `obed`. Agesilaus the sixt is `agesilaus-the-sixt`. Agelas, or Agesilaus, in Corinth is `agelas`, and `agesilaus` was not also attached. Mezades is `mezales`. Ophratanes is not `ophrateus`. Ocrazapes, also Anacyndaraxes, is one man. Pheredus and Ariphron are two Athenians named with Diognetus, not one double name. Theopompus of Sparta is `theopompus-of-sparta`, not the historian `theopompus`. Caerops the ten-year Archon is `caerops`, not `cecrops`. Don Pedro de Sarmiento is `pedro-de-sarmiento`. Sosarmus son of Arbaces is `sosarmus-of-media`. Sabacus is `sabacus-the-ethiopian`. Iulian whom Cyril wrote against stays on `julian`, not `iulian-jurist`. Aeschylus the Athenian ruler stays on `aeschylus`. Augustinus Torniellus stays on `torniellus`, not `augustine`. Sethus beside Scaliger is `sethus-caluisius`. Anthonie with Octauian and Lepidus stays on `anthonie`. Lepidus is `lepidus`. Octauian stays on `augustus-caesar`. Cyrus stays on `cyrus-the-great`. Philip of Macedon stays on `philip-ii-of-macedon`. Sixtus Quintus is `sixtus-quintus`, not `quintus` and not `sixtus-senensis`. M. Antonius of the Parthian war is `m-antonius`, not `antonius`. Amos the prophet stays on `amos`, not `amos-d18`. Gadi the father of Menahem is `gadi`, not `gad`. Romelia, also printed Remalia, is one man, the father of Pekah. No `remalia` record was made. Vriah the priest under Ahaz is `uriah-the-priest`. The form Vriah stays on `urias-the-hittite`. Vria in p02913 is the Hittite. Iosphus and Insephus are the printed misprints of `josephus`. Hesion is `hezion`, not `hesiod`. Eliezor of the ships is `eliezor`, not `eliezer-of-damascus`. Eliada is `eliada`, not `eliadad`. Zidkiah the Baal prophet is `zidkiah`, not `zedekiah`. Sardanapalus stays on `sardanapalus`, not `sardanapallus`. Philip King of Spaine is `philip-king-of-spaine`. Charles the fift stays on `charles-the-emperour`. There is no Charles VIII person. The Florence narration is the event `charles-viii-invades-italy`. Erasmus was written once. The description covers both the Ladies’ letters and the opinion that Ioash came from Nathan.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man. The open case is whether Pul is Belosus. The passages stay on the two records until you say they are one man.

### N91. Names that were not attached in these chapters

- **Why it matters:** Hercules stays unlinked (N33). God, the Lord, Deus, Deo, and Dei were not made people (N7). The word Christ is attached only where it is printed. Gaps were not filled, including the man who slew the priests of Baal, the mother’s name beside Ammes, “Belesis or 〈◊ 〉”, and the gap after “the 〈◊ 〉” for Athalia’s nephew. The Israelites, Egyptians, Philistines, Ammonites, Aramites, Canaanites, Arabians, Romanes, Iewes, Greekes, Persians, Athenians, the Ten Tribes, the twelve Tribes, and the Baalites were not split into individuals. Ammon, Moab, Ramoth Gilead, the city Damascus, the city Sichem, Ophir, Tharsis, and Arabia Felix were not made people. Arabia foelix is not `foelix`. The verb put is not Phut. “Ido latrie” is Idolatrie broken by a space. “marke” is the noun. Geneua is the Geneva Bible. “Israclites” is not `jacob`. The nations, the cities, rivers, and mountains, and the headings, were not made people.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man.

### N92. The yeere of the World 2991 was already stored

- **Why it matters:** p02760 says Solomon “began to reigne ouer Iuda and Israel, in the yeere of the world 2991.” That figure is already `year_am` 2991 on `solomon`, Chronological Table, sig. 786b, and the calculated reign start. The sort stays −1036, tier `ussher-jones`. It was not stored again. No other yeere of the World is printed in these chapters. p03059 says “the true yeare of the World” and gives no number. “Anno Domini 1588” is not a yeere of the World. Baliastrus’s seventeen yeeres “after Mercators account” is another man’s reckoning. Dated statements written in this pass: 0. `year_bc_ad` stays null.
- **Options:**
  1. Leave 2991 where it already is, and leave the others unstored, as now.
  2. Add a second chronology row for the same 2991, or store one of the other reckonings.
- **Recommendation:** option 1. The table already holds 2991. A second row would repeat it.

### N93. Figures in these chapters that have no new event

- **Why it matters:** A new event cannot take a sort year from Raleigh. These figures were not entered. Lengths already on the table were not entered again (N46).
  - Solomon’s fortie yeeres, his age of eleuen at the start, seuen hundred Wiues and three hundred Concubines, the hundred and twentie talents from Hiram, and the ships’ foure hundred and twentie talents.
  - Baliastrus’s seuenteene yeeres after Mercator. The successor “now fortie yeeres olde.” Cheops’s fiftie sixe yeeres to the 16th of Ioas. Anno Domini 1588.
  - The Olympiad counts in Chapter XXIII, §. V. p03058 (Cyrus in the 55th Olympiad) and p03069 (the eclipse, the 74th Olympiad) were left off `first-olympic-games`. The other passages of that section about when the Olympiads began are on that event. Pul’s eight and fortie yeeres, which Raleigh says has no ground but Annius.
  - Year-counts that name an existing event only as a mark, and were left off that event: the fall of Troy, Xerxes in Greece, the Peloponnesian war, Leuctra, the division of the kingdom, the fall of Nineveh, the fall of Samaria, and Lycurgus at the Iphitus games. The clause that only lists Antiochus at the Temple, or Carrhae, was left off those events. The fall of Nineveh under Arbaces is not `fall-of-nineveh`. The later beating of Ioas has no event. Sesac’s sack and Absalom, where they are comparisons only, were left off those events.
- **Options:**
  1. Leave these without a new event, as now.
  2. Name an existing event that should receive one of them.
- **Recommendation:** option 1.

Pass 18 read Book II, Part I, Chapters XXIV–XXVIII, and stopped at the end of the book. The quotes are in `data/raleigh-body-extract.md`. N1 through N93 stay open.

### N94. Chapters XXIV–XXVIII were attached by hand, and the tribes go to the patriarchs

- **Why it matters:** These five chapters are Ahaz through the destruction of Jerusalem. They print most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/ch24-28-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. 239 of the 266 passages carry at least one link. The twenty-seven without one are p03094, p03100, p03101, p03118, p03120, p03185, p03188, p03201, p03229, p03234, p03254, p03255, p03265, p03269, p03298, p03310, p03311, p03313, p03315, p03318, p03320, p03321, p03325, p03330, p03333, p03334, and p03347. A passage that names a tribe is on the patriarch. The half tribe of Manasses on p03290 is `manasseh`. Iuda and Iudaea are on `judah`. The kingdom called Israel is not `jacob`. A spelling that is already the title or a stored form of another record is not added as a name form. `Ananias` is the exception: p03339 and p03348 name two men, so the form is on both `ananias-companion-of-daniel` and `ananias-the-false-prophet`, and the name-link review leaves that token unmatched.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, N71, N77, N83, and N89.

### N95. Men who share a name in these chapters

- **Why it matters:** Each was kept apart only where the passage says which man it means.
  - **Manasseh:** The king of Iuda, including MANASSE and Manasses, stays on `manasses`. Joseph’s son stays on `manasseh`, and the forms MANASSE and Manasses stay there. The half tribe on p03290 is `manasseh`.
  - **Ammon:** The son of Manasses, king of Iuda, stays on `amon`. The nation Ammon was not attached. David’s son stays on `amnon`.
  - **Midas, Aristodemus, Sybilla, and Arphaxad:** The Phrygian in Manasses his time is `midas-of-manasses`, not the Midas of Barak and Deborah. Aristodemus of Messene is `aristodemus-of-messene`, not the Heraclidae return. Sybilla of Samus is `sybilla-of-samus`, not the witness of Titan and Saturne. Arphaxad in the book of Iudith is `arphaxad-of-judith`, not the son of Sem. Torniellus’s fantasie was not made a second man.
  - **Babylon:** Nabulassar stays `nabopolassar`. Nabuchodonosor, Nabuchadnezzar, Nebuchadnezzar, Nabuehodonosor, and Nabuchodouosor stay `nebuchadnezzar-ii`. Raleigh’s “also called” was not used to merge the two records. p03299 “MERODACH the sonne of Baladan” is `merodach` and `baladan`. It was not moved onto `merodach-baladan`, which keeps the printed double name. “Ben 〈◊ 〉” was not filled. Ben Merodach, where printed, is `ben-merodach`, not Evil-Merodach. Merodach who restored Manasses stays `merodach`.
  - **Egypt:** Amasis in Chapter XXVII is `anysis`. The form Amasis stays on `amasis-ii` and `themosis`. Actisanes is `sabacus-the-ethiopian`, and so is Sous. Tkuoris is `thuoris`. Moeris is `myris`. Psammis the son of Neco stays `psammis`, and was not merged with `psammetichus-i` where Eusebius uses the one name for the other. Hophra is `apries`. Neco, Necho, Necus, and NECO are `neco`, not `necho-ii` and not `nechao-d26`.
  - **Judah’s later kings:** Iehoahaz the son of Iosias is `jehoahaz-of-judah`, not `iehoahas` and not `iehoabaz`. Ieremie calls him Shallum. That alias is on `jehoahaz-of-judah`, and Shallum of Israel is `shallum-king-of-israel`. Eliakim is `iehoiakim`. Iechonia and Iechonias are `jehoiachin`. p03344 also calls the son Iehoiakim, so that surface is on both `iehoiakim` and `jehoiachin`. Ioacim the High Priest is `ioacim-high-priest`. Zedechias, Zedekia, and Zedekias are `zedekiah`. The name before he was called Zedechias is a gap.
  - **Other shared letters:** Cyaxares the son of Phraortes is `cyaxares`, not `darius-the-mede`. The form Cyaxares stays on `cyaxares`. Darius and Hystaspis in the one list are both `darius-hystaspis`. Rabbi Kimhi, also Kimbi, is `rabbi-kimhi`, not `moses-kimchi`. Goropius is `becanus`. Vria the Prophet whom Iehoiakim killed is `urias-the-prophet`, not the Hittite and not the priest under Ahaz. Azarias taken with Daniel is `azarias-companion-of-daniel`, not `azaria-the-priest`. The two Ananiases are the records above. Draco the Lawgiuer of Athens is `draco-the-lawgiver`, not `draco-of-thebes`. L. Tarquinius Priscus is `tarquinius-priscus`. Tarquinius Superbus stays on `tarquin`. Marius the Roman is `marius`, not `marius-niger`. Vasco de Gama is `vasco-de-gama`, not `steaen-gama`. Dioclesian is `dioclesian`, not `diocles`. Helen in Priamus his discourse is `helen-of-troy`. The form Helen stays on `helena-empress`. The great Persian Cyrus is `cyrus-the-great`. Alexander at the mole of Tyre is `alexander-the-great`. That comparison was not put on `alexander-destroys-tyre`. Hosea the last king of Israel is `hosea`. Philo beside Eusebius and Nicephorus is `philo`.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man. The open case is whether Nabulassar and Nabuchodonosor, and whether Merodach the son of Baladan and Merodach Baladan, are one man each. The passages stay on the two records until you say they are one.

### N96. Names that were not attached in these chapters

- **Why it matters:** Hercules stays unlinked (N33), including the pillars called the streights of Hercules. Mars stays unlinked (N85). God, the Lord, Deus, Deo, and Dei were not made people (N7). The Deuill was not made `satan`. The word Christ is attached only where it is printed. Silo in the prophecie of Iacob was not filled with Christ. Gaps were not filled, including both gaps in the Chapter XXIV heading, “Ben 〈◊ 〉”, “Mero 〈◊ 〉”, the nephew of Saphan, the uncle’s name before Zedechias, the people of Zaleucus, and the author of the Amazonica. The Horatij and the Curatij were left as groups. The Parthenians, the twelue princes, the seuen Sages, the Adades, the Bacida, Phud, and Lud were not split. Israelites, Iewes, Greekes, Medes, Lydians, Scythians, Cimmerians, Cimbri, Amazons, Sarmatians, Phoenicians, and the Megarcuses were not split. Nilus is the riuer. Cholopey is the Russe word for a bondslaue. The nations, the cities, the rivers, and the headings were not made people.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man.

### N97. No yeere of the World, and figures that have no new event

- **Why it matters:** No sentence in p03093–p03358 prints a yeere of the World. `year_am` was not stored. `year_bc_ad` stays null. A new event cannot take a sort year from Raleigh. Reign lengths, Olympiad numbers, and other men’s reckonings were not entered (N46, N92, N93). The second yeere of the thirtieth Olympiad was left off `first-olympic-games`. The building of Rome, the Trojan and Persian warres, the eclipse, and the vision of the Image were left off those events where the sentence only uses them as a mark. Jehoiakim making Iechonia king with him was not put on `josiah-anoints-jeconiah`. Alexander’s seuen moneths at Tyre was not put on `alexander-destroys-tyre`. The accession of Nabulassar, the death of Gyges, and the minor deportation were not attached. Dated statements written in this pass: 0.
- **Where an existing event was attached:** the passage narrates it. `founding-of-rome` in Chapter XXIV. `fall-of-samaria`, `shalmaneser-besieges-samaria`, `sennacherib-besieges-jerusalem`, `angel-slays-the-assyrians`, `hezekiah-illness`, and `merodach-baladan-embassy` in Chapter XXV. The same Jerusalem and angel events, and `sennacherib-besieges-lachish`, on the one passage in Chapter XXVI that narrates the army, Lachis, and the sword. `conversion-of-josiah`, `josiah-first-reform`, `josiah-finds-the-law`, `fall-of-nineveh`, `daniel-taken-to-babylon`, `battle-of-carchemish`, `second-siege-of-jerusalem`, `zedekiah-visits-babylon`, `zedekiah-rebels`, `final-siege-of-jerusalem-begins`, `siege-of-jerusalem-lifted`, `fall-of-jerusalem-586-bc`, and `draco-law-code` in Chapter XXVIII. No new event was created.
- **Options:**
  1. Leave the years unstored and these events as attached, as now.
  2. Name a figure that should be stored, or an existing event that should gain or lose a passage.
- **Recommendation:** option 1.

Pass 19 read Book III, Part I, Chapters I–VI, and stopped at the end of Chapter VI. Pass 20 read Book III, Part I, Chapters VII–XII, and Book IV, Part I, through Chapter II, §. X. The quotes are in `data/raleigh-body-extract.md`. N1 through N101 stay open.

### N98. Chapters I–VI were attached by hand, and the tribes go to the patriarchs

- **Why it matters:** These six chapters are the fall of the Assyrian empire through Xerxes. They print most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/b3-ch1-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. 285 of the 315 passages carry at least one link. The thirty without one are p03359, p03360, p03371, p03374, p03382, p03425, p03434, p03443, p03448, p03485, p03491, p03493, p03523, p03530, p03543, p03549, p03555, p03565, p03583, p03587, p03592, p03596, p03604, p03620, p03642, p03653, p03657, p03662, p03667, and p03672. A passage that names a tribe is on the patriarch. Sidonians are `sidon-son-of-canaan`. Edom and the Edomites on p03399 are `esau`. Elamitae, Elymae, and Elymi are `elam`. An Amalekite is `amalek`. Iuda and Iudaea are `judah`. The kingdom called Israel is not `jacob`. Ammon and Moab were not attached. A spelling that is already the title or a stored form of another record is not added as a name form.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, N71, N77, N83, N89, and N94.

### N99. Men who share a name in these chapters

- **Why it matters:** Each was kept apart only where the passage says which one it means.
  - **Darius:** Darius the Mede, Darius Medus, and Cyaxares where the passage equates them, stay `darius-the-mede`. The form Cyaxares stays on `cyaxares`. Darius whom Alexander conquered is `darius-iii`. Darius son of Hystaspes, including Ahassuerus in Ezra 4, is `darius-hystaspis`. Darius Longimanus is `darius-longimanus`. The son of Xerxes in p03669 is the existing `darius-son-of-xerxes`. p03384 “Darius his Pages” was not attached. p03532 “Darius 〈◊ 〉” was not attached. The first Persian king in p03562 is a gap and was not filled with Achaemenes.
  - **Cyrus and Cambyses:** Cyrus of the captivity is `cyrus-the-great`, including Agradatus. He is not `cyrus-son-of-agenor` and not `cyras-in-persia`. Cyrus in Xerxes his second race is `cyrus-of-xerxes-line`. Cyrus the first in Reineccius his first race is `cyrus-the-first`. Cambyses who conquered Egypt, and the Cambyses who succeeds Cyrus the Great, stay the table king `cambyses`, not `cambyses-ii`. Cambyses the father of Cyrus the Great is `cambyses-father-of-cyrus`. Cambyses in the second race is `cambyses-of-xerxes-line`. p03546, p03558, and p03560 do not print Cambyses; he is a bare id. p03552 prints CAMBYSEs.
  - **Babylon:** Balthasar, Belsazer, and Balthazar stay `balthasar`. Nabonidus, Labonidus, and Nabonidas stay `nabonidus`. They were not merged. Scaliger’s equation of Belsazer with Laborosoardoch is not a merge. Labosardach, Labassardach, and Laborosoardoch are `labosardach`, not `lab-assar-dach`. Euilmerodach, including the heading EVILMERODACH, stays `euilmerodach`. `evil-merodach` was not attached, and the sort year was not changed. Nitocris of Babylon is `nitocris-of-babylon`, not the Egyptian `nitocris`.
  - **Artaxerxes and the later Persians:** Priscus Artaxerxes and Artaxerxes Assuerus are `priscus-artaxerxes`. ARTAHSHASTE and the Esdras Artaxerxes who is not called Longimanus are `artaxerxes-artashasht`. Artaxerxes Longimanus is only where that name is printed, except p03550, where the passage says Artaxerxes and does not say which, and the link was stored on `artaxerxes-longimanus`. Arthasasta, where the passage equates it with Longimanus, is on that record. Ataxerxes Ochus and Artaxerxes Ochus are the Persian `ochus`, not `ochus-of-phoenicia`. Arses or Arsames is `arses`, not `arsamnes`. Smerdis the brother of Cyrus is `smerdis`, including Tanaoxares. Smerdis the Magus, also Cimerdius, is `smerdis-the-magus`. Sphendanes is `patizites`. Amyrtoeus is a surface on `psammenitus`, not the Cory `amyrteos`.
  - **The seven, and the sons of Darius:** Otanes of the seven stays `otanes`. Otanes the son of Sysamnes is `otanes-son-of-sysamnes`. Reineccius his Otanes is `otanes-son-of-hystaspes`. Gobryas and Gobrias are `gobrias`. Hydarnes in Chapter VI is `hidarnes`; the passage does not say he is a second man. Achaemenes the ancestor stays `achaemenes`. Achemenes the son of Darius, governor of Egypt and brother of Xerxes, is `achemenes-son-of-darius`. The form Achaemenes was not stored on the son. Artabanus the son of Hystaspes, brother of Darius and uncle of Xerxes, stays `artabanus`, not `artabanus-of-media`.
  - **Greece and Macedon:** Amintas King of Macedon is `amintas-king-of-macedon`, not the Assyrian `amintas` and not the table `amyntas`. The sort year on `amyntas` was not changed. Alexander his son is `alexander-son-of-amintas`. Alexander the Great, including the man who reedified Plataea, is `alexander-the-great`. Miltiades of Marathon is `miltiades`. The archon is `miltiades-the-archon`. Megacles the faction head is `megacles`. The archon is `megacles-the-archon`. Lycurgus the lawgiver stays `lycurgus`. The Athenian citizen is `lycurgus-of-athens`. Hipparchus the son of Pisistratus is `hipparchus-son-of-pisistratus`, not the astronomer. Hippocrates the father of Pisistratus is `hippocrates-father-of-pisistratus`, not the physician. Callimachus at Marathon is `callimachus-at-marathon`, so the token does not link the Hymnes poet. Pausanias who led the Spartans is `pausanias-of-sparta`, not the writer. Tigranes at Mycale is `tigranes-in-ionia`, not the Armenian king. Perseus the last king of Macedon is `perseus-of-macedon`, not `perseus` and not `perseus-son-of-danae`. Lucius Antonius is `lucius-antonius`, not `antonius` and not `m-antonius`. Demaratus is `demantus`. Caesar who transported armies is `julius-caesar`. Caligula is named apart. Philip the second in 1588 is `philip-king-of-spaine`.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man. The open cases are p03550 (Artaxerxes stored as Longimanus where the passage does not say which), Ahassuerus stored on `darius-hystaspis`, Amyrtoeus stored on `psammenitus`, and Hydarnes in Chapter VI stored on the Hydarnes of the seven.

### N100. Names that were not attached in these chapters

- **Why it matters:** Hercules stays unlinked (N33). God, the Lord, Deus, Deo, and Dei were not made people (N7). The Diuel and the Holy one were not made people. Fortune and diuine Prouidence were not made people. The word Christ is attached only where it is printed. Gaps were not filled, including the gap in the Chapter I heading, “〈◊ 〉 the Great” on p03372, the father of Achaemenes in the Reineccius list, the first Persian king in p03562, the tyrant of Miletus, the tyrant of Lampsacus, the chief commander of the Marathon army on p03606 (not filled with Datis when Chapter VI named him), the governor Plutarch names, the first mover in p03602, the run-agate Graecian, the two brethren of Xerxes, the generall of the Athenians at Artemisium (not filled with Themistocles), the captains beside Artemisia, the advisor “a 〈◊ 〉 of Sparta”, the wife and daughter of Masistes, and the wife and children of Lycidas where they are unnamed. Thomas on p03414 was not attached. The unnamed Scholastic author is not `comestor`. Panici terrores, the great Chrim, and the Decemviri were not made people. The fiue Cities cut from Athos, Thespians, a Lemnian ship, those of Zidon, Halycarnassus as the city of Artemisia, Plataeae, Mycale, Kittim, and Kedar in the Jeremiah quotation were not attached. Nilus is the riuer. The riuer later called Orontes is not a person. Lybia is the land. Iupiter Ammon is `jupiter`. Nations, cities, and headings were not made people.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man.

### N101. No yeere of the World, and figures that have no new event

- **Why it matters:** No sentence in p03359–p03673 prints a yeere of the World. `year_am` was not stored. `year_bc_ad` stays null. A new event cannot take a sort year from Raleigh. Reign lengths, the second yeere and the sixth yeere of Darius, the Olympiad, the 36 yeeres, the four yeeres of the gathering, and “in the yeere 1588” were not entered (N46, N97). Army numbers and the lengths of the battles were not entered. Dated statements written in this pass: 0.
- **Where an existing event was attached:** the passage narrates it. `fall-of-jerusalem-586-bc`, `daniel-taken-to-babylon`, `daniel-interprets-nebuchadnezzars-dream`, and `minor-deportation-nebuchadnezzars-23rd` in Chapter I. `fall-of-nineveh` in Chapter I. `fall-of-babylon-539-bc` in Chapters I–IV. `cyrus-decree-of-return` in Chapters I and III. `return-under-zerubbabel`, `temple-rebuilding-begins`, and `second-temple-completed` in Chapter III. `temple-rebuilding-resumed` and `second-temple-completed` again in Chapter V. `xerxes-invades-greece` on p03534 and in Chapter VI (p03614, p03616, p03632, p03661). `battle-of-marathon` in Chapter V and on p03659. `battle-of-thermopylae`, `battle-of-salamis`, and `battle-of-plataea` in Chapter VI. No Mycale event exists, and none was created. `reign-of-xerxes-i` was not attached. No new event was created.
- **Options:**
  1. Leave the years unstored and these events as attached, as now.
  2. Name a figure that should be stored, or an existing event that should gain or lose a passage.
- **Recommendation:** option 1.

### N102. Chapters VII–XII and Book IV through Arbela were attached by hand, and the tribes go to the patriarchs

- **Why it matters:** These chapters are Greece after Xerxes, the Peloponnesian War, Cyrus the younger, the Theban years, Philip, and Alexander through Arbela. They print most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/b3-ch7-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. 254 of the 329 passages carry at least one link. The seventy-five without one are listed in `docs/raleigh-body-pass-log.md`. A passage that names a tribe is on the patriarch. Iones are `ion`. A spelling that is already the title or a stored form of another record is not added as a name form.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, N71, N77, N83, N89, N94, and N98.

### N103. Men who share a name in these chapters

- **Why it matters:** Each was kept apart only where the passage says which one it means.
  - **Cyrus and Artaxerxes:** Cyrus the yonger is `cyrus-the-younger`, not `cyrus-the-great`. Artaxerxes his brother is `artaxerxes-mnemon`. Artaxerxes Longimanus, including Ahashuerosh the husband of Hester, is `artaxerxes-longimanus`. Ochus is the Persian `ochus`.
  - **Clearchus, Pausanias, Agis, and Philip:** Clearchus of the Ten Thousand is `clearchus-of-the-ten-thousand`, not the Peripatetick `clearchus`. Pausanias the Plataea general stays `pausanias-of-sparta`. Pausanias king of Sparta with Agis is `pausanias-king-of-sparta`. Pausanias of Macedon is `pausanias-of-macedon`. Pausanias who slew Philip is `pausanias-the-assassin`. The writer stays `pausanias`. Agis king of Sparta in this war is `agis-king-of-sparta`, not the second of the Heraclidae. Philip father of Alexander is `philip-ii-of-macedon`, not the table king `philip`. Philip the first of Macedon is `philip-i-of-macedon`. Philip the second of Spaine on p03895 is `philip-king-of-spaine`.
  - **Amyntas and Alexander:** Amyntas I stays `amintas-king-of-macedon`. Amyntas father of Philip is `amyntas-father-of-philip`. Amyntas son of Perdiccas is `amyntas-son-of-perdiccas`. Amyntas the Graecian captain under Darius is `amyntas-the-captain`. Alexander son of Amintas stays `alexander-son-of-amintas`. Alexander the second of Macedon is `alexander-ii-of-macedon`. Alexander of Epirus is `alexander-of-epirus`. Alexander of Pheres is `alexander-of-pheres`. Alexander the Great stays `alexander-the-great`.
  - **Other shared letters:** The two Megabazus of the Egyptian war are `megabazus` and `megabazus-son-of-zopyrus`. Achaemenes the Viceroy is `achemenes-son-of-darius`; the form Achaemenes was not stored. Amyrteus, including Amyrtaeus of Sais and Amyrlaeus, is new `amyrteus`, not `psammenitus` and not the Cory `amyrteos`. Orestes of Thessaly is `orestes-of-thessaly`. Orestes of Macedon is `orestes-of-macedon`. The table Orestes stays `orestes`. Sophocles the Sicilian generall is `sophocles-the-generall`. Conon the Briton is `conon-the-briton`. Conon the Athenian stays `conon`. Memnon the Persian is `memnon-the-persian`, not the defender of Troy. Aristodemus Darius his admirall is `aristodemus-the-admiral`. Socrates under Parmenio is `socrates-under-parmenio`. Cisseus whom Caranus ouerthrew is `cisseus-of-macedon`. Gygea wife of Amyntas is `gygea-wife-of-amyntas`. Lycophron of Pheres is `lycophron-of-pheres`. Amorges the rebel is `amorges-the-rebel`. Mithridates the eunuch is `mithridates-the-eunuch`. Attalus of Macedon is `attalus-of-macedon`. Antigonus who slue Cleopatra at Sardis is `antigonus`, not `antigonus-gonatas`. Perseus who consulted Hammon is `perseus-son-of-danae`. Hephaestion, printed Ephestion, stays `hephaestion`. Iaddus stays `jaddua`.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man. The open case is whether Amyrteus of the Inaros war and Amyrtaeus of Sais are one man; they stay on `amyrteus`. Whether Arianus and Arrianus are one historian; they stay two records as printed.

### N104. Names that were not attached in these chapters

- **Why it matters:** Hercules stays unlinked (N33). God, the Lord, the Almightie, Fortune, Pallas where only Fortune is paired in some sentences, the Deuill, and diuine Prouidence were not made people, except `pallas` on p03747 where Pallas is printed, and `jupiter` where Iupiter or Iupiter Hammon is printed. Gaps were not filled, including the Chapter XII heading, “〈◊ 〉 the Lacedaemonian” on p03681, the gapped Themistocles on p03689, King Pharsalus, the thirtie Tyrants as a group, the Ephori as an office, the foure hundred, the ten Captaines, unnamed wives and children, and the many gapped Macedonian kings in Book IV Chapter I. Minerua was not attached. Nations, cities, rivers, and headings were not made people.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man.

### N105. No yeere of the World, and figures that have no new event

- **Why it matters:** No sentence in p03674–p04002 prints a yeere of the World. `year_am` was not stored. `year_bc_ad` stays null. A new event cannot take a sort year from Raleigh. Reign lengths, Olympiad numbers, the building of Rome as a mark, army numbers, and the day-counts of Granick, Issus, and Arbela were not entered (N46, N101). Dated statements written in this pass: 0.
- **Where an existing event was attached:** the passage narrates it. `artaxerxes-decree` and `esther-made-queen` in Book III Chapter VII. `peloponnesian-war` from Chapter VII through Chapter XII. `alexander-destroys-thebes`, `battle-of-issus`, `alexander-destroys-tyre`, `alexander-conquers-egypt`, `founding-of-alexandria`, and `battle-of-gaugamela` in Book IV Chapter II. No Granicus event exists, and none was created. `reign-of-philip-ii` was not attached. No new event was created.
- **Options:**
  1. Leave the years unstored and these events as attached, as now.
  2. Name a figure that should be stored, or an existing event that should gain or lose a passage.
- **Recommendation:** option 1.

### N106. Archaic words with no certain modern equivalent (stored modern edition)

- **Why it matters:** The stored modern edition modernizes every word it can. Fifteen words (one occurrence each, except as noted) have no certain modern equivalent, so they stay as printed rather than being guessed. They are on the spellcheck allowlist (`scripts/raleigh/modern-allowlist.txt`) so the edition still passes spellcheck, but they are not Modern English yet.
  - `durelesse` — archaic "dureless" (not lasting); sense unclear between fleeting and worthless.
  - `oner` — probably "over" (a misprint).
  - `minas` — probably "minds" (a misprint); sense unclear.
  - `incopsed` — rare word, apparently enclosed or overgrown with thickets; sense not certain from the sample.
  - `heerehence` — obscure compound; sense unclear from the sample.
  - `cuened` — sense unclear; possibly a misprint (Abimelech sowing Shechem).
  - `radiants` — sense unclear; possibly "radiant" (heroes?).
  - `slaterly` — possibly "stately"; sense unclear.
  - `wcs` — sense unclear from the sample.
  - `slemme` — sense unclear; possibly "scheme" or "slimness".
  - `tournie` — possibly "tourney" (march or expedition); sense unclear.
  - `scrued` — sense unclear; possibly "secured" or "supplied".
  - `ns` — sense unclear from the sample.
  - `nates` — sense unclear from the sample.
  - `βγ` — Greek numeral notation for 23; not a word to modernize, stays as printed.
- **Options:**
  1. Leave them as printed, as now.
  2. Name the modern form for a word, and it will be modernized.
- **Recommendation:** option 1, unless you know the word.
- **Ruling (Kevin, 2026-11-27):** Leave the Greek notation as printed. βγ (item 15) is the Greek numeral for 23, not a word to modernize — fine as is. Passage p03394, Book III, Part I, Chapter I, §. VI: "which how it could be supposed in βγ standing for 23. I do not well perceive."
- **Rulings (Kevin, 2026-11-27) — all fourteen words, applied** in `scripts/raleigh/modern-edition.mjs` (`PASSAGE_CORRECTIONS` and `FOOTNOTES`), stored files regenerated on branch `gb/raleigh-modern-edition` (PR #45):
  - `durelesse` (2 occurrences, p00051 and p00882) → `dureless (transitory)`.
  - `oner` → `oner-flow` (p04090) becomes `overflow`; the standalone `oner` in p05155 ("consigne them oner to the Romans") → `over` (ruled Nov 27, 2026, applied in the same commit series).
  - `minas` (p00029) → `minds`.
  - `incopsed` (p01299) → `incopsed (enclosed)`.
  - `heerehence` (p02215) → `here hence` (already the modernizer's form; the ruling confirms it).
  - `cuened` (p02228) → left as printed, with a footnote "Unknown word."
  - `it heros radiants` (p02393) → `it's radiant heros`. (The `*` in the stored text is a marginal-note marker from the print, removed with the phrase.)
  - `slaterly` (p03410) → `stately`.
  - `wcs` (p04168) → left as printed, with a footnote "Unknown word."
  - `slemme` (p04928) → `scheme`.
  - `tournie` (p04929) → `tournie (march)`.
  - `scrued` (p05144) → `supplied`.
  - `ns` (p03601) → left as printed, with a footnote "Unknown word."
  - `nates` (p04676) → joined: `Priuer nates` becomes `Privernates` (the stored text had read "Privernates nates" — the name map replaced only the first word).
  - Footnotes are numbered per section, marked with a superscript number in the modern text, listed at the end of the section file and in the passage's `notes` field in `index.json`, and rendered in the downloads (EPUB, DOCX, PDF, TEI XML) and on the site.

### N107. Names whose modern form is uncertain (stored modern edition)

- **Why it matters:** The stored modern edition modernizes proper names to their modern form, with the original form in italics after the first occurrence in each section. The names below have no certain modern form, so they stay as printed (no modern form, no reference) rather than being guessed. They are on the spellcheck allowlist.
  - From the long-tail name review, chunk 3 (49): sachrona, gibelin, balezona, taphna, bataramptha, vetezobra, mageth, tracbones, hushites, suetha, suitis, agab, cuzumbarec, chemer, anchsis, melanis, achanis, tehu, ulika, atmie, gerauthae, marsylus, elcain, eddaguadare, tkuoris, emperamus, pudkey, dach, mediana, thecues, stissum, bigarra, tritonos, meles, ibes, cattrington, loray, callis, prinasstans, piera, ziton, artamenes, moeragenos, margana, velatiae, clevas, niceas, vipera, lusine. Most are obscure towns, peoples, or officers from the Punic and Macedonian narratives.
  - From the long-tail name review, chunk 2 (16): calphas, tarquins, scipios, marsam, rhage, mero, nemeures, barius, seilax, sollax, inaus, gazeus, aliacensis, lubratenu, mulene, arime. (`tarquins` and `scipios` are used both as possessives and plurals.)
  - From the re-run long-tail name review (Nov 27, 2026; the chunks were re-spawned after the /tmp wipe): ar, theron, gerson, moy, councels, q'uil, pre, babyton, jusser, jap, potes, sigog, robbin, genevapersuadeat, zoob, amhad, antiopia, naasson, sitarchies, philassar, guichar, hippagrcta, beede. (Several are fragments of longer names split across a line or span boundary, e.g. genevapersuadeat.)
- **Options:**
  1. Leave them as printed, as now.
  2. Name the modern form for a name, and it will be modernized with the original in italics.
- **Recommendation:** option 1, unless you know the name.

### N108. "bath" for "hath" (stored modern edition; suspected misprint)

- **Why it matters:** The 1617 text prints "bath" where the sense is plainly "hath" (has) in five passages. Both in-repo transcriptions (the unadorned XML and the TCP P5 copy) agree on "bath", so it is in the print, not a transcription error. The modern text preserves "bath" as printed, which reads as nonsense in modern English ("Livy bath a touch"). A sixth "bath" (p02343, "a very wholesome bath") is the genuine noun and is correct.
  - p00008: "according to the compass it bath" (has).
  - p00012: "of which Livy bath a touch" (has).
  - p00027: "which His Majesty bath brought with him unto this Land" (has).
  - p00979: "The same confusion of names bath Tigris" (has).
  - p02718: "which bath no compassion or respect of persons" (has).
- **Options:**
  1. Leave "bath" as printed, as now.
  2. Correct these five to "has" in the modern edition (the original text stays untouched).
- **Recommendation:** option 2 — the sense is unambiguous in all five, and "bath" as a verb is meaningless. But it is an editorial correction, not a spelling modernization, so it is your call.
- **Ruling (Kevin, 2026-11-27):** Correct all five to "has" in the modern edition (original text untouched). Applied: `PASSAGE_CORRECTIONS` in `scripts/raleigh/modern-edition.mjs`; stored files regenerated on branch `gb/raleigh-modern-edition` (PR #45).

### N109. Chapters II, §. XI through VII were attached by hand, and the tribes go to the patriarchs

- **Why it matters:** These chapters are Alexander's captains after Arbela, the Diadochi, the wars between the kings, and the growth of Rome. They print most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/b3-ch7-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. 398 of the 465 passages carry at least one link. The sixty-seven without one are listed in `docs/raleigh-body-pass-log.md`. A passage that names a tribe is on the patriarch. Aetolians are `aetolus`. Iones are `ion`. Gods are attached where printed, as in earlier passes: Jupiter, Diana, Apollo, Bacchus, Neptune. Hercules and Mars stay unattached (N33). A spelling that is already the title or a stored form of another record is not added as a name form.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, N71, N77, N83, N89, N94, N98, and N102.

### N110. Men who share a name in these chapters

- **Why it matters:** Each was kept apart only where the passage says which one it means.
  - **Seleucus:** Seleucus Nicator is `seleucus-nicanor`, the Raleigh intake's Seleucus. `seleucus-i` (Generations import, 0 Raleigh accounts) is the same man by the table. They stay two records until you say merge.
  - **Ptolemy:** plain `ptolemy` is the geographer and astrologer (61 accounts; p03799, p03801, p03981, p04288). Ptolemy son of Lagus is `ptolemie-lagi`. Ptolemy Ceraunus is `ptolemy-ceraunus`. Ptolemy nephew of Antigonus is `ptolemy-nephew-of-antigonus` (p04257). Whether any plain-`ptolemy` account is really Ptolemy Lagus is open; p04026 and p04030 were checked and are the geographer.
  - **Demetrius:** stored `demetrius` is Demetrius II (table reign AM 3790), not Poliorcetes. Demetrius Poliorcetes is `demetrius-son-of-antigonus`. Demetrius Phalereus is the existing `demetrius-phalereus`.
  - **Artabazus:** stored `artabazus` is the Plataea man. The satrap, Barsine's father, is `artabazus-father-of-barsine`. The field commander against Craterus (p04154) is left unattached; see N111.
  - **Nicanor:** Nicanor of Munychia was merged into existing `nicanor`. Nicanor son of Parmenio is `nicanor-son-of-parmenio`. Nicanor the conspirator is `nicanor-the-conspirator`. Nicanor of Media is `nicanor-of-media`.
  - **Amyntas:** Amyntas of Parthenia is `amyntas-of-parthenia`; Amyntas the conspirator is `amyntas-the-conspirator`. They were kept apart; whether they are one man is open.
  - **Perdiccas:** Perdiccas the Diadoch is `perdiccas-the-captain`. The "general" and "regent" forms were folded into it.
  - **Peithon:** Pytho, Python, and Pithon are one man, `peithon`.
  - **Philip:** Philip the commander is `philip-the-commander`, not `philip-ii-of-macedon` and not the table king `philip`.
  - **Cassander:** two Cassanders attach in p04273 — Cassander son of Antipater (`cassander`) and Cassander of Caria (`cassander-of-caria`).
  - **Alexander:** Alexander son of Polysperchon is `alexander-son-of-polysperchon`. Alexander the Great stays `alexander-the-great`. Alexander IV is named only by relationship and is unattached.
  - **Cleopatra and Statira:** Cleopatra daughter of Philip is `cleopatra-daughter-of-philip`. Stored `statira` is Artaxerxes Mnemon's wife; Darius's daughter is `statira-daughter-of-darius`.
  - **Other shared letters:** Orontes of Armenia is `orontes-of-armenia`, not stored `orontes`. `clytus` is Clitus the Black; `clitus` is Polysperchon's admiral. `agathocles-son-of-lysimachus` is Lysimachus's son; `agathocles` is the Sicilian. The three Decii, the two Fabius Maximi, the two Brennuses, the two Arruns, and the two Appius Claudii in Chapter VII were kept apart. Menelaus brother of Ptolemy is `menelaus-brother-of-ptolemy`. Seuthes, Aeacides, Roxana, Craterus, Leonatus, Peucestes, Phila daughter of Antipater, and Polysperchon each have one record across the chapters.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man. The open cases are whether `seleucus-i` and `seleucus-nicanor` should merge, whether any plain-`ptolemy` account is Ptolemy Lagus, and whether the two Amyntases are one man.

### N111. Names that were not attached in these chapters

- **Why it matters:** Hercules and Mars stay unlinked (N33). God, the Lord, the Almightie, and Fortune were not made people. Gaps were not filled, including the Consul's name on p04425, and the Chapter VII names whose forename or cognomen sits in a gap: Sextus son of Tarquinius Priscus (p04398, and the passage contradicts itself), Aulus Postumius (p04403), Cossus or Spurius Cassius (p04403), Lucius Minucius (p04406), L. Quinctius Cincinnatus (p04406), Marcus Valerius Corvus (p04409), Mutius Scaevola (p04402). "Antigonus, the son of Seleucus" (p04434) is a textual crux — Seleucus's son is Antiochus, named separately in the same passage — and was left unattached. Daniel was not attached on p04009 (his name sits in a gap). Sisygambis was not attached on p04011 (named only as "Darius Mother"). Alexander IV was not attached anywhere (named only by relationship). The unnamed nephew of Antigonus on p04312 was not attached. Demetrius Phalereus was not attached on p04323 (his forename sits in a gap). Demetrius, Antigonus, and Ptolemy were not attached where only a pronoun or a gap names them (p04260, p04293, p04302, p04319, p04328, p04334, p04337, p04341). Artabazus the field commander on p04154 was left unattached — the satrap or a younger namesake, your call. Bevis of Southampton (p04074) and Pandea (p04030) were attached as literary and mythical figures, as drafted; whether they should stay is open. Lopez (p04040, "Sr. Iohn Borrowes" as printed), "Ed. Lopes", and "Sir John Borrows" were left as printed, unidentified. Gleo and Cleo were treated as one man (`cleo`). Nicanor of Munychia was merged into `nicanor`. "M sists" on p04299 was attached bare to `masistes`, the modern file printing it corruptly. "Antigonns" on p04327 was kept as printed. Aetolians were attached to `aetolus`, but Macedonians were not attached to `macedon-son-of-osiris` — an asymmetry, and Chapter III did not attach Aetolians either. Thessalonica's killer contradicts itself: p03913 says her father-in-law Antipater put her to death (the stored `antipater` description follows it), p04376 says her elder son slew her. One passage carries a surname-only attach: p04398 attaches `spurius-lucretius-tricipitinus` on the printed surname "Tricipitinus" alone, the forename sitting in a gap. Nations, cities, rivers, and headings were not made people.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man. The surname-only rule (Phalereus left off, Tricipitinus attached) and the tribe asymmetry need your call.

### N112. No yeere of the World, and figures that have no new event

- **Why it matters:** No sentence in p04003–p04467 prints a yeere of the World. `year_am` was not stored. `year_bc_ad` stays null. A new event cannot take a sort year from Raleigh. Reign lengths, Olympiad numbers, army numbers, and the day-counts of the battles in these chapters were not entered (N46, N101, N105). Dated statements written in this pass: 0.
- **Where an existing event was attached:** the passage narrates it. `persian-empire-falls-to-alexander` (p04024), `alexander-dies-empire-divided` (p04085–p04086), `battle-of-ipsus` (p04361 heading, p04365 narration only), `founding-of-rome` (p04397), `gauls-sack-rome` (p04408–p04409), `st-bartholomews-day-massacre` (p04243, the occasion of Coligny's death), and `wars-of-the-diadochi` (p04252, its first Raleigh account). No Lamian War event exists, and none was created. No siege-of-Rhodes event exists, and none was created. No event exists for the deaths of Demosthenes, Perdiccas, Antipater, Olympias, or Arrhidaeus and Eurydice, and none was created.
- **Options:**
  1. Leave the years unstored and these events as attached, as now.
  2. Name a figure that should be stored, or an existing event that should gain or lose a passage.
- **Recommendation:** option 1.

### N113. A duplicated Book II block sits inside Book IV, Chapter III (source corruption)

- **Why it matters:** The EarlyPrint XML itself repeats the end of Book II, Chapter I, §. V (the Laban and JEHOVAH text) and the whole of §. VI (the Abraham and Terah birth-order argument) inside Book IV, Chapter III, between §. IX's first paragraph and §. X. The misplaced block also holds the continuation of the Eumenes narrative, so §. IX is split around it: §. IX opens with the long Eumenes paragraph (p04141), the misplaced block follows (p04142–p04152), and the Eumenes narrative resumes inside it (p04152 tail, p04153–p04155). Signatures run continuously (494b → 495a → 495b → 496a → 496b → 497a), so it is in the print, not a transcription error. The stored modern files faithfully reproduce the XML: p04141 ends mid-sentence, spliced into the JEHOVAH and Laban tail; p04142 is wholly Laban; p04143–p04151 are wholly Abraham and Terah; p04152 opens with the Sarah and Rab. Solomon head, spliced mid-sentence into Eumenes battle text; p04153–p04155 are genuine §. IX Eumenes and Craterus narrative, filed under `book-4-part-1-chapter-3-section-6b.md` with a §. VI label. The genuine §. VI is `section-6.md` (p04120–p04126, the peace granted to Athens and the death of Demosthenes). No §. VI text is missing. The hand table attaches only genuine Eumenes text in p04141–p04155; p04142–p04151 carry no link. The same spliced text is in the downloads.
- **Options:**
  1. Leave the modern files faithful to the XML, with a note on the affected pages.
  2. Cut the duplicated Book II block out of the Book IV modern files and re-file the Eumenes continuation under §. IX (changes live passage content for p04141–p04155; the affected downloads are rebuilt; the original XML stays untouched). A separate small fix after Pass 21.
- **Recommendation:** option 2 — the block is a printer's error in the 1617 text, and a reading edition should not print the same Abraham argument twice. But it is an editorial excision, not a spelling modernization, so it is your call.
- **Ruling (Kevin, 2026-12-01):** Cut the duplicated block out of Book IV (option 2). A separate fix after Pass 21, on its own branch and PR: excise the duplicated Book II text from the Book IV modern files and re-file the Eumenes continuation under §. IX. The original XML stays untouched.

### N114. Chapter I of Book V was attached by hand, and the tribes go to the patriarchs

- **Why it matters:** This chapter is the first Punic War, with a long Sicilian history before it, and English and later-age comparisons. It prints most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/b5-ch1-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. 161 of the 206 passages carry at least one link. The forty-five without one are listed in `docs/raleigh-body-pass-log.md`. A passage that names a tribe is on the patriarch. Aetolians are `aetolus`. Phoenicians are `phoenix`. Gods are attached where printed, as in earlier passes: Neptune, Ceres, Proserpina, Pluto, Saturn, Venus. Hercules and Mars stay unattached (N33). A spelling that is already the title or a stored form of another record is not added as a name form.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, N71, N77, N83, N89, N94, N98, N102, and N109.

### N115. Men who share a name in these chapters

- **Why it matters:** Each was kept apart only where the passage says which one it means.
  - **Hannibal:** stored `hannibal` is the contents-table man of Book V Chapter II (Hannibal Barca). He is attached only where the passage names "the great Hannibal," fathered by Amilcar Barcas (p04664, p04666). Hannibal nephew of Amilcar of Himera is `hannibal-nephew-of-amilcar` (p04564). Hannibal son of Amilcar at Lilybaeum is `hannibal-son-of-amilcar-at-lilybaeum` (p04651). Annibal besieged in Agrigentum is `annibal-in-agrigentum` (p04614, the printed spelling). Plain Hannibal in p04470 ("Hannibals iudgement") and p04487 (three hundred thousand men into Sicily) was left unattached.
  - **Amilcar / Hamilcar:** Amilcar at Himera is `amilcar-at-himera`. Amilcar who compounded with Agathocles is `amilcar-with-agathocles`. Amilcar son of Gisco is `amilcar-son-of-gisco`. Amilcar against Timoleon is `amilcar-against-timoleon`. Amilcar who brought troops from Sicily to Adis is `amilcar-from-sicil`. Amilcar Barcas, father of the great Hannibal, is `amilcar-barcas`. Plain Amilcar in other passages was left unattached.
  - **Hanno:** Hanno against Agathocles is `hanno-against-agathocles`. Hanno at Agrigentum is `hanno-at-agrigentum`. Hanno in Africa at Adis is `hanno-in-africa`. Hanno the admiral against Lutatius is `hanno-the-admiral`.
  - **Hiero:** Hiero brother of Gelon is `hiero-i`. Hiero II, king in the first Punic War, is `hieron-ii`.
  - **Dionysius:** stored `dionysius` is the god Liber Pater. The tyrant of Syracuse is `dionysius-the-tyrant`. His son is `dionysius-the-younger`. The Dionysius named with Strabo and Pliny on p04511 was left unattached (the author, not the tyrant).
  - **Appius Claudius:** the decemvir stays `appius-claudius`. The blind Senator stays `appius-claudius-caecus`. The consul at Messana is `appius-claudius-caudex`.
  - **Xantippus:** stored `xantippus` is the father of Pericles. The Spartan who beat Regulus is `xantippus-the-spartan`.
  - **Scipio:** stored `scipio` is the contents-table man of Book V Chapter III. "the destruction thereof by Scipio" (p04483) and "Hannibal, in Liuie, spake vnto Scipio" (p04666) were left unattached.
  - **Philip:** Philip father of Alexander stays `philip-ii-of-macedon`. Philip the Macedonian against whom the Aetolians assisted Rome is `philip-v-of-macedon`. Philip the second of Spain stays `philip-king-of-spaine`.
  - **Other shared letters:** Cleander of Gela is `cleander-of-gela`, not stored `cleander`. Gorgias the orator is `gorgias-the-orator`, not stored `gorgias`. Hippocrates of Gela is `hippocrates-of-gela`. Thrasybulus brother of Gelon is `thrasibulus-brother-of-gelon`, not stored `thrasybulus`. Arete wife of Dion is `arete-wife-of-dion`, not stored `arete`. Andromachus of Tauromenium is `andromachus-of-tauromenium`. Python the Corinthian is `python-the-corinthian`, not `peithon`. Caecilius the consul is `l-caecilius`, not stored `caecilius` the historiographer. Claudius the consul at Drepanum is `m-claudius-the-consul`, not the emperor `claudius`. Junius the consul is `l-junius`, not stored `junius`. Paulus Aemylius the French historian on p04479 was left unattached; stored `paulus-aemylius` overthrew Perseus.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man.

### N116. Names that were not attached in these chapters

- **Why it matters:** Hercules and Mars stay unlinked (N33). God, the Lord, Fortune, and "Gods blessing" were not made people. Gaps were not filled. Groups were not split into invented individuals (Mamertines, Campanes, Aeacidae, Branchiadae, Gantois, and the like). Plain Hannibal, Scipio, Amilcar, and Hanno were left off where the passage does not say which man. The Dionysius of p04511 (with Strabo and Pliny) was left off. Paulus Aemylius the French historian (p04479) was left off. "Peter 〈◊ 〉" at the Azores (p04619) sits in a gap. "Sir Iohn 〈◊ 〉" at Fayal (p04647) sits in a gap. Nations, cities, rivers, and headings were not made people. Romans, Carthaginians, Athenians, and Syracusians as armies were not attached to a patriarch.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man.

### N117. No yeere of the World, and figures that have no new event

- **Why it matters:** No sentence in p04468–p04673 prints a yeere of the World. `year_am` was not stored. `year_bc_ad` stays null. A new event cannot take a sort year from Raleigh. Reign lengths, Olympiad numbers, army numbers, fleet counts, talents, and the calendar years 1378, 1380, 1588, 1589, 1590, 1596, and 1597 were not entered (N46, N101, N105, N112). Dated statements written in this pass: 0.
- **Where an existing event was attached:** the passage narrates it. `founding-of-carthage` (p04485, Dido and the ox-hide at Byrsa). No first-Punic-War event exists, and none was created. No battle-of-Mylae event exists, and none was created. No Regulus-in-Africa event exists, and none was created.
- **Options:**
  1. Leave the years unstored and these events as attached, as now.
  2. Name a figure that should be stored, or an existing event that should gain or lose a passage.
- **Recommendation:** option 1.

### N118. Chapter II of Book V was attached by hand, and the tribes go to the patriarchs

- **Why it matters:** This chapter is the mercenary war after the first Punic War, the estate of Greece down to Philip, the Illyrian war, and the Gallic war before Hannibal came into Italy. It prints most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/b5-ch2-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. 107 of the 122 passages carry at least one link. The fifteen without one are listed in `docs/raleigh-body-pass-log.md`. A passage that names a tribe is on the patriarch. Aetolians are `aetolus`. Romans, Carthaginians, Athenians, Syracusians, Achaeans and Achaians, Macedonians, Gauls and Gaules, Illyrians, Dardanians, Lacedaemonians and Spartans, Eleans, Messenians, Acarnanians, Epirots, Boeotians, Thessalians, Megarians, Corinthians, Argiues, Senones, Boij, Insubrians, Gessates, Cenomanni, Venetians, Britaines, Saxons, Latines, Campanes, Hetrurians, Samnites, Brutians, and the mercenaries and Africans as armies were not attached to a patriarch. Dardanians were not attached to `dardanus`. Gauls were not attached to `gomer`. Achaeans were not attached to `achaeus`. The kingdom called Macedon was not attached to `macedon-son-of-osiris`. Phoenice in Epirus (p04775, p04776), Helice (p04745), Orchomenus (p04755, p04766, p04767), Antigonia (p04775), and Virginia (p04784) are places. Patron and Patronage (p04750, p04753, p04759, p04760) are the English word, not stored `patron`. Occasion (p04676) is a personification. Hercules and Mars stay unattached (N33), including the Streights of Hercules and "a second Mars". Marsi (p04786) is not Mars. Marshall (p04789, "Marshall MONLVC") is not Mars. Christian is not Christ, except p04701, where "wonne vnto Christ" names him. p04695 and p04703 were not attached to `christ`. A spelling that is already the title or a stored form of another record is not added as a name form.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, N71, N77, N83, N89, N94, N98, N102, N109, and N114.

### N119. Men who share a name in this chapter

- **Why it matters:** Each was kept apart only where the passage says which one it means.
  - **Amilcar:** Amilcar in this chapter, including "the Great Amilcar" and the heading AMILCAR, is `amilcar-barcas`.
  - **Hanno:** Hanno the rival in Africa is `hanno-against-the-mercenaries`. "one Hanno" sent to Sardinia is `hanno-in-sardinia`. The commander the Sardinian companions hanged (p04727, "hang vp their Commander 〈◊ 〉") sits in a gap and was left unattached.
  - **Hannibal:** stored `hannibal` is attached only where the passage identifies the great Hannibal: p04692, p04730 ("Hannibal his renoumed sonne"), p04738 ("the Great Hannibal"), and the heading HANNIBAL on p04782. The Hannibal killed at Tunis is `hannibal-at-tunis` (p04717, p04721, p04722, p04723).
  - **Bostar:** Bostar the Governor murdered in Sardinia is `bostar-of-sardinia`, not `bostar` of Adis.
  - **Asdrubal:** Asdrubal and Asdruball in Spain are `asdrubal-in-spain`. The son-in-law who succeeded Amilcar (p04735, "〈◊ 〉 his sonne in law") sits in a gap. Only `amilcar-barcas` is attached there.
  - **Demetrius:** stored `demetrius` is Demetrius II (N110: table reign, son of Gonatas, father of Philip V). This chapter is his first Raleigh account row: p04740 ("his yong sonne Demetrius"), p04741, p04742 ("Demetrius, the sonne of this Antigonus", ten yeeres), p04743, p04750 ("Demetrius the Sonne of Antigonus Gonatas"), p04752, p04770, p04773, and p04774. p04773 prints "Dcmetrius King of Macedon", and that printed spelling was stored as a name form. The great Demetrius, son of the first Antigonus, stays `demetrius-son-of-antigonus`. Demetrius of Pharos, also printed Demetrius Pharius, is `demetrius-of-pharos`.
  - **Antigonus:** attached only where the passage says which. "Antigonus the elder" and "the first Antigonus" are stored `antigonus` (p04740, p04751). "Antigonus, the sonne of Demetrius", "Antigonus Gonatas", and the father of Demetrius II are `antigonus-gonatas` (p04740, p04750, p04752). Doson, printed both Antigonus and Doson, is `antigonus-doson`, and only on p04743, where the passage names him. Bare Antigonus was left unattached: p04741, p04742 ("this Antigonus"), p04746 (the epithet sits in a gap: "Antigonus 〈◊ 〉 King of Macedon"), p04747, p04749, and the Cleomenic war p04758–p04770. The early Aratus passages read as Gonatas. The Cleomenic war, and the Illyrian battle on p04770, read as Doson. That is a recommendation, not an attachment.
  - **Ptolemy:** `ptolemie-lagi` and `ptolemy-ceraunus` are attached on p04745, where the passage names them. `ptolemie-euergetes` is attached on p04746 and p04768, where the passage says Euergetes. Those two passages are his first Raleigh account row. His person file was not rewritten. Bare Ptolemy was left unattached: p04750 ("Ptolomie King of Aegypt"), p04758, p04761, p04762 ("King Ptolemie"), and p04766 ("Ptolemy the Aegyptian", "Ptolemie was slow"). Those read as Euergetes, because p04768 names Euergetes as the king who entertained Cleomenes. That is a recommendation, not an attachment. p04768's successor ("his sonne Ptolemie 〈◊ 〉") sits in a gap and was not attached to `ptolemy-philopator`. Philopater is attached only on p04770, to `ptolemy-philopator`.
  - **Philip:** Philip of Macedon and Philip the father of Alexander are `philip-ii-of-macedon`. Philip in the chapter heading, Philip son of the gapped father, the Philip of five descents who poisoned Aratus (p04761), and Philip on p04770 are `philip-v-of-macedon`.
  - **Cleomenes, Agis, Leonidas, Cleombrotus, Cleonymus:** Cleomenes son of Leonidas, also printed Cleomones, is `cleomenes-son-of-leonidas`, not stored `cleomenes`. Agis the reformer, strangled with his mother and grandmother, is `agis-the-reformer`, not the Heraclid `agis`. Leonidas the other king of Sparta is `leonidas-of-sparta`, not Leonidas of Thermopylae. Cleombrotus the late-made king is `cleombrotus-husband-of-agis` (title "Cleombrotus of Sparta"), not Cleombrotus at Leuctra. Cleonymus who oppressed the Phliasians is `cleonymus-of-phlius`, not stored `cleonymus`.
  - **Alexander:** Alexander the son of Pyrrhus the Epirote is `alexander-son-of-pyrrhus`, not `alexander-of-epirus`. "one Alexander" at Corinth is `alexander-of-corinth`. Alexander the Great stays `alexander-the-great`. Nicaea the Corinthian widow is `nicaea-of-corinth`, not stored `nicaea`. Gyges in Achaia is `gyges-of-achaia`, not the Lydian `gyges`.
  - **Roman consuls of this chapter:** C. Atilius of the Gallic war is `c-atilius-against-the-gaules`, not `c-atilius` the fleet consul and not Atilius Regulus. L. Caecilius slain when the Senones took the field is `l-caecilius-against-the-senones`. He is not `l-caecilius`, the Consul at Panormus (N115), and not `caecilius` the historiographer. The title "L. Caecilius" would have folded onto the Panormus consul, so the title is "L. Caecilius against the Senones". Furius with Flaminius is `furius-the-consul`, not `f-furius`. C. Fulvius in the Illyrian war is `fulvius-the-consul`. Fulvius the later consul with Manlius against the Gauls is `fulvius-against-the-gaules`. Manlius with that Fulvius is `manlius-against-the-gaules`, not `manlius-the-consul`. A. Posthumus is `posthumus-the-consul`, not Silvius Postumus. M. Claudius Marcellus is `m-claudius-marcellus`, not `m-claudius-the-consul` (Drepanum, N115) and not the emperor `claudius`. Cn. Cornelius Scipio is `cn-cornelius-scipio`, not stored `scipio`. "the two Scipio's" (p04794) were left unattached, and `cn-cornelius-scipio` was not used for the pair. Flaminius, including "C. Flaminius" where that is printed, is the existing generic `flaminius`. Cato (p04691) was left unattached.
  - **Later ages:** Francis Sforza is `francis-sforza`, not stored `francis`. "Francis the first" (p04789) is the existing Preface record `francis-i` (title "Francis the First"). A new record would have folded onto that title, so none was made, and the Preface description was not rewritten. He is not stored `francis` and not `francis-sforza`. Lodouick Sforza, also printed Lodowick Sforza, is `lodouick-sforza`, not stored `lodowicke`. Lewes the twelfth is `lewes-the-twelfth`, not `louis-vii` (title "Lewes"). Count Lodowick of Nassau is `count-lodowick-of-nassau`, not `count-maurice-of-nassau`. MONLVC is stored `monluc`.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge. The open cases are the bare Antigonus passages (Gonatas early, Doson in the Cleomenic war and on p04770), the bare Ptolemy passages (Euergetes), and whether `flaminius` should stay the generic record.
- **Recommendation:** option 1. A silent merge would attach a different man. Bare Antigonus and bare Ptolemy stay off until you name them.

### N120. Names that were not attached in this chapter

- **Why it matters:** Hercules and Mars stay unlinked (N33). God, the Lord, and Fortune were not made people. Gaps were not filled. The son-in-law in Spain (p04735), the name between Lysimachus and Pyrrhus (p04740, "Lysimachus, 〈◊ 〉, Pyrrhus"), Aratus's son (p04762, "his owne sonne"), Agis's mother and grandmother (p04753, named only by those words), the sea consul (p04777, "commanded by C. 〈◊ 〉"), Agron's wife (p04774, "〈◊ 〉, his wife"; Teuta is attached only where her name is printed), the Admiral (p04716, "the Admirall 〈◊ 〉"), the Ptolemy surname (p04768), the Antigonus epithet (p04746), the Sardinian commander who was hanged (p04727), the two Scipios (p04794), the Prince of Orange (p04696), the King of Arragon (p04694), the emperor who spoke of Phocas (p04713, "the Emperour 〈◊ 〉"), and "Monsieur the Duke of 〈◊ 〉, brother to the French King" (p04696) all sit in a gap or are unnamed. Groups were not split into invented individuals. Cato (p04691) was left off. Bare Antigonus and bare Ptolemy were left off (N119). Nations, cities, rivers, and headings were not made people.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man.

### N121. No yeere of the World, and figures that have no new event

- **Why it matters:** No sentence in p04674–p04795 prints a yeere of the World. The only "world" in the chapter is "that part of the world" (p04745). `year_am` was not stored. `year_bc_ad` stays null. Every new person has `sorting_year` null. A new event cannot take a sort year from Raleigh. Reign lengths, Olympiad numbers (including the one hundred and foure and twentieth Olympiad, p04745), army numbers, and the calendar year "in the yeere 1503" (p04789) were not entered (N46, N101, N105, N112, N117). "three and twentie yeeres" after the peace with Carthage (p04795) is not a yeere of the World. Dated statements written in this pass: 0.
- **Where an existing event was attached:** the passage narrates it. `gauls-sack-rome` is attached on p04783 ("when they tooke Rome, and burnt it"). It is not attached on p04795, where the city name sits in a gap ("taken the 〈◊ 〉 it selfe"). No second-Punic-War event was attached. No Trebia event and no Cannae event were attached. No new event was created.
- **Options:**
  1. Leave the years unstored and this event as attached, as now.
  2. Name a figure that should be stored, or an existing event that should gain or lose a passage.
- **Recommendation:** option 1.

### N122. Chapter III of Book V was attached by hand, and the tribes go to the patriarchs

- **Why it matters:** This chapter is the second Punic War, from Hannibal in Spain through Zama and the peace. It prints most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/b5-ch3-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. 227 of the 255 passages carry at least one link. The twenty-eight without one are listed in `docs/raleigh-body-pass-log.md`. There is no XML section n="7"; the printed §. VII heading sits inside section 6 as p04854. A passage that names a tribe is on the patriarch. Aetolians are `aetolus`. Romans, Carthaginians, Spaniards, Gauls and Gaules, Samnites, Campans, Lucans, Brutians, Ligurians, Numidians, Africans, Latines, and the other nations and armies as groups were not attached to a patriarch. Places in capitals were not made people. Hercules and Mars stay unattached (N33). A spelling that is already the title or a stored form of another record is not added as a name form.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, N71, N77, N83, N89, N94, N98, N102, N109, N114, and N118.

### N123. Men who share a name in this chapter

- **Why it matters:** Each was kept apart only where the passage says which one it means.
  - **Hannibal:** stored `hannibal` is the great Hannibal, son of Amilcar Barcas, throughout this chapter, including the headings HANNIBAL.
  - **Amilcar:** Amilcar and Barcas, and AMILCAR at Eryx, are `amilcar-barcas`.
  - **Hanno:** the old enemy of the Barchine house at Carthage, including the Aegates speech Raleigh ascribes to him, is `hanno-against-the-mercenaries`. Hanno left east of Iberus is `hanno-east-of-iberus`. Hanno son of Bomilcar at the Rhone is `hanno-son-of-bomilcar`. Hanno sent to the Lucans is `hanno-to-the-lucans`. Hanno in the Capua garrison is `hanno-in-capua`. Hanno of the Sardinian revolt is `hanno-of-the-sardinian-revolt`. Hanno with Epicides at Agrigentum is `hanno-with-epicides`. He is not `hanno-at-agrigentum` of the first war.
  - **Asdrubal:** the son-in-law who died in Spain before Saguntum, and the Iberus treaty, stay `asdrubal-in-spain`. Hannibal's brother, including ASDRVBAL the son of AMILCAR, is `asdrubal-brother-of-hannibal`. The cavalry commander at Cannae is `asdrubal-at-cannae`. Asdrubal son of Gisco, also printed Gesco, is `asdrubal-son-of-gisco`. Asdrubal the Kid, also printed Asdrubal Haedus, is `asdrubal-the-kid`. Stored `asdrubal` (the name-etymology record) was not used.
  - **Scipio:** stored `scipio` (contents table, title "Scipio", form "Scipio African") was not used for the body. The Consul wounded at Ticinum is `p-cornelius-scipio`. His brother sent into Spain is the pass-23 `cn-cornelius-scipio`. The son afterward surnamed Africanus, including P. CORNELIVS SCIPIO of the headings, is `scipio-africanus`. "the two Scipio's" as a pair were left unattached.
  - **Fabius:** Q. Fabius who offered peace or war at Carthage is `q-fabius`. The Dictator, QFABIVS, Q. Fabius Maximus, and the Shield, is `fabius-maximus`. Q. Fabius the son of that Consul is `q-fabius-the-son`. Fabius the Roman historian is `fabius-pictor`.
  - **Varro:** the Consul C. Terentius Varro is `c-terentius-varro`. Stored `varro` was not used. P. Quintilius Varus is `p-quintilius-varus`.
  - **Liuie:** the historian stays `livy`. The Consul at Metaurus, also printed Liuius, Linius, and M. Liuius, is `m-livius-the-consul`. The title is "Liuie the Consul" so it does not fold onto the historian.
  - **Aemilius / Paulus:** Aemilius against Demetrius Pharius is `aemilius-against-demetrius-pharius`. Paulus / Aemilius / L. Aemilius Paulus at Cannae is `paulus-the-consul`. He is not `paulus-aemylius` (Perseus) and not the Gallic-war `aemilius-the-consul`.
  - **Marcellus, Flaminius, Claudius Nero:** Marcellus is the pass-23 `m-claudius-marcellus`. Flaminius, including FLAMINIVS, is stored `flaminius`. C. Claudius Nero, in Spain and at Metaurus, is the stored `claudius-against-asdrubal`. Appius Claudius at Capua is `appius-claudius-at-capua`, not the decemvir.
  - **Mago:** Hannibal's brother is `mago-brother-of-hannibal`. Mago sent to Philip with Gisco and Bostar is `mago-sent-to-philip`. He is not `mago-the-ambassador` of Pyrrhus's time.
  - **Hiero / Hieronymus / Hippocrates:** Hiero and Hieron are `hieron-ii`. Hieronymus of Syracuse is `hieronymus-of-syracuse`, not `hieronymus-aegyptius`. Hippocrates with Epicides is `hippocrates-of-syracuse`, not the physician.
  - **Philip:** Philip King of Macedon in this chapter is `philip-v-of-macedon`.
  - **Cato:** "the elder Cato" (p04888) is the existing `cato`.
  - **Later ages:** Henrie the second of France is `henry-ii`. Don Iohn is `don-iohn`, not stored `john`. Philip, the second, of Spaine is `philip-king-of-spaine`. Sir Francis Bacon is the existing `francis-bacon`. Captaine Gam and King Henrie the fift are `captaine-gam` and `henry-the-fifth`. Marshall Monluc is stored `monluc`.
  - **Five HAND_NEW titles already had records:** `appian`, `archimedes`, `francis-bacon`, `gentius`, `philinus`. No new file was written for those five. The passages are on the stored records.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge.
- **Recommendation:** option 1. A silent merge would attach a different man.

### N124. Names that were not attached in this chapter

- **Why it matters:** Hercules and Mars stay unlinked (N33). God, the Lord, and Fortune were not made people. Gaps were not filled. Hannibal's brother left in Spain on p04813 sits in a gap. The old Consuls on p04857 ("〈◊ 〉 and Atilius") leave Seruilius in a gap. The Dictator on p04880 ("M. 〈◊ 〉") is unnamed there; `m-junius-the-dictator` is attached only where M. Iunius is printed. "the two Scipio's" as a pair were left off. Groups were not split into invented individuals. Nations, cities, rivers, and headings were not made people. Twenty-eight passages have no link: p04811, p04815, p04816, p04872, p04909, p04919, p04942, p04959, p04991–p04996, p04998–p05001, p05003–p05011, p05021. Several of those are headings or the duels digression in §. XVII †. II–III.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man.

### N125. No yeere of the World, and figures that have no new event

- **Why it matters:** No sentence in p04796–p05050 prints a yeere of the World. `year_am` was not stored. `year_bc_ad` stays null. Every new person has `sorting_year` null. Reign lengths, army numbers, the eight months of Saguntum, and Hannibal's age of about six and twenty, or nine yeeres at the altar, were not entered (N46, N101, N105, N112, N117, N121). Dated statements written in this pass: 0.
- **Where an existing event was attached:** the passage narrates it. `second-punic-war` is attached on p04796 (the chapter heading) and p04813 ("So began the second Punick Warre"). `gauls-sack-rome` is attached on p04842 ("since Rome itselfe was taken"). No Trebia event, Trasimene event, Cannae event, Metaurus event, or Zama event exists, and none was invented.
- **Options:**
  1. Leave the years unstored and these events as attached, as now.
  2. Name a figure that should be stored, or an existing event that should gain or lose a passage.
- **Recommendation:** option 1.

### N126. Chapters IIII and V of Book V were attached by hand, and the tribes go to the patriarchs

- **Why it matters:** Chapter IIII is Philip's first acts and his war with the Romans (p05051–p05159). Chapter V is the wars of the Romans with Antiochus the great (p05160–p05263). Raleigh prints most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/b5-ch4-5-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. 208 of the 213 passages carry at least one link. The five without one are p05145, p05148, p05206, p05208, and p05232. A passage that names a tribe is on the patriarch. Aetolians, Aetolian, and the printed Actolians are `aetolus`. Romans, Achaeans and Achoeans, Rhodians, Carthaginians, Gauls and Gaules, Spaniards, Ligurians, Thracians, Athenians, Argiues, Lacedaemonians, Asiatiques, GalloGreekes and Gallogreekes, Celtiberians, West-Indians, Barchines, Boijans, Magnetians, Euboeans, Boeotians, Athamanians and Athemans, Acarnanians, Phocians, Locrians, Corinthians, Ciani, Greekes, Cretians, Insubrians, Latines, Africans, Parthians, Bactrians, Amphilochians, Aperantians, Dolopians, Illyrians, Ambracians, Macedonians as a people, Barbarians, Galatians, the Tectosagae, Abydeni, Prinasstans, and the Turkes were not attached to a patriarch. "the Macedonian" where the passage means Philip is on `philip-v-of-macedon`. Places in capitals, including Cynoscephalae, Lysimachia, Daphne, Demetrias, Magnesia, and Taurus, were not made people. Hercules, Mars, God, the Lord, Fortune, the Diuell, and the Mother of the gods stay unattached (N33). Iupiter, where Scipio gives thanks, is stored `jupiter`. Apollo and Minerua are the stored records. Sangus, the demi-god of the inscription SEMONI SANGO, is a new person. A spelling that is already the title or a stored form of another record is not added as a name form.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, N71, N77, N83, N89, N94, N98, N102, N109, N114, N118, and N122.

### N127. Men who share a name in these chapters

- **Why it matters:** Each was kept apart only where the passage says which one it means.
  - **Philip:** Philip of this narrative, including the chapter heading and "Philip of Macedon" where that phrase is the king of this war, is `philip-v-of-macedon`. The spelling "Philip of Macedon" stays on `philip-ii-of-macedon`, so the passage is attached and the form is not copied. "Philip and Alexander" and "Philip his Father" are `philip-ii-of-macedon` and `alexander-the-great`. The elder son of the unnamed Arcadian in p05224 is `philip-the-arcadian`. "Philip a man of small regard" among the Parthians is `philip-of-the-parthians`.
  - **Alexander:** Alexander the Great, including "the Great Alexander" and the fight with Darius, is `alexander-the-great`. Alexander the Aetolian is `alexander-the-aetolian`. The younger Arcadian son in p05224 is `alexander-the-arcadian`. The captain of the guard is `alexander-captain-of-the-guard`.
  - **Antiochus:** ANTIOCHVS, Antiochus the great, and the king of this war are `antiochus-the-great`. Antiochus Soter is `antiochus-i-soter`. Antiockus Theos and "the second Antiochus" are `antiochus-the-second`. Hierax is `antiochus-hierax`. Yong Antiochus, the king's son who died during the treaty, is `yong-antiochus-son-of-the-king`. Bare Antiochus in the Seleucid genealogy of p05168 is shared by Hierax and the great, with the distinguishing phrases also attached. The line-break "Antio hus" was not attached.
  - **Seleucus:** Seleucus the first, Nicator, Nicanor, and the Seleucus who beat Lysimachus are `seleucus-nicanor`. Callinicus, Calinicus, and Callinicas are `seleucus-callinicus`. Seleucus Ceraunus is `seleucus-ceraunus`. "his sonne Seleucus", "Your sonne SELEVCVS", the son given Lysimachia, and the son at Magnesia are `seleucus-son-of-antiochus`. Bare Seleucus in p05168 is shared by Callinicus and Seleucus the third.
  - **Ptolemy:** The race of PTOLEMIE, Ptolemie the first, and Piolemie the sonne of Lagi are `ptolemie-lagi`. Ptolemie Ceraunus is attached only on the full phrase, to `ptolemy-ceraunus`. Philadelphus is `ptolemy-philadelphus`. Euergetes and EVERGETES are `ptolemie-euergetes`. PHILOPATOR is `ptolemy-philopator`. Epiphanes, the child after Philopator's death, the king who was too young, and the son-in-law, are `ptolemie-epiphanes`. Those passages are his first Raleigh account row. His person file was not rewritten. Bare Ptolemy, where the surname is not printed, was left off (p05074, p05107, p05137, p05158, p05173, p05178). The Ptolemy restored by Gabinius is `ptolemie-restored-by-gabinius`, not Epiphanes. The companion of Apelles is `ptolemie-companion-of-apelles`. The plural Ptolemies were left off.
  - **Antigonus:** Bare Antigonus was left off even where the narrative reads as Doson. Antigonus Doson is attached only where Doson is printed. "Antigonus the first" and the great Antigonus slain at Ipsus are stored `antigonus`. Antigonus Gonatas, including the quadrireme of that name, is `antigonus-gonatas`.
  - **Scipio:** Stored `scipio` (contents, title "Scipio") was not used for the body. Bare Scipio after Zama, Scipio in the Spanish war, "Scipio the African", "P. Scipio the African", "P. Africanus", "the African", "P Scipio" with no period, and the printed "P. Scipto" and "Scipto" are `scipio-africanus`. The form "Africanus" stays on `julius-africanus`, so that one word was not used as a surface. "P. Cornelius Scipio Nasica" and the "P. Scipio" sent against the Boijans (p05226) are `p-cornelius-scipio-nasica`, not Africanus and not the father. L. Cornelius Scipio, Lucius, L. Scipio, Asiaticus, and The Asiatique are `l-cornelius-scipio-the-asiatique`, the brother, not the father `p-cornelius-scipio` and not `cn-cornelius-scipio`. The plural "Scipio's", SCIPIOES, and Scipioes attach both brothers. The father's record was not used for this pair.
  - **Gracchus:** Bare Gracchus, the gentleman who rode to Philip (p05238), was left off. He is not `t-sempronius-gracchus` and not `gracchus-of-junonia`. The printed "Tiberius Graccbus" is `tiberius-graccbus`. C. Gracchus is `c-gracchus`, not the Junonia record. Cornelia, daughter of Scipio the African, is `cornelia-mother-of-the-gracchi`. The other son is not named. "the Gracchi" as a plural was not attached to one son.
  - **Ariarathes:** The narrative king, and "King Ariarathes the Cappadocian" the father-in-law of Antiochus, are `ariarathes-of-cappadocia`. Stored `ariarathes` is the man Perdiccas crucified and was not used. "〈◊ 〉 the Cappadocian" (p05259) was not filled.
  - **Aemylius and Manlius and Fuluius:** L. Aemylius Regillus the admiral is `l-aemylius-regillus`, not `aemilius-the-consul`, not `paulus-aemylius`, and not `m-aemylius-the-ambassador`. M. Aemylius, guard of the camp at Magnesia, is `m-aemylius-of-the-campe`. Cn. Manlius Volso is `cn-manlius-volso`. The form "Manlius" stays on `manlius-the-consul`. M. Fuluius the Consul, also printed FVLVIVS and MARC. FVLVIVS, is `m-fuluius-the-consul`. The form "Fuluius" stays on `fulvius-against-the-gaules`.
  - **Cato, Marcellus, Seruilius:** M. PORCIVS CATO, M. Porcius Cato, M. Cato, and Cato are stored `cato` (title Marcus Portius Cato). M. Cato the Vtican, the great-grandchild, is `m-cato-the-vtican`. M. Claudius Marcellus the later ambassador is `m-claudius-marcellus-the-ambassador`. The man who fought Hannibal is already dead in the narrative, so this ambassador was not folded onto him. C. Seruilius the ambassador is `c-seruilius-the-ambassador`, not `c-servilius` and not `cn-servilius`.
  - **Other shared names:** Thoas the Aetolian is `thoas-the-aetolian`, not the Lemnian `thoas` and not `thoas-at-troy`. Nicander the Aetolian ambassador is `nicander-the-aetolian`, not Nicander son of Charillus. Phameas is not Phaneas. Dion with Tacitus, Suetonius, and Seneca is `dion-the-historian`, not Dion of Syracuse. Zeno, Philip's lieutenant, is `zeno-of-philip`, not the earlier `zeno`. Apollonius, whose flight took the victory from Hannibal, is `apollonius-with-hannibal`. The courtier named with Hannibal sits in a gap and was not filled onto him. Hermes of the books is `hermes-of-the-bookes`, because the form "Hermes" is already on `siphoas`. Eumenes King of Pergamus who beat Hierax is `eumenes-of-pergamum`. King Eumenes the son of Attalus is `eumenes-son-of-attalus`. The diadoch stays `eumenes`. Attalus the father is `attalus-of-pergamum`. Attalus the brother of Eumenes is `attalus-brother-of-eumenes`. The two Agesipolis are `agesipolis-the-boy` and `agesipolis-son-of-cleombrotus`. The uncle Cleomenes is `cleomenes-uncle-of-agesipolis`, not `cleomenes-son-of-leonidas`. Both Arati are attached where the passage says father and son. T. Quintius, TITVS, Flaminius, and T. QVINTIVS FLAMINIVS are `t-quintius`, not the emperor. L. Quintius the admiral is `l-quintius`. Liuie the historian is `livy`. C. Liuius the admiral is `c-livius-the-admiral`, not the historian and not `m-livius-the-consul`. C. Laelius the consul with L. Scipio is stored `c-laelius`. Amilcar "as already shewed" in Gaul is `amilcar-in-gaul`, not Barcas. Hanno the enemy of the Barchine house is `hanno-against-the-mercenaries`. Barchine and Barchines were not attached to Amilcar. Hannibal's brother Mago is `mago-brother-of-hannibal`. Printed Honnibal is `hannibal`. Pyrrhus at Ambracia is stored `pyrrhus`, not `pyrrhus-son-of-achilles`. Lepidus sent to Egypt is `lepidus-sent-to-egypt`, not the triumvir. Pythagoras son-in-law of Nabis is `pythagoras-son-in-law-of-nabis`, not the philosopher. Lysias the ambassador is `lysias-of-antiochus`, not Judas's opponent. Demetrius the younger son and hostage is `demetrius-son-of-philip`. Printed lolaus is `iolaus-companion-of-hercules`, not stored `iolaus`. Iosephus a Iew who farmed the tributes is `iosephus-the-jew`, not the historian. Aristaeus employed by Philadelphus is `aristaeus-of-philadelphus`, not the writer older than Homer. Eleazar the high priest is `eleazar-the-high-priest`. Iesus the sonne of Sirach is `son-of-sirach`. Christ already owns the spelling Iesus, so the form was not copied, and Christ was not attached there. Simon Magus and "To Simon the holy God" are `simon-magus`. SIMONI DEO SANCTO and SIMONI are stored `simoni`, from the contents line, and were not folded onto Simon Magus. Sangus is the dedicatee SEMONI SANGO. Sylla is the new person `sylla`. The Generations event `sulla-dictatorship` was not attached. Tullie is `cicero`. Sandrocottus was not folded onto `chandragupta-maurya`. Porus who wrote to Augustus is `porus-ambassador-to-augustus`, not Porus beyond the Hydaspes. Arsinoe the sister of Philadelphus is `arsinoe-sister-of-philadelphus`, not stored `arsinoe`.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge. The open cases are bare Antigonus (Doson where the name Doson is not printed), bare Ptolemy before the surname, the unattached Gracchus of p05238, and the gapped Cappadocian of p05259.
- **Recommendation:** option 1. A silent merge would attach a different man.

### N128. Names that were not attached in these chapters

- **Why it matters:** Hercules, Mars, God, the Lord, Fortune, the Diuell, and the Mother of the gods stay unlinked (N33, N126). Gaps were not filled. The daughter married to the king of Cyrene, the high priest in one sentence, the captain who was father of Achaeus, the word after Apaturius, the Protector in one sentence, the "M. 〈◊ 〉" who may have been one of the three ambassadors, Eumenes's other brother, the two sons sent to Sardes, the son left at Daphne, the cognomen after one "L." and after "P. Cornelius Scipio the 〈◊ 〉", the Indian who showed Alexander the ox-hide, the captain Hannibal placed second, Hannibal's unnamed father at the altar, the boy of the royal stock, the gapped Roman propraetor in p05225, the courtier named with Hannibal, Africanus's unnamed prisoner son, the gapped captains and "King 〈◊ 〉", the Sardes custodian, and "〈◊ 〉 the Cappadocian" (p05259) all sit in a gap or are unnamed. Bare Antigonus was left off where Doson is not printed. Bare Ptolemy was left off where the surname is not printed. Asdrubal and Mago on p05125 were left off because the passage does not say which. Cleombrotus was left off. Bare Gracchus on p05238 was left off. The other son of Cornelia, and "the Gracchi" as a plural, were left off. Groups were not split into invented individuals. Nations, cities, rivers, and headings were not made people. Five passages have no link: p05145, p05148, p05206, p05208, p05232.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man.

### N129. No yeere of the World, and figures that have no new event

- **Why it matters:** No sentence in p05051–p05263 prints a yeere of the World. `year_am` was not stored. `year_bc_ad` stays null. Every new person has `sorting_year` null. Reign lengths, ages (including fourscore and six, four years after, and the seventeenth year of Scipio's life), army numbers, fleets, truces, tribute years, and Olympiad marks, if any, were not entered (N46, N101, N105, N112, N117, N121, N125). Dated statements written in this pass: 0.
- **Where an existing event was attached:** the passage prints Punick or Punicke. `second-punic-war` is attached on p05077, p05081, p05128, p05184, p05205, p05226, p05262, and p05263. "the first and second Punick Warres" attaches that event only. There is no first-Punic event, and the Generations `punic-wars` event was not used. The Numantian Warre, Magnesia, and the ciuill warres were not made events. "the warre of Perseus" attaches `perseus-of-macedon`, not a new event. Sylla is a person. `sulla-dictatorship` was not attached. No new event was created.
- **Options:**
  1. Leave the years unstored and this event as attached, as now.
  2. Name a figure that should be stored, or an existing event that should gain or lose a passage.
- **Recommendation:** option 1.

### N130. Chapter VI of Book V was attached by hand, and the tribes go to the patriarchs

- **Why it matters:** Chapter VI is the second Macedonian War (p05264–p05386), the last chapter of Book V, Part I. Raleigh prints most cities, rivers, and mountains in capitals. The automatic linker would have made people of places and headings. So `scripts/raleigh/b5-ch6-attach.mjs` names each person or event on each passage by hand. Names not in that table are not attached. 111 of the 123 passages carry at least one link. The twelve without one are p05264, p05272, p05279, p05281, p05282, p05309, p05338, p05380, p05382, p05383, p05385, and p05386. A passage that names a tribe is on the patriarch. Aetolians are `aetolus`. Romans, Achaeans and Achaeins and Achaians, Rhodians, Carthaginians, Gaules, Spaniards, Ligurians, Thracians, Athenians, Lacedaemonians, Messenians, Boeotians, Dardanians, Bastarnae, Illyrians, Epirots, Alabanders, Cretians, Thessalians, Macedonians as a people, Barbarians, and the Turkes were not attached to a patriarch. "the Macedonian" where the passage means Philip is on `philip-v-of-macedon`; where it means Perseus it is on `perseus-of-macedon`. Places in capitals, including Aenus, Maronea, Tempe, Pydna, Delphi, and Samothrace, were not made people. Hercules, Mars, God, the Lord, Fortune, and Death stay unattached (N33). Iupiter, Apollo, Minerua, Aesculapius, and Bellona are stored records. A spelling that is already the title or a stored form of another record is not added as a name form.
- **Options:**
  1. Leave the tribes on the patriarchs, as now.
  2. Make a separate record for each tribe, and move the land passages there.
- **Recommendation:** option 1. It matches N59, N65, N71, N77, N83, N89, N94, N98, N102, N109, N114, N118, N122, and N126.

### N131. Men who share a name in this chapter

- **Why it matters:** Each was kept apart only where the passage says which one it means.
  - **Philip:** Philip of this narrative, including "Philip of Macedon" where that phrase is the king of this war, is `philip-v-of-macedon`. The spelling "Philip of Macedon" stays on `philip-ii-of-macedon`, so the passage is attached and the form is not copied. Philip the elder son of Perseus, only by adoption his son and his brother by nature, is `philip-son-of-perseus`. Philip son of Charles the fift is `philip-king-of-spaine`.
  - **Demetrius:** The younger son of Philip, hostage and later slain, is `demetrius-son-of-philip`. Demetrius Soter, son of Antiochus the Great, is `demetrius-soter`. Demetrius the father of Antigonus Gonatas is `demetrius-son-of-antigonus`.
  - **Antiochus:** ANTIOCHVS the Great, and the king of the former war, are `antiochus-the-great`. ANTIOCHVS, Antiochus Epiphanes, and the Syrian who invaded Aegypt are `antiochus-iv-epiphanes`. Bare Antiochus in p05324 is attached to both, because the passage names the Great in the historical list and Epiphanes as the addressee.
  - **Ptolemy:** Epiphanes, including the father of Philometor and the king who was too young, is `ptolemie-epiphanes`. Ptolemie Philometor is `ptolemie-philometor`. Physcon and Phiscon are `ptolemie-physcon`. Bare Ptolemy, where the surname is not printed, was left off (p05316, p05357, p05362, p05365).
  - **Antigonus:** Antigonus the sonne of Demetrius is `antigonus-gonatas`. King Antigonus the Tutor is `antigonus-doson`. The cousin of Philip, later slain by Perseus, is `antigonus-cousin-of-philip`. The messenger to the Bastarnae is `antigonus-the-messenger`. The first Antigonus, named with Alexander among men who would be thought gods, is stored `antigonus`.
  - **Scipio:** SCIPIO in the heading of §. II, "the African", and the two Scipioes of the previous chapter, are `scipio-africanus` and, for the plural, also `l-cornelius-scipio-the-asiatique`. Scipio Aemylianus, son of Paulus, is `scipio-aemylianus`. Bare Scipio who brake with the Consul before Pydna is `p-cornelius-scipio-nasica`. The father's record was not used.
  - **Apelles and Philocles:** The counsellor left by Doson stays `apelles`. The ambassador who brought the forged letter is `apelles-the-ambassador`. Philocles the captain already stored is the same king's man and was reused.
  - **Cassander:** The diadoch stays `cassander`. Cassander of Maronea, poisoned by the way, is `cassander-of-maronea`.
  - **Appius Claudius:** App. Claudius the ambassador to the Achaeans is `app-claudius-the-ambassador`. Ap. Claudius sent into Illyria is `ap-claudius-in-illyria`. Neither is the decemvir, Caecus, or Caudex.
  - **Licinius, Lucretius, Hostilius:** Licinius the Consul against Perseus is `licinius-the-consul`, not the colleague of Scipio. C. Licinius his brother is `c-licinius`. M. Lucretius the Admiral's brother is `m-lucretius`. Lucretius the Admiral is `lucretius-the-admiral`, not the poet. Hostilius the Consul, also printed Hostilins, is `hostilius`, not Tullus Hostilius. A. Hostilius the ambassador with Popilius is `a-hostilius-the-ambassador`.
  - **Other shared names:** Dinocrates of Messene is not the lieutenant toward Thessalonica. Leontius the later emperor is not the captain of the targettiers. Euander of Perseus is not Euander in Virgil. Pantauchus the ambassador is not the lieutenant of Demetrius. Harpalus the ambassador is not the Treasurer. Iason the priest is not Iason of Pheres. Menelaus the priest is not Menelaus of Troy. Lysimachus brother of Menelaus is not the diadoch. Sostratus of Jerusalem is not Sostratus who served Pyrrhus. Xenon the Achaean is not Xenon of Hermione. Nicomedes son of Prusias is not Nicomedes who set the Gauls on Antiochus Soter. Pharnaces neighbor of Eumenes is not Pharnaces who married Atossa. The two Mithridates of this chapter are `mithridates-neighbor-of-eumenes` and `mithridates-of-the-later-war`. Nicanor slain by Iudas is not the other Nicanors. Arius King of the Spartans is not the stored Arius. Simon of Beniamin is not Simon Maccabeus and not Simon Magus. Q. Fabius Maximus son of Paulus is not Q. Fabius the ambassador at Carthage. Lord Cromwell is not Oliver Cromwell. Maximus who murdered Valentinian is not the British Maximus. Anastasius vassall of Philippicus is not Anastasius slain with lightning. Theodosius who made Anastasius priest is not Theodosius of the Olympian games. C. Sulpicius Gallus is not P. Sulpicius. Sulpitius the historian is not P. Sulpicius. Varro who lost Cannae is `c-terentius-varro`. Asdrubal father-in-law of Syphax is `asdrubal-son-of-gisco`. Eumenes of this war is `eumenes-son-of-attalus`. Attalus the brother is `attalus-brother-of-eumenes`; Attalus the father who helped against Philip is `attalus-of-pergamum`. T. Quintius Flaminius stays `t-quintius`. L. Aemylius Paulus stays `paulus-aemylius`. M. Cato is stored `cato`. King Edward with Roger Mortimer is not the stored King Edward who was in prison with King Richard.
- **Options:**
  1. Leave these as they are.
  2. Name a passage that should move to another record, or two records that should merge. The open cases are bare Ptolemy, the two Antiochus in p05324, and bare Scipio at Pydna.
- **Recommendation:** option 1. A silent merge would attach a different man.

### N132. Names that were not attached in this chapter

- **Why it matters:** Hercules, Mars, God, the Lord, Fortune, and Death stay unlinked (N33, N130). Gaps were not filled. The first king of Aenus and Maronea sits in a gap in p05269. Henry the 〈◊ 〉 was not attached. The gapped Hannibal and Flaminius at the start of p05276, the gapped African in p05277, the gapped souldiour who slew Mauritius, the gapped Cappadocian in p05310, and other gapped captains and kings were not filled. Bare Ptolemy was left off where the surname is not printed. Bare Iustine in p05278 names two emperors with one spelling and was left off. Bare L. Aemylius in the list with Coriolanus was left off. Nations, cities, rivers, and headings were not made people. "her Majestie" and "his Maiestie" are not printed names. Twelve passages have no link: p05264, p05272, p05279, p05281, p05282, p05309, p05338, p05380, p05382, p05383, p05385, p05386.
- **Options:**
  1. Leave these unattached, as now.
  2. Name the man for a passage, and it will be attached.
- **Recommendation:** option 1, unless you know the man.

### N133. No yeere of the World, and figures that have no new event

- **Why it matters:** No sentence in p05264–p05386 prints a yeere of the World. `year_am` was not stored. `year_bc_ad` stays null. Every new person has `sorting_year` null. Reign lengths, ages (including Philopoemen at seuentie, Perseus at thirty, Demetrius yonger by fiue yeeres, Philip about two and forty yeeres), army numbers, fleets, truces, tribute, the Eclipse of the Moone, and Olympiad marks, if any, were not entered (N46, N101, N105, N112, N117, N121, N125, N129). Dated statements written in this pass: 0.
- **Where an existing event was attached:** none. No sentence prints Punick or Punicke. The second Macedonian Warre was not stored as a new event. Pydna, the sack of Epirus, and the war of Antiochus on Aegypt were not made events.
- **Options:**
  1. Leave the years unstored and no new event, as now.
  2. Name a figure that should be stored, or an existing event that should gain a passage.
- **Recommendation:** option 1.

## O. Dynasty of Slaves (BLK SHP Scott, 2026)

Source: BLK SHP Scott, *Dynasty of Slaves: Uncovering the Archeological Record of Israel in Egypt* (BLK SHP Publishing, 2026; Kindle Direct Publishing). eBook ISBN 979-8-9960110-3-2; softcover 979-8-9960110-0-1; hardcover 979-8-9960110-2-5; audiobook 979-8-9960110-1-8. © the author, all rights reserved. The dated statements are in `data/dynasty-of-slaves-dates-extract.md`. The chronology `dynasty-of-slaves` is display only. It does not set a sort year. Citations are chapter and section. The edition has no printed page numbers.

### O1. The author's name — ruled 2026-11-11

- **Ruling (Kevin, 2026-11-11):** “BLK SHP Scott is the Pen name and should remain the identifier. A footnote as necessary should point to Scott Magdalein.”
- **Applied:** The source record keeps BLK SHP Scott as the author, as printed. Its note says BLK SHP Scott is the pen name of Scott Magdalein. Citations keep the printed form.

### O2. Modern writers were not made people

- **Why it matters:** The book cites living and recent scholars, excavators, and authors. They are not ancient people, so they have no person records. The names read in this pass: Nadine Moeller, Manfred Bietak, van der Veen, Gorg, Charles F. Aling, Douglas Petrovich, Bryant G. Wood, Andrew E. Steinmann, Edwin R. Thiele, Titus Kennedy, David P. Livingston, John J. Bimson, James K. Hoffmeier, Scott Stripling, Jack Finegan, Charles H. Dyer, William C. Hayes, Percy E. Newberry, Michela Schiff Giorgini, W. Vivian Davies, Donald B. Redford, Kim Ryholt, Barbara Cifola, Joyce Tyldesley, Betsy M. Bryan, Eric H. Cline, David O'Connor, Kenneth A. Kitchen, Amihai Mazar, David Merling, Timothy Mahoney. John Beasley Greene appears only as the photographer on a picture credit. Jordi is named in the dedication. The Davids in this book are David P. Livingston, David O'Connor, and David Merling.
- **Options:**
  1. Leave modern writers off the person list, as now.
  2. Name one who should have a record, and the role that makes that person historical for this site.
- **Recommendation:** option 1. A cited author is not a person in the chronology.

### O3. Sites and episodes with no sort year were not made events

- **Why it matters:** A new event needs a sort year, and this chronology cannot set one. These places and episodes stay in his notes on existing records, or only in the extract: Beni Hasan as its own event, Tell el-Dab'a and Avaris, Soleb, Serabit el-Khadim, Kurgus and Hagar el-Merwa, the Year 9 campaign, an Ephraimite breakout as its own event, a slaughter of 1526 distinct from `moses-birth`, the Memphis Stele, the Dream Stele, the Ipuwer Papyrus, Berlin pedestal 21687, the Brooklyn Papyrus, and the Tell Edfu silos. A Proto-Sinaitic reading he calls potentially Manasseh and Moses was left as his view and was not stored as an identification.
- **Options:**
  1. Leave these without a new event or place, as now.
  2. Name an existing event or place that should receive one of them, or approve a new record that already has a tier 1–4 year.
- **Recommendation:** option 1. A site with no sort year stays off the timeline.

### O4. This chronology is not a provisional tier — ruled 2026-11-12

- **Ruling (Kevin, 2026-11-12, see O13):** “Create a Conventional dating tier (add BLK SHP Scott). Do not include the dates in the front page timeline. Do not sort by these dates.” This answers O4 with option 1: `dynasty-of-slaves` stays display only and is never a provisional tier.
- **Applied:** It also no longer gives a standby placement. The five people who had a standby year printed only by this book (`abisha`, `amenmose`, `khnumhotep-ii`, `merneptah`, `ramesses-ii`) are now fully undated on the timeline. Their dates still show on their pages, in the Conventional dating block.
- **Earlier question, kept for the record:** People this import creates have `sorting_year` null. Where he printed a year, standby could show it. Option 1 was to keep `dynasty-of-slaves` display only; option 2 was a provisional tier for records only this book dates.

### O5. Deities were not made people

- **Why it matters:** He names gods in the narrative. They have no person records: Ra, Hapi, Heqet (he also spells Heket), Amun and Amun-Ra, Osiris, Sobek, Nut, Khepri, Apis, Hathor, Nannar, Ptah, and Ma'at. The same choice as N7.
- **Options:**
  1. Leave the gods off the person list, as now.
  2. Name one that should be a person.
- **Recommendation:** option 1.

### O6. Identifications he makes stay on separate records

- **Why it matters:** He treats some names as the same person. Each pair stays on its own record, with a note that the identification is his.
  - Amenmose is `amenmose`. Moses is `moses`.
  - Salatis, Salitis, and Saites stay on `salitis`. Joseph stays `joseph`. Shallit is a title.
  - Bnon stays `bnon`. Benjamin stays `benjamin`. Beon stays `beon`. He says Bnon is sometimes written Beon. The two records stay separate.
  - Abisha is `abisha`. Abraham is `abraham`. The 1876 BC arrival is on `abraham-enters-canaan` and on `abraham`'s reign slot. His birth year is unchanged.
  - The king he spells Apepi is on `apophis-i`. `apophis-iii` was left alone.
  - Queen Ahmose, also called Princess Ahmose in the introduction, is `queen-ahmose`. `ahmose-i` was left alone. Ahmose son of Ebana is `ahmose-son-of-ebana`.
  - Chenephres is `chenephres`. Thutmose III is `thutmose-iii`.
  - The Cushite wife in Numbers 12 is unnamed. She stays off Zipporah and off Tharbis.
  - Reuel and Jethro are both on `jethro`.
  - Ramesses II is the new record `ramesses-ii`. The four older Ramesses records say they are not Rameses II.
  - He spells Potiphar. That name is on `putiphar`. The wife is unnamed. Saris is a title.
  - Zaphnath-Paaneah is a title.
  - He spells Joshua. That name is on `iosua`. The 1210 BC figure is on `fall-of-jericho`.
  - Gershom, Eliezer, Zimran, and Jokshan have no father link, so no standby year is taken from a parent.
- **Options:**
  1. Keep these records apart, as now.
  2. Name a fold, and the records that should receive it. Say if Apepi should be `apophis-iii` instead of `apophis-i`.
- **Recommendation:** option 1. His theory stays in the note.

### O7. Shiphrah, Puah, and Rekhmire

- **Why it matters:** He names Shiphrah once, as a name on the Brooklyn Papyrus and as the midwife of Exodus 1:15. Puah is not named. `sephora-midwife` is Raleigh's Sephora, kept apart from Zipporah (N43). Shiphrah has no new record and is not on `sephora-midwife`. Rekhmire appears only in a picture filename.
- **Options:**
  1. Leave Shiphrah, Puah, and Rekhmire without a new record, as now.
  2. Approve a Shiphrah record, or say she should be `sephora-midwife`.
- **Recommendation:** option 1. One papyrus name, and a filename, do not create or merge a person.

### O8. Years that are titles of modern books

- **Why it matters:** The appendix prints three dates that are book titles: Aling “to 1000 BC”, Ryholt “c. 1800–1550 BC”, and Mazar “10,000–586 B.C.E.” They are listed in the extract and stored on no record.
- **Options:**
  1. Leave them unmapped, as now.
  2. Name a record that should receive one of them as an ancient date.
- **Recommendation:** option 1. A title is not a year he assigns to an event.

### O9. 1526 BC is his infancy year, and also a CFAH dynasty-end year

- **Why it matters:** He prints 1526 BC for the slaughter of the infants, on `moses-birth` and on `moses`. CFAH's end of Egyptian Dynasty 12 is also 1526, on `end-of-egypt-dynasty-12`. That event was left as CFAH has it. 1550 BC and 1560 BC were left off `start-of-egypt-dynasty-18`.
- **Options:**
  1. Leave the dynasty events as they are, as now.
  2. Say that one of those years is the same event, and name the record.
- **Recommendation:** option 1. The same numeral is a different event.

### O10. Groups, and two sons Raleigh left off

- **Why it matters:** Hyksos, Aamu, Shasu, Israelites, Kenites, Ephraimites, Nomarchs, Habiru (Apiru), the mixed multitude, the Tribe of Judah, and the Tribe of Levi stay as groups. They are not on `judah` or `levi`. “The Amenemhats and the Senusrets” was left as a dynasty phrase. He quotes Genesis 25:1–2 and names Keturah's sons. Medan, Ishbak, Shuah, and Midian already had records. Zimran and Jokshan did not. N31 left Zimran without a record. This import created `zimran` and `jokshan`, with no year and no father link.
- **Options:**
  1. Keep the two new sons, and leave the groups unsplit, as now.
  2. Remove `zimran`, or `jokshan`, or both, so they stay with N31.
- **Recommendation:** option 1. He names them in a verse he prints. Say if N31 should still keep Zimran off the site.

### O11. The public listing has no preview

- **Why it matters:** The source URL is the Google Books about page for the softcover (catalog ISBN 9798996011001, no preview), opened 2026-11-11. The eBook ISBN is not on that page. No private file link is stored.
- **Options:**
  1. Keep that about page as the public listing, as now.
  2. Give a different public URL that should replace it.
- **Recommendation:** option 1.

### O12. Names in passing that were not entered

- **Why it matters:** Paul is the reader of the 430 years and of Galatians. No year is printed for Paul, and `paul` has no new row. Ezekiel is the chapter image of the valley of dry bones. `ezekiel` has no new row. Pontius Pilate is one line in a list of skeptics later proved right. `pilate` has no new row. Stephen's speech is on `stephen`, with no year.
- **Options:**
  1. Leave Paul, Ezekiel, and Pilate without a new row, as now.
  2. Add a no-year note on one of those existing records, and say which.
- **Recommendation:** option 1. They have no dated role in the Egypt narrative.

### O13. Conventional dating group — ruled 2026-11-12

- **Ruling (Kevin, 2026-11-12):** “Create a Conventional dating tier (add BLK SHP Scott). Do not include the dates in the front page timeline. Do not sort by these dates. add a note that these views are based on conventional dating practices. Use red color scheme to distinguish it at the bottom of the Dates on person and people pages.”
- **Applied:**
  - `data/chronologies.json` has a display group `conventional`, named "Conventional dating", holding `dynasty-of-slaves`. It is not one of the sort tiers (CFAH anchor, CFAH-1 Table 1, Ussher–Jones, Ussher), and it is not provisional, calculated, or standby. No `sorting_year` changed.
  - Its dates are not on the home timeline. They do not set a standby placement, so no record is placed there by them.
  - On person and event pages they are left out of the main date tables and the disagreement flags. They appear last, in a red block headed "Conventional dating", with the note: “These views are based on conventional dating practices. They are shown for reference and do not set the timeline’s order.”
  - The Chronologies page marks the `dynasty-of-slaves` entry the same way.
- **Open point:** "tier" was built as a display group, not a fifth sort tier, because these dates must not sort. Say if you want any other source moved into this group.

## P. Griffith & White, *A Reply to Beckman* (OSF 5b64m), Tier 2 — 2026-11-13

Kevin (2026-11-13): "Make sure the three Griffith and White files are linked to academia from the chronology page under the CFAH links. Make sure all the names Evens and dates from Griffith and Whites OSF Preprint are included in Tier 2." Checklist, counts, and the sort diff: `docs/cfah-osf-coverage.md`.

### P1. Which preprint, and what "Tier 2" means

- **Ruled (Kevin, 2026-11-13):** "Tier 2 should let the papers non-anchor dates set sort. New names: “Tier 1 · CFAH anchor point” “Tier 2 · CFAH non-anchor dates” “Tier 3 · Floyd Nolan Jones” “Tier 4 · Ussher, Annals of the World”"
- **Applied:** tier 2 is every dated CFAH entry that is not an anchor point, from all 19 CFAH papers (ARJ CFAH-1 to 6, OSF CFAH-7 to 19), plus the Reply to Beckman years: `table1_baseline`, `paper_text`, `beckman_reply`. Order inside the tier: CFAH-1 Table 1; then paper years, latest paper first (CFAH-19 … 8, 7B, 7A, then ARJ 6 … 1); then the Reply to Beckman. Tier 1 anchor points still win. The tier label uses "Floyd Nolen Jones", the spelling the book prints; say if you want "Nolan". The sort diff is in `docs/cfah-osf-coverage.md` and the PR. The text below is the question as first asked.

- **Applied:** "Griffith and White's OSF Preprint" was read as the three-part *A Reply to Beckman's Defense of Thiele's Chronology* (OSF project 5b64m; the same three papers now linked to Academia.edu). "Tier 2" was read as sort tier 2, `cfah-table1` (the Ussher–Jones baseline). The papers' own years are stored as CFAH entries with a new basis, `beckman_reply`, which ranks in tier 2 after any CFAH-1 Table 1 row. Tier 1 anchor points still win.
- **Applied:** only years the authors give as their own, as CFAH's, or as Ussher-Jones / Jones are entered. Years they attribute only to Thiele, Young, Gertoux, Josephus, Demetrius, the Seder Olam, a single classical chronicler, or conventional scholarship are listed in the checklist as not entered.
- **Options:**
  1. Keep this reading.
  2. You meant the CFAH OSF preprint series (CFAH-7 to CFAH-19). Its 44 anchor points are already tier 1 (A1) and its CFAH-1 Table 1 (identical to ARJ) is already tier 2; its king tables are display only. Say if those `paper_text` dates should move to tier 2 instead.
  3. Also enter the Josephus- and chronicler-derived years the papers compute, in tier 2.
- **Recommendation:** option 1. Option 3 would put years into tier 2 that the authors themselves reject.
- **Sort-tier change:** this adds a second basis to tier 2. It changes 74 records' sort or standby (`docs/cfah-osf-coverage.md`). Your written approval is needed before merge.

### P2. Years that differ from the Jones Appendix F entries already stored

- The Reply prints these as Jones's or Ussher-Jones's years, but the Jones 23rd-edition Appendix F entries on the records differ. Tier 2 now sets the sort:
  - Ark captured at Aphek: 1121 (Part 1, p. 6, "when Jones has the Philistine capture", citing Jones 2026, Chart 4) vs 1122. `battle-of-aphek` moves from 1122 to 1121.
  - Ark brought to Jerusalem: 1048 "Ussher-Jones" (Part 1, p. 17) vs 1047. Moves to 1048.
  - Saul made king: 1096 "according to the Ussher-Jones chronology" (Part 1, p. 18) vs 1095. Moves to 1096.
  - The angel slays 185,000: 713 (Part 2, Table 3) vs 709. Moves to 713.
  - Merodach-Baladan's embassy: 713 (Part 2, Table 2, Ussher-Jones column) vs 712. Moves to 713.
- **Options:** 1. keep the Reply's years in tier 2 (current); 2. drop those five entries so Jones (tier 3) sorts them.
- **Recommendation:** option 1, since you asked for the Reply's dates in tier 2. Both years show on each page.

### P3. Merodach-Baladan's accession, 722 vs 721 (I23)

- Part 2 Table 3 (p. 44): "Merodach Baladan (MB) seized throne of Babylon" in 722. Table 2 (p. 40): he "ascended the throne on 1 Nisan (April 721n)". Both are kept; 722 is first and sets the reign-start sort. Say if 721 should lead.

### P4. Shalmaneser III: 859 or 860

- Part 2 (p. 10) gives 859 BC for his sole reign; Part 3 (p. 28) gives his accession as 860 BC. Both are on the new person record; 859 is first and sets the reign-start sort. Say if 860 should lead.

### P5. Solomon's Temple: 1012/1011 dedication and 1011 founding

- Part 3 Table 2 has "Solomon's Temple Dedicated" 1012/1011; Part 3 also uses "Josephus' 1011 BC date for Solomon's Temple" as the founding. The 1012/1011 is entered on `temple-dedication`, where the CFAH-1 Table 1 1012 still governs. `founding-of-solomons-temple` (Jones 1012) is unchanged. Say if 1011 should be entered as the founding.

### P6. Names with no year, and the Academia section

- Names printed without a year (Gurdi, Mari of Damascus, Azriyau, Yamani, Ashur-Dan III, and others) are kept in event text, not made people. Say if any should be people.
- The three papers appear on /chronologies/ only in a new third CFAH section, "Academia.edu", linked to Kenneth Griffith's Academia.edu page. The OSF copies are cited on the dated entries. The earlier check that kept the Beckman reply out of the CFAH list (2026-10-28) was changed to match your instruction.

### P7. Tier 2 conflicts: two CFAH printings of one slot

- **Rule applied:** the later paper in the series governs (CFAH-19 … 8, 7B, 7A, then ARJ 6 … 1); within one paper, the paper's own table order; the Reply to Beckman comes after the numbered papers. Every year stays on the page. A CFAH anchor point would win over all of these; none of these slots has one.
- **Cases (33):**
  - `people/amenemhat-i#reign`: **Start: 1738; End: 1727 (cfah-7b-osf)** governs; also Start Co-Rex: 1745; Start Sole-rex: 1738; End Sole-rex: 1729 & 1718; Death or Deposition: 1708 (cfah-7a-osf).
  - `people/amenemhat-iii#reign`: **Start: 1574; End: 1539 (cfah-7b-osf)** governs; also Start Co-Rex: 1586; Start Sole-rex: 1575; End Sole-rex: 1542; Death or Deposition: 1539 (cfah-7a-osf); 1586 BC ±1.5 years (cfah-6).
  - `people/cush#reign`: **Reign (y): 33.3; Start (BC): 2233; End (BC): 2200 (cfah-15-osf)** governs; also Reign (y): 54; Start (BC): 2247; End (BC): 2192 (cfah-15-osf).
  - `people/david#reign`: **Start: 1056; End: 1016 (cfah-16-osf)** governs; also Column: Ruler of Israel; Name row (Year BC): 1049; Last regnal-year row (Year BC): 1016 (year 40) (cfah-14-osf). No sort effect (a tier birth year governs).
  - `people/hammurabi#reign`: **Start: 1032; End: 989 (cfah-16-osf)** governs; also Reign (y): 55, 42; Start (BC): 1044, 1032; End (BC): 989 (cfah-15-osf).
  - `people/intef-i#reign`: **Start: 1861; End: 1841 (cfah-7b-osf)** governs; also Start Co-Rex: unknown; Start Sole-rex: unknown; End Sole-rex: unknown; Death or Deposition: 1865 (cfah-7b-osf).
  - `people/intef-ii#reign`: **Start: 1841; End: 1822 (cfah-7b-osf)** governs; also Start Co-Rex: unknown; Start Sole-rex: 1865; End Sole-rex: unknown; Death or Deposition: 1816 (cfah-7b-osf).
  - `people/intef-iii#reign`: **Start: 1823; End: 1801 (cfah-7b-osf)** governs; also Start Co-Rex: unknown; Start Sole-rex: 1816; End Sole-rex: unknown; Death or Deposition: 1808 (cfah-7b-osf); 1816 to 1808 BC (cfah-6).
  - `people/mentuhotep-i#reign`: **Start: 1887; End: 1861 (cfah-7b-osf)** governs; also Start Co-Rex: unknown; Start Sole-rex: 1881; End Sole-rex: unknown; Death or Deposition: unknown (cfah-7b-osf).
  - `people/mentuhotep-ii#reign`: **Start: 1801; End: 1787 (cfah-7b-osf)** governs; also Start Co-Rex: unknown; Start Sole-rex: 1808; End Sole-rex: unknown; Death or Deposition: 1757 (cfah-7b-osf).
  - `people/merodach-baladan#reign`: **722 BC (seized the throne of Babylon) (griffith-beckman-reply-2)** governs; also 1 Nisan (April) 721 BC (ascended the throne) (griffith-beckman-reply-2).
  - `people/naram-sin-of-eshnunna#reign`: **Reign (y): 9; REL #: 158-149; CFAH Date: 1060-1051 (cfah-14-osf)** governs; also Column: King of Eshnunna; Name row (Year BC): 1059; Last regnal-year row (Year BC): 1051 (year 9) (cfah-14-osf).
  - `people/nebka#reign`: **Start Sole-rex: 2030/2029; End Sole-rex: 2011/2010; Death or Deposition: 2001 (cfah-7b-osf)** governs; also 2029 BC (cfah-6).
  - `people/nitocris#reign`: **Start Sole-rex: 1491; End Sole-rex: 1485; Death or Deposition: 1479 (cfah-7b-osf)** governs; also 1497–1479 (cfah-6).
  - `people/pepi-i#reign`: **Start Co-Rex: 1646; Start Sole-rex: 1637; End Sole-rex: 1606; Death or Deposition: 1593 (cfah-7b-osf)** governs; also 1637 BC ±2 years (cfah-6).
  - `people/pepi-ii#reign`: **Start: 1592; End: 1492 (cfah-7b-osf)** governs; also Start Sole-rex: 1586; End Sole-rex: 1495; Death or Deposition: 1492 (cfah-7b-osf).
  - `people/sargon-i-of-akkad#reign`: **Reign (y): 56; Start (BC): 1619; End (BC): 1563 (cfah-15-osf)** governs; also earliest … 1642 B.C. … latest date for his death in 1553 B.C. (cfah-5).
  - `people/sargon-ii#reign`: **720 or 721 (cfah-5)** governs; also accession 722 BC (Tebeth, January 721); killed 705 BC (griffith-beckman-reply-2).
  - `people/saul#reign`: **Start: 1096; End: 1056 (cfah-16-osf)** governs; also Column: Ruler of Israel; Name row (Year BC): 1095; Last regnal-year row (Year BC): 1056 (year 40) (cfah-14-osf).
  - `people/senusret-i#reign`: **Start: 1686; End: 1655 (cfah-7b-osf)** governs; also Start Co-Rex: 1729 & 1718; Start Sole-rex: 1708; End Sole-rex: 1686/1685; Death or Deposition: 1683 (cfah-7a-osf).
  - `people/senusret-iii#reign`: **Start: 1606; End: 1574 (cfah-7b-osf)** governs; also Start Co-Rex: 1613; Start Sole-rex: 1606; End Sole-rex: 1586; Death or Deposition: 1573 (cfah-7a-osf); 1613 to 1573 BC (cfah-6).
  - `people/shalmaneser-i#reign`: **Column: Assyrian King List; Name row (Year BC): 1262; Last regnal-year row (Year BC): 1233 (year 30) (cfah-14-osf)** governs; also 1261 (cfah-5).
  - `people/shalmaneser-iii#reign`: **859 BC (sole rex) (griffith-beckman-reply-2)** governs; also 860 BC (accession) (griffith-beckman-reply-3).
  - `people/shamshi-adad-iv#reign`: **Start: 1076, 1053; End: 1020 (cfah-16-osf)** governs; also Column: Assyrian King List; Name row (Year BC): 1053; Last regnal-year row (Year BC): 1050 (year 4) (cfah-14-osf).
  - `people/solomon#reign`: **Start: 1016; End: 976 (cfah-16-osf)** governs; also Column: Ruler of Israel; Name row (Year BC): 1015; Last regnal-year row (Year BC): 976 (year 40) (cfah-14-osf). No sort effect (a tier birth year governs).
  - `people/taharqa#reign`: **Reign: 26 / 20 / 18; Start: 691 / 690; End: 671 / 664 (cfah-10-osf)** governs; also Year BC: 713 - 664; Yrs: 40 (cfah-8-osf).
  - `people/tausret#reign`: **Rgn: 7/50; BC Dates: 484 - 475 - 434? (cfah-11-osf)** governs; also Start: ~482; End: 475 (cfah-9-osf).
  - `people/unas#reign`: **Start Co-Rex: 1732; Start Sole-rex: 1716; End Sole-rex: 1682; Death or Deposition: 1682 (cfah-7b-osf)** governs; also 1715 to 1682 BC (cfah-6).
  - `people/userkare#reign`: **Start: 1637; End: 1606 (cfah-7b-osf)** governs; also Start Sole-rex: 1652; End Sole-rex: 1646; Death or Deposition: 1637 (cfah-7b-osf).
  - `people/yaggid-lim#reign`: **Start: ~1067; End: ~1057 (cfah-16-osf)** governs; also Reign (y): ~10; Start (BC): ~1077; End (BC): ~1067 (cfah-15-osf).
  - `people/yahdun-lim#reign`: **Start: 1057; End: 1035 (cfah-16-osf)** governs; also Reign (y): ~30; Start (BC): ~1067; End (BC): 1037 (cfah-15-osf).
  - `people/yasmah-addu#reign`: **Start: ~1053 (Elsewhere), 1035 (Mari); End: 1020 (cfah-16-osf)** governs; also Reign (y): 17; Start (BC): 1036; End (BC): 1019 (cfah-15-osf).
  - `people/zimri-lim#reign`: **Start: 1020; End: 996 (cfah-16-osf)** governs; also Reign (y): 21; Start (BC): 1019; End (BC): 998 (cfah-15-osf).
- **Options:** 1. keep "later paper wins" (current); 2. earlier paper wins; 3. prefer a specific column (e.g. sole-rex start over co-rex start) across papers.
- **Recommendation:** option 1. The later papers revise the earlier ones (for example CFAH-7B's Dynasty 12 table after CFAH-6 and CFAH-7A).

### P8. Questions from moving tier 2 to all CFAH non-anchor dates (ruled 2026-11-13)

1. **Co-regency starts.** Where an OSF king table prints a co-rex start before the sole-rex start, the stored start year (`year_bc_ad`) is the first year printed in the row, so the ruler sorts at the co-rex start (e.g. Unas 1732, Pepi I 1646). Should the sole-rex start sort instead?
   - **Ruled (Kevin, 2026-11-13, 11:05 PM CT):** "co-regency should start the reign of the king." **Applied:** a printed co-regency start is the reign-start year (all 45 OSF rows that print one already did). A row that prints no start year at all (Intef I, CFAH-7B Table 9: death 1865 only) no longer stores that year as a reign start; it shows as text (no sort effect).
2. **Rulers with a provisional birth year.** Alexander the Great sorted provisionally by the Generations birth year (356 BC); he now sorts at tier 2 by his reign start in CFAH-11 Table 1 (331 BC, as ruler of Egypt). Mizraim moves from 2478 (provisional) to 2191 (CFAH-7B Dynasty 1) and Nimrod from 2270 to 2192 (CFAH-15). This follows the rule; say if a provisional birth should be kept for these.
   - **Ruled (Kevin, 2026-11-13, 11:05 PM CT):** "a reign date should replace an estimate birth year." **Applied, no change needed:** a tier 1–4 reign start already outranks a provisional (Generations/Morecraft) or calculated birth year; all 376 people with a CFAH reign year sort by a tier. A printed tier 1–4 birth year still wins.
3. **"Nolen" vs "Nolan".** The tier 3 label reads "Floyd Nolen Jones", as the book prints. Say if you want "Nolan".
   - **Ruled (Kevin, 2026-11-13, 👍):** "Floyd Nolen Jones".

## Q. Library / ebook reader (2026-11-27)

### Q1. Jordan full texts rendered on the site

- **Question:** The Library reader renders the nine James B. Jordan books held in `sources/jordan/books/` and the 93 *Biblical Chronology* newsletter issues in full, on the site, with a table of contents, type controls, and search. REVIEW-CHECKLIST.md §4 says "Jordan full texts appear only under `sources/jordan/`" — that is, the files live in the repo but have not been published as site pages until now. Is rendering them on the site acceptable, or should the reader cover only Raleigh and link out for Jordan?
- **Why it matters:** the Jordan texts are © James B. Jordan, included in the repo with the owner's stated permission, and are not covered by the repo's MIT or CC BY 4.0 licences. Putting them on the public site is a publication decision, not a technical one. The reader already carries the licence note ("© James B. Jordan. Included with the owner's stated permission; not covered by this repository's MIT or CC BY 4.0 licences.") on every Jordan landing and Library card, and the file headers (which carry a Google Drive file id in one case) are stripped from the rendered text.
- **Options:** 1. keep the Jordan books and newsletter in the reader as built (current); 2. keep the newsletter only, drop the nine books; 3. drop all Jordan texts from the reader and link out to the free PDFs instead.
- **Recommendation:** option 1, if the permission you hold covers publication on the site as well as holding the files in the repo.

## R. Gertoux, *Examination of anachronisms* (2015, HAL hal-03207471v4) — 2026-12-01

Source: Gérard Gertoux, *Examination of anachronisms in biblical and Neo-Assyrian chronologies*, 4th Oxford Postgraduate Conference in Assyriology, 25 April 2015. HAL [hal-03207471v4](https://hal.science/hal-03207471v4), 97 pages, open access, HAL authorisation v1. The dated statements are in `data/gertoux-dates-extract.md`. The chronology `gertoux` is display only. It does not set a sort year. Printed page *N* is PDF page *N*+1.

### R1. The 763 BCE eclipse has no event record

- **Why it matters:** the Abstract (p. 1) and ch. 2 (p. 5) print the total solar eclipse of 15 June 763 BCE as the anchor of Assyrian chronology 1179–609 BCE (eponymy of Bur-Sagale, year 10 of Aššur-dān III). There is no matching event. A new event needs a sort year, and this chronology cannot set one. Ch. 1 p. 3 prints the 1179–609 span and does not print 15 June 763.
- **Options:** 1. leave it unmapped, as now; 2. name an existing event that should receive it; 3. approve a new event that already has a tier 1–4 year.
- **Recommendation:** option 1.

### R2. Sennacherib’s Judean campaign: 712 vs 701 vs 713

- **Why it matters:** Gertoux dates the Lachish / Jerusalem / Ashdod / Eltekeh campaign to **712 BCE** (Abstract p. 1; ch. 4 p. 12), Hezekiah’s 14th year. Conventional dating, which he argues against in the ch. 4 title, is **701 BCE**. Griffith & White Part 2 store **713 BCE** on those four events. That is a 1-year difference (Kevin: “only 1 year of Griffith”). Gertoux’s own figure for a later campaign as king is **702 BCE** (= 705 − 3) on p. 12; p. 17 prints “702/701 BCE”. 701 is not stored as his year. The 702 is on `sennacherib-second-invasion` (Jones 709).
- **Options:** 1. keep 712 on the first-campaign records and 702 on the second-invasion record, as now; 2. store 701 as well, as a conventional figure he reports; 3. move 702 off `sennacherib-second-invasion` if that record is only Jones’s 709 invasion.
- **Recommendation:** option 1. 701 is the date he rejects. 702 is the year he prints for the later campaign as king.

### R3. Carthage 870 vs 814 vs 869/868

- **Why it matters:** Gertoux prints **870 BCE** for the foundation of Carthage (ch. 9 p. 75), from Menander of Ephesus. He reports Timaeus of Sicily’s **814 BCE** and does not adopt it. Griffith & White Part 3 print **869/868 BCE** on `founding-of-carthage` (close, 1 year). Those Part 3 founding dates overlap this paper.
- **Options:** 1. keep 870 on `founding-of-carthage` and leave 814 in the note, as now; 2. store 814 as a second Gertoux row of a figure he does not adopt.
- **Recommendation:** option 1.

### R4. Belshazzar and Assur-etel-ilani co-regencies, and the p. 22 citation

- **Why it matters:** the intake list pointed at ch. 5 p. 22 for both co-regencies. The PDF does not print those years on p. 22 (that page is the co-regent thesis, with Shalmaneser III and Aššur-danin-pal). Belshazzar (553–539) co-regent of Nabonidus (556–539) is footnote 7 on p. 4 and the prose on p. 24. Aššur-etel-ilâni (630–626) with Aššurbanipal (669–627) is ch. 2 p. 5, as a 4-year co-regency deleted in the AKL. Both are stored from those pages.
- **Options:** 1. keep the pages the PDF prints, as now; 2. name another page that should be cited instead.
- **Recommendation:** option 1.

### R5. Pulu / Bar-Ga’yah on Tiglath-pileser III, and “Son of the Majesty”

- **Why it matters:** ch. 1 p. 4 identifies Pulu the co-regent (782–746) with Bar-Ga’yah “Son of the Majesty.” Ch. 6 p. 25 identifies Bar Ga’yah (“Son of Majesty”), king of KTK, with Tiglath-pileser as crown prince. Both year ranges are stored on `tiglath-pileser-iii` (already titled Tiglath-Pileser III (Pul); Griffith & White Part 2 already follow Gertoux on crown-prince Pulu 782–746). No separate Pulu person was created. The page prints “Son of the Majesty,” not “Son of the God.”
- **Options:** 1. keep both on `tiglath-pileser-iii`, as now; 2. create a separate `pulu` person.
- **Recommendation:** option 1. Splitting them would invent a second man the paper treats as the same king in co-regency.

### R6. New people, and the Hebrew-reigns table span

- **Why it matters:** `baal-ezer-ii` (912–906) and `assur-etel-ilani` (630–626) are new, tier `none`. They were not merged with `baal-of-tyre` (a later Baal) or with any existing Assyrian. The 1533–587 heading of Table 3 is unmapped: it is a table span, not one event. Mapping that whole range onto `exodus` (1533) or `fall-of-jerusalem-586-bc` (587) would make a span look like agreement with 1491 and 586.
- **Options:** 1. keep the two new people and the unmapped table span, as now; 2. name another existing person for Baal-ezer II or Assur-etel-ilani; 3. store 1533 on `exodus` and 587 on `fall-of-jerusalem-586-bc` as separate rows.
- **Recommendation:** option 1, unless you want the endpoints stored (option 3).

