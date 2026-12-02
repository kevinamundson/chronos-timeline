#!/usr/bin/env node
// Import Gertoux 2015 (HAL hal-03207471v4) as the display-only chronology "gertoux".
// Idempotent:
//   node scripts/gertoux/import.mjs
// Strips previous entries and writes them again from scripts/gertoux/rows.mjs.
// Never changes sorting_year or sorting_basis. A change throws before any write.
// New people are tier "none". This chronology is not a provisional tier.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tierPick, TIER_NAME } from '../sort-rule.mjs';
import { applyStandby, computeStandby, makeStandbyContext } from '../standby/compute.mjs';
import { SRC, CHRON, MARK, HAL, citation } from './edition.mjs';
import { people as NEW_PEOPLE } from './records.mjs';
import { rows } from './rows.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const DATA = join(root, 'data');
const CFAH_NULL = () => ({
  source: 'cfah', date: null, year_am: null, year_bc_ad: null, precision: 'unknown',
  citation: null, link: null, note: 'pending CFAH reference (no CFAH anchor point or Table 1 entry found for this)',
});

const recs = {};
const rawText = new Map();
for (const dir of ['events', 'people']) {
  for (const f of readdirSync(join(DATA, dir)).filter((name) => name.endsWith('.json'))) {
    const path = join(DATA, dir, f);
    const raw = readFileSync(path, 'utf8');
    const doc = JSON.parse(raw);
    recs[doc.id] = { dir, doc, dirty: false, raw, stable: `${JSON.stringify(doc, null, 2)}\n` === raw };
    rawText.set(doc.id, raw);
  }
}
const sortSnap = new Map();
for (const [id, r] of Object.entries(recs)) {
  sortSnap.set(id, JSON.stringify({ y: r.doc.sorting_year ?? null, b: r.doc.sorting_basis ?? null }));
}
const touch = (id) => { recs[id].dirty = true; };
const uniq = (a) => [...new Set(a)];

for (const [id, r] of Object.entries(recs)) {
  const d = r.doc;
  const lists = d.type === 'event' ? [d.chronologies] : Object.values(d.dates || {});
  let hit = false;
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (let i = list.length - 1; i >= 0; i--) if (list[i].source === CHRON) { list.splice(i, 1); hit = true; }
  }
  if (d.sources?.includes(SRC)) { d.sources = d.sources.filter((s) => s !== SRC); hit = true; }
  if (d.free_source_links?.some((l) => l.source_id === SRC)) {
    d.free_source_links = d.free_source_links.filter((l) => l.source_id !== SRC);
    hit = true;
  }
  if (hit) touch(id);
}

for (const [id, p] of Object.entries(NEW_PEOPLE)) {
  if (recs[id]) {
    if (!recs[id].doc.description?.startsWith(MARK)) throw new Error(`${id}: id already exists and was not created by this import`);
    continue;
  }
  if (!['birth', 'reign'].includes(p.slot)) throw new Error(`${id}: shell slot must be birth or reign`);
  recs[id] = {
    dir: 'people', dirty: true, raw: null, stable: true,
    doc: {
      $schema: '../../schema/person.schema.json',
      id,
      type: 'person',
      title: p.title,
      summary: p.summary,
      description: `${MARK}. Display only. Gertoux’s years are his view. This chronology never sets a sort, and no tier 1–4 chronology dates this person, so there is no sort year.`,
      sorting_year: null,
      sorting_basis: { tier: 'none', tier_rank: null, chronology: 'cfah', note: 'No tier gives a birth year (Gertoux is display-only and never sets a sort).' },
      father: null,
      children: [],
      dates: { [p.slot]: [CFAH_NULL()] },
      events: [],
      scripture_refs: p.scripture || [],
      sources: [SRC],
      related: [],
      free_source_links: [],
    },
  };
}

const addSource = (d) => {
  d.sources ||= [];
  if (!d.sources.includes(SRC)) d.sources.push(SRC);
  d.free_source_links ||= [];
  if (!d.free_source_links.some((l) => l.source_id === SRC)) {
    d.free_source_links.push({ source_id: SRC, url: HAL, locator: 'HAL hal-03207471v4, open access' });
  }
};

const yl = (y) => (y < 0 ? `${-y} BC` : `AD ${y}`);
const fmt = (y, end) => (end == null ? yl(y) : `${yl(y)}–${yl(end)}`);

function span(y, end) {
  const b = end ?? y;
  return [Math.min(y, b), Math.max(y, b)];
}
function relation(y, yEnd, oy, oyEnd) {
  const [a1, a2] = span(y, yEnd);
  const [b1, b2] = span(oy, oyEnd);
  if (a1 === b1 && a2 === b2) return 'agrees';
  if (a1 <= b2 && b1 <= a2) return 'consistent';
  const diff = a1 > b2 ? a1 - b2 : b1 - a2;
  if (diff === 1) return 'close (1 yr)';
  return `CONFLICT (${diff} yrs)`;
}
function compare(list, row, slot) {
  if (row.y == null) return { st: 'n/a', cmp: 'no BC year stored' };
  const pick = tierPick(list, { preferJones23: slot === 'reign' });
  if (pick) {
    return {
      st: relation(row.y, row.yEnd, pick.year, pick.entry.year_bc_ad_end ?? null),
      cmp: `${TIER_NAME[pick.tier] || pick.tier}: ${fmt(pick.year, pick.entry.year_bc_ad_end ?? null)}`,
    };
  }
  const paper = (list || []).find((e) => e.source === 'cfah' && e.cfah_basis === 'paper_text' && e.year_bc_ad != null);
  if (paper) {
    return {
      st: relation(row.y, row.yEnd, paper.year_bc_ad, paper.year_bc_ad_end ?? null),
      cmp: `CFAH paper_text (not a sort tier): ${fmt(paper.year_bc_ad, paper.year_bc_ad_end ?? null)}`,
    };
  }
  const other = (list || []).find((e) => e.source !== CHRON && e.year_bc_ad != null && !e.superseded_by);
  if (!other) return { st: 'n/a', cmp: 'no tier 1–4 year' };
  return {
    st: relation(row.y, row.yEnd, other.year_bc_ad, other.year_bc_ad_end ?? null),
    cmp: `${other.source}: ${fmt(other.year_bc_ad, other.year_bc_ad_end ?? null)} (not a sort tier)`,
  };
}

const extract = [];
for (const row of rows) {
  if (!row.date) throw new Error(`${row.ch} p. ${row.pages}: missing date`);
  if (row.date.length > 80) throw new Error(`${row.ch} p. ${row.pages}: date phrase too long`);
  if ((row.note || '').length > 400) throw new Error(`${row.ch} p. ${row.pages}: note longer than 400`);
  if (row.y != null && (!Number.isInteger(row.y) || row.y >= 0)) throw new Error(`${row.ch}: year must be a negative BC year`);
  if (row.yEnd != null && (!Number.isInteger(row.yEnd) || row.yEnd >= 0 || row.y == null || row.yEnd < row.y)) throw new Error(`${row.ch}: bad year end`);
  if (row.y != null && !row.date.includes(String(-row.y))) throw new Error(`${row.ch} p. ${row.pages}: date must contain ${-row.y}`);
  if (row.yEnd != null && !row.date.includes(String(-row.yEnd))) throw new Error(`${row.ch} p. ${row.pages}: date must contain ${-row.yEnd}`);
  if (row.yEnd != null && row.prec !== 'year-range') throw new Error(`${row.ch}: a range needs precision year-range`);
  const cite = citation(row.ch, row.pages);
  const link = HAL;
  if (row.kind === 'unmapped') {
    if (row.targets.length) throw new Error(`${row.ch}: unmapped row has targets`);
    extract.push({ ...row, cite, link, mapped: [], st: 'not mapped', cmp: '' });
    continue;
  }
  if (!row.targets.length) throw new Error(`${row.ch} p. ${row.pages}: no target`);
  const entry = {
    source: CHRON,
    date: row.date,
    year_am: null,
    year_bc_ad: row.y,
    year_bc_ad_end: row.yEnd ?? null,
    precision: row.prec,
    citation: cite,
    link,
    source_text_id: SRC,
    note: row.note,
  };
  const mapped = [];
  for (const t of row.targets) {
    const [id, slot] = t.split(':');
    const r = recs[id];
    if (!r) throw new Error(`${row.ch} p. ${row.pages}: unknown target ${t}`);
    const d = r.doc;
    let list;
    if (d.type === 'event') {
      if (slot) throw new Error(`${t}: event target must not name a slot`);
      if (!d.chronologies.some((e) => e.source === 'cfah')) throw new Error(`${id}: event has no cfah entry`);
      list = d.chronologies;
    } else if (d.type === 'person') {
      if (!slot || !['birth', 'death', 'translated', 'reign'].includes(slot)) throw new Error(`${t}: bad slot`);
      d.dates ||= {};
      if (!d.dates[slot]) d.dates[slot] = [];
      if (!d.dates[slot].some((e) => e.source === 'cfah')) d.dates[slot].unshift(CFAH_NULL());
      list = d.dates[slot];
    } else throw new Error(`${t}: not a person or event`);
    const cmp = compare(list, row, slot || null);
    list.push(entry);
    addSource(d);
    touch(id);
    mapped.push({
      id,
      slot: slot || null,
      isNew: !!d.description?.startsWith(MARK),
      ...cmp,
    });
  }
  let st = uniq(mapped.map((m) => m.st)).join('; ');
  if (row.extra && !st.includes(row.extra)) st = `${st}; ${row.extra}`;
  const cmp = uniq(mapped.map((m) => m.cmp).filter(Boolean)).join('<br>');
  extract.push({ ...row, cite, link, mapped, st, cmp });
}

for (const id of Object.keys(NEW_PEOPLE)) {
  const d = recs[id]?.doc;
  if (!d) throw new Error(`${id}: missing`);
  const lists = Object.values(d.dates || {});
  if (!lists.some((list) => list.some((e) => e.source === CHRON))) throw new Error(`${id}: new person received no entry`);
}

const chronDoc = JSON.parse(readFileSync(join(DATA, 'chronologies.json'), 'utf8'));
const kingDoc = JSON.parse(readFileSync(join(DATA, 'king-lists.json'), 'utf8'));
if (!chronDoc.chronologies.some((c) => c.id === CHRON)) throw new Error('chronologies.json has no gertoux entry');
const ctx = makeStandbyContext({
  records: Object.values(recs).map((x) => x.doc),
  chronologies: chronDoc.chronologies,
  kingLists: kingDoc.lists || [],
});
for (const [id, r] of Object.entries(recs)) {
  if (!r.dirty) continue;
  if (r.doc.sorting_year != null) continue;
  r.doc = applyStandby(r.doc, computeStandby(r.doc, ctx));
}
for (const [id, r] of Object.entries(recs)) {
  const now = JSON.stringify({ y: r.doc.sorting_year ?? null, b: r.doc.sorting_basis ?? null });
  const before = sortSnap.get(id);
  if (before == null) {
    if (r.doc.type !== 'person' || r.doc.sorting_year !== null || r.doc.sorting_basis?.tier !== 'none') {
      throw new Error(`${id}: a new record must be an unsorted person`);
    }
  } else if (now !== before) throw new Error(`${id}: sort changed`);
}

let wrote = 0;
for (const [id, r] of Object.entries(recs)) {
  if (!r.dirty) continue;
  if (r.raw != null && !r.stable) throw new Error(`${id}: file is not JSON.stringify-stable; refusing to rewrite it`);
  const path = join(DATA, r.dir, `${id}.json`);
  const text = `${JSON.stringify(r.doc, null, 2)}\n`;
  if (r.raw !== text) { writeFileSync(path, text); wrote++; }
}

const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const yearCell = (r) => (r.y == null ? '—' : fmt(r.y, r.yEnd));
const recCell = (m) => `\`${m.id}${m.slot ? `:${m.slot}` : ''}\`${m.isNew ? ' (new)' : ''}`;
const dated = extract.filter((r) => r.kind === 'dated');
const unmapped = extract.filter((r) => r.kind === 'unmapped');
const conflicts = dated.filter((r) => /CONFLICT/.test(r.st));
const close = dated.filter((r) => /close \(1 yr\)/.test(r.st));
const newPeople = Object.keys(NEW_PEOPLE).sort();
const reusedPeople = uniq(extract.flatMap((r) => (r.mapped || []).filter((m) => !m.isNew && recs[m.id].doc.type === 'person').map((m) => m.id))).sort();
const reusedEvents = uniq(extract.flatMap((r) => (r.mapped || []).filter((m) => recs[m.id].doc.type === 'event').map((m) => m.id))).sort();

let md = `# Gertoux, Examination of anachronisms (2015, HAL hal-03207471v4): dated statements\n\n`;
md += `Generated by \`scripts/gertoux/import.mjs\` from \`scripts/gertoux/rows.mjs\`. Do not edit by hand.\n\n`;
md += `- **Paper:** Gérard Gertoux, *Examination of anachronisms in biblical and Neo-Assyrian chronologies* (cover title on the HAL sheet: *Assyrian and biblical chronologies are they reliable ?*). 4th Oxford Postgraduate Conference in Assyriology, Wolfson College, Saturday 25 April 2015. HAL id [hal-03207471v4](${HAL}), submitted 17 January 2023 (v4), last revised 10 August 2023 (v5). This pass uses **v4** (97 pages). The difference from v5 was not read.\n`;
md += `- **Copy read:** the HAL v4 PDF, 97 pages, opened 2026-12-01 from the Wayback identity snapshot of \`https://hal.science/hal-03207471v4/document\` (live HAL pages were behind an Anubis challenge). Printed page *N* is PDF page *N*+1 (the HAL cover is PDF page 1). The PDF is a working copy under \`private-src/\` and is **not committed**.\n`;
md += `- **Licence:** HAL authorisation v1 ([about.hal.science/hal-authorisation-v1](https://about.hal.science/hal-authorisation-v1/)), read from the HAL API record for hal-03207471 and from that licence page. Open access for reading. The work is copyrighted. Users may read, consult, and cite it with author and source named; reproduction, adaptation, or further use needs the author’s permission beyond legal exceptions. \`access\` is \`free-to-read\`. The PDF and its full text are not in git.\n`;
md += `- **Display only:** \`gertoux\` is a secondary display chronology. It never sets or changes \`sorting_year\`, including on records this import creates. It is not a provisional tier. CFAH stays the primary sorting chronology.\n`;
md += `- **Years:** a BC year is stored only when he prints that year. \`year_am\` stays null. A range he prints uses \`year_bc_ad\` and \`year_bc_ad_end\`. A conventional figure he reports and does not adopt (Timaeus’s 814 BCE; the 701 BCE campaign date) is noted and is not stored as his year.\n`;
md += `- **Status:** agrees / consistent (ranges overlap) / close (1 yr) / CONFLICT (n yrs) against the record’s tier 1–4 year on that slot. If the slot has no tier year, the comparison is CFAH \`paper_text\` or another printed year and is labelled not a sort tier. n/a = no comparison year. not mapped = no record (a new event would need a sort year this chronology cannot set).\n\n`;
md += `## Summary\n\n`;
md += `| | Count |\n|---|---|\n`;
md += `| Dated statements | ${dated.length} |\n`;
md += `| Mapped dated statements | ${dated.filter((r) => r.mapped.length).length} |\n`;
md += `| Not mapped | ${unmapped.length} |\n`;
md += `| Entries on records | ${dated.reduce((n, r) => n + r.mapped.length, 0)} |\n`;
md += `| Conflicts with a compared year | ${conflicts.length} |\n`;
md += `| Close (1 yr) | ${close.length} |\n`;
md += `| People created | ${newPeople.length} |\n`;
md += `| People reused | ${reusedPeople.length} |\n`;
md += `| Events reused | ${reusedEvents.length} |\n`;
md += `| Places created | 0 |\n\n`;
md += `New people: ${newPeople.map((id) => `\`${id}\``).join(', ') || 'none'}.\n\n`;
md += `## Tensions (recorded, not resolved)\n\n`;
md += `- **Sennacherib’s Judean campaign:** Gertoux 712 BCE (Abstract p. 1; ch. 4 p. 12) vs conventional 701 BCE (the date he argues against in the ch. 4 title) vs Griffith & White Part 2 **713 BCE** on \`sennacherib-besieges-jerusalem\`, \`sennacherib-besieges-lachish\`, \`sargon-besieges-ashdod\`, and \`battle-of-eltekah\` (close, 1 year). Kevin’s note: “only 1 year of Griffith”. Gertoux’s own figure for a later campaign as king is **702 BCE** (= 705 − 3), p. 12; p. 17 prints “702/701 BCE”. That 702 is stored on \`sennacherib-second-invasion\` (Jones 709). 701 is not stored as his year.\n`;
md += `- **Carthage:** Gertoux **870 BCE** (ch. 9 p. 75) vs Timaeus of Sicily **814 BCE** (the date he reports and does not adopt) vs Griffith & White Part 3 **869/868 BCE** on \`founding-of-carthage\` (close, 1 year).\n`;
md += `- **Belshazzar / Assur-etel-ilani co-regencies:** ch. 1 p. 4 n. 7 and ch. 5 p. 24, Belshazzar (553–539) co-regent of Nabonidus (556–539), omitted from the king lists. Ch. 2 p. 5, four-year co-regency of Aššur-etel-ilâni (630–626) with Aššurbanipal (669–627), deleted in the AKL. These are not on ch. 5 p. 22 (that page is the co-regent thesis with Shalmaneser III).\n`;
md += `- **Pulu / Bar-Ga’yah:** ch. 1 p. 4 identifies Pulu the co-regent (782–746) with Bar-Ga’yah “Son of the Majesty.” Ch. 6 p. 25 identifies Bar Ga’yah (“Son of Majesty”), king of KTK, with Tiglath-pileser as crown prince. Both years are stored on \`tiglath-pileser-iii\`. The page prints “Son of the Majesty,” not “Son of the God.” Griffith & White Part 2 already follow Gertoux on crown-prince Pulu 782–746.\n\n`;
md += `## Dated statements\n\n`;
md += `| Chapter | Printed page | Date as printed | Year | Record(s) | Compared with | Status | Note |\n`;
md += `|---|---|---|---|---|---|---|---|\n`;
const line = (r) => `| ${esc(r.ch === 'Abstract' ? 'Abstract' : `ch. ${r.ch}`)} | ${esc(r.pages)} | ${esc(r.date)} | ${yearCell(r)} | ${(r.mapped || []).map(recCell).join('<br>') || '—'} | ${esc(r.cmp) || '—'} | ${esc(r.st)} | ${esc(r.note)} |\n`;
for (const r of dated) md += line(r);
md += `\n## Not mapped\n\n`;
md += `These years are printed. They have no record. A new event needs a sort year, and this chronology cannot set one.\n\n`;
md += `| Chapter | Printed page | Date as printed | Year | Status | Note |\n|---|---|---|---|---|---|\n`;
for (const r of unmapped) md += `| ${esc(r.ch === 'Abstract' ? 'Abstract' : `ch. ${r.ch}`)} | ${esc(r.pages)} | ${esc(r.date)} | ${yearCell(r)} | not mapped | ${esc(r.note)} |\n`;
md += `\n`;
writeFileSync(join(DATA, 'gertoux-dates-extract.md'), md);
console.log(`Wrote ${wrote} records; dated ${dated.length}; unmapped ${unmapped.length}; conflicts ${conflicts.length}; close ${close.length}`);
console.log(`People created ${newPeople.length}; reused ${reusedPeople.length}; events ${reusedEvents.length}`);
