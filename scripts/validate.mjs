#!/usr/bin/env node
// Validates every JSON file in data/ against schema/ (JSON Schema draft 2020-12),
// then runs cross-record integrity checks:
//   - ids unique and equal to file name
//   - all referenced ids (related, people, locations, maps, father/children, sources,
//     chronology `source`, source_text_id) exist
//   - every non-null chronology date has a citation (also enforced by schema)
//   - Scripture links: every Scripture URL is the Berean Literal Bible on BibleHub (scripts/blb.mjs);
//     KJV/Gutenberg, BibleGateway and other Bible-text links are rejected; scripture_refs must map to a BLB chapter
//   - masoretic-genealogy AM figures for the Genesis 5 line match the KJV/MT numbers
//   - sorting_year follows the 4-tier fallback (data/chronologies.json sorting_rule):
//       Tier 1 · CFAH anchor point (cfah_basis=anchor_point) > Tier 2 · CFAH non-anchor dates (table1_baseline, paper_text,
//       beckman_reply; order inside the tier: sort-rule.mjs orderCfah) > Tier 3 · Floyd Nolen Jones > Tier 4 · Ussher, Annals of the World
//       > 3 ussher-jones > 4 ussher; else "derived" (events) or "none" (people, null)
//     Events use chronologies[]. People use a tier-ranked dates.birth year.
//     A person with dates.reign and no tier birth sorts on the reign-start year
//     (sorting_basis.slot = reign_start). Display-only sources never set it.
//     sorting_basis.tier / tier_rank / chronology name the tier actually used
// Usage: npm install && npm run validate
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { isBlbUrl, isNonBlbScripture, blbFromOsis } from './blb.mjs';
import { computeStandby, makeStandbyContext, hasPrintedYear, standbyCounts, standbySummaryLine } from './standby/compute.mjs';
import { annotateWorldYear, assertRaleighDerived, raleighAmDisplay, raleighDerivedProblems, RALEIGH_DERIVED_NOTE, RALEIGH_SOURCE, ITALICS_NOTE } from './raleigh/derived-year.mjs';
import { loadChronologicalTable, yearColumnIndex, yearColumnReport, assertJulianSplit } from './raleigh/table.mjs';
import { loadXml, normalizedDocumentText, normalizeWs, extractPassages, alignStoredPassages, THROUGH_CHAPTER, BOOK2_THROUGH, BOOK3_THROUGH, BOOK4_THROUGH, BOOK4_SECTION_THROUGH, BOOK5_THROUGH } from './raleigh/xml-text.mjs';
import { TIERS, TIER_LABEL, personTierSort, tierPick, isJones23, orderCfah } from './sort-rule.mjs';
import { assertCalculatedCatalog, calculatedBasisNote } from './calculated/catalog.mjs';
import { doreUrls, IIIF_BASE, DISPLAY_W, DORE_THUMB_DIR, doreThumbName } from './dore/urls.mjs';
import { parseDoreFileName } from './dore/parse.mjs';
import { selfCheckNameLinks } from './names/link.mjs';
import { buildNameLinkReview } from './names/link-review.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const S = (f) => JSON.parse(readFileSync(join(root, 'schema', f), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: true, strictRequired: false, allowUnionTypes: true });
addFormats(ajv);
for (const f of readdirSync(join(root, 'schema')).filter((f) => f.endsWith('.json'))) ajv.addSchema(S(f));
const V = (name) => ajv.getSchema(`https://timeline-portal.local/schema/${name}.schema.json`);

const errors = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);
const load = (rel) => JSON.parse(readFileSync(join(root, rel), 'utf8'));
let checked = 0;
function validate(rel, schemaName) {
  const doc = load(rel);
  const v = V(schemaName);
  if (!v(doc)) for (const e of v.errors) err(rel, `${e.instancePath || '/'} ${e.message} ${JSON.stringify(e.params)}`);
  checked++;
  return doc;
}

const chronDoc = validate('data/chronologies.json', 'chronology');
const srcDoc = validate('data/sources.json', 'source');
const chronIds = new Set(chronDoc.chronologies.map((c) => c.id));
const srcIds = new Set(srcDoc.sources.map((s) => s.id));
const kingDoc = existsSync(join(root, 'data/king-lists.json')) ? validate('data/king-lists.json', 'king-lists') : null;
if (chronIds.size !== chronDoc.chronologies.length) err('data/chronologies.json', 'duplicate chronology id');
if (srcIds.size !== srcDoc.sources.length) err('data/sources.json', 'duplicate source id');
{
  const srcById = new Map(srcDoc.sources.map((s) => [s.id, s]));
  const walk = (field) => {
    for (const s of srcDoc.sources) {
      if (!s[field]) continue;
      if (!srcById.has(s[field])) err('data/sources.json', `${s.id}: ${field} "${s[field]}" is not a source`);
      const seen = new Set([s.id]);
      let cur = s[field];
      while (cur) {
        if (seen.has(cur)) { err('data/sources.json', `${s.id}: ${field} cycle at "${cur}"`); break; }
        seen.add(cur);
        cur = srcById.get(cur)?.[field];
      }
    }
  };
  walk('series_parent');
  walk('parent');
  const hostOk = (platform, url) => {
    let host = '';
    try { host = new URL(url).host; } catch { return false; }
    if (platform === 'arj') return host === 'answersresearchjournal.org';
    if (platform === 'osf') return host === 'osf.io';
    if (platform === 'academia') return host === 'www.academia.edu' || host.endsWith('.academia.edu');
    return false;
  };
  for (const s of srcDoc.sources) {
    if (s.role === 'copy' && !s.copy_kind) err('data/sources.json', `${s.id}: a copy needs copy_kind`);
    if (s.role === 'copy' && !s.parent) err('data/sources.json', `${s.id}: a copy needs parent`);
    if (s.copy_kind && s.role !== 'copy') err('data/sources.json', `${s.id}: copy_kind is only for role copy`);
    if (s.role === 'copy') {
      const copyParent = srcById.get(s.parent);
      if (!copyParent || !['paper', 'response', 'copy'].includes(copyParent.role)) err('data/sources.json', `${s.id}: a copy parent must be a paper, a response, or a copy`);
    }
    if ((s.role === 'paper' || s.role === 'response') && !s.parent) err('data/sources.json', `${s.id}: ${s.role} needs parent`);
    if (s.role === 'series' && s.parent) err('data/sources.json', `${s.id}: a series header has no parent`);
    if (s.role && !s.platform) err('data/sources.json', `${s.id}: role needs platform`);
    if (s.parent && (s.role === 'paper' || s.role === 'response') && srcById.get(s.parent)?.role !== 'series') err('data/sources.json', `${s.id}: ${s.role} parent must be a series`);
    if (s.platform && !hostOk(s.platform, s.url)) err('data/sources.json', `${s.id}: ${s.platform} url must be on ${{ arj: 'answersresearchjournal.org', osf: 'osf.io', academia: 'academia.edu' }[s.platform] || 'a known host'}`);
    if (s.responds_to && s.role !== 'response') err('data/sources.json', `${s.id}: responds_to is only for a response`);
    if (s.role === 'response') {
      const kinds = [
        /\bReply\b/.test(s.title) ? 'Reply' : '',
        /\bResponse\b/.test(s.title) ? 'Response' : '',
        /\bComments?\b/.test(s.title) ? 'Comment' : '',
      ].filter(Boolean);
      if (kinds.length !== 1) err('data/sources.json', `${s.id}: a response title must use exactly one of Comment, Reply, or Response`);
    }
  }
  const walkResponds = (id, stack) => {
    const s = srcById.get(id);
    for (const tid of s?.responds_to || []) {
      const target = srcById.get(tid);
      if (!target) { err('data/sources.json', `${id}: responds_to "${tid}" is not a source`); continue; }
      if (target.role !== 'paper' && target.role !== 'response') err('data/sources.json', `${id}: responds_to "${tid}" must be a paper or a response`);
      if (target.platform !== s.platform) err('data/sources.json', `${id}: responds_to "${tid}" is on another platform`);
      if (target.parent !== s.parent) err('data/sources.json', `${id}: responds_to "${tid}" is outside this section`);
      if (target.role === 'paper' && !/^cfah-\d+$/.test(target.id)) err('data/sources.json', `${id}: responds_to paper "${tid}" has no CFAH paper number`);
      if (target.role === 'response') {
        if (stack.includes(tid)) err('data/sources.json', `${id}: responds_to cycle at "${tid}"`);
        else walkResponds(tid, [...stack, tid]);
      }
    }
  };
  for (const s of srcDoc.sources) if (s.role === 'response' && s.responds_to) walkResponds(s.id, [s.id]);
}
if (chronDoc.chronologies.filter((c) => c.primary).length !== 1) err('data/chronologies.json', 'exactly one chronology must be primary');
for (const c of chronDoc.chronologies) for (const r of c.references) if (!srcIds.has(r)) err('data/chronologies.json', `${c.id}: unknown source ${r}`);

const collections = { events: 'event', people: 'person', locations: 'location', maps: 'map' };
const records = {}; // id -> {rel, doc, kind}
for (const [dir, schema] of Object.entries(collections)) {
  const p = join(root, 'data', dir);
  if (!existsSync(p)) continue;
  for (const f of readdirSync(p).filter((f) => f.endsWith('.json')).sort()) {
    const rel = `data/${dir}/${f}`;
    const doc = validate(rel, schema);
    if (doc.id !== basename(f, '.json')) err(rel, `id "${doc.id}" does not match file name`);
    if (records[doc.id]) err(rel, `id "${doc.id}" already used by ${records[doc.id].rel}`);
    records[doc.id] = { rel, doc, kind: schema };
  }
}
for (const c of chronDoc.chronologies) for (const a of c.anchors) if (a.event_id && records[a.event_id]?.kind !== 'event') err('data/chronologies.json', `${c.id}: anchor event_id ${a.event_id} not found`);

const need = (rel, id, kind, field) => {
  if (id == null) return;
  const r = records[id];
  if (!r) err(rel, `${field}: unknown id "${id}"`);
  else if (kind && r.kind !== kind) err(rel, `${field}: "${id}" is a ${r.kind}, expected ${kind}`);
};
function checkEntries(rel, label, entries) {
  for (const e of entries || []) {
    if (!chronIds.has(e.source)) err(rel, `${label}: unknown chronology "${e.source}"`);
    if (e.source_text_id && !srcIds.has(e.source_text_id)) err(rel, `${label}: unknown source_text_id "${e.source_text_id}"`);
    if (e.source === 'cfah' && e.date !== null && !['anchor_point', 'table1_baseline', 'beckman_reply', 'paper_text'].includes(e.cfah_basis)) err(rel, `${label}: dated cfah entry needs cfah_basis`);
    // CFAH anchor point numbers and OSF preprint marking
    if (e.cfah_ap && !(e.source === 'cfah' && e.cfah_basis === 'anchor_point')) err(rel, `${label}: cfah_ap only belongs on a CFAH anchor_point entry`);
    if ((e.cfah_preprint || e.cfah_key) && e.source !== 'cfah') err(rel, `${label}: cfah_preprint/cfah_key only belong on cfah entries`);
    if (e.source === 'cfah' && e.date !== null) {
      const osf = /-osf$/.test(e.source_text_id || '');
      if (osf && !e.cfah_preprint) err(rel, `${label}: CFAH entry from an OSF preprint (${e.source_text_id}) must set cfah_preprint`);
      if (!osf && e.cfah_preprint) err(rel, `${label}: cfah_preprint set but source_text_id "${e.source_text_id}" is not an OSF (*-osf) source`);
      if (osf && !/OSF preprint/.test(e.citation || '')) err(rel, `${label}: OSF preprint entry must say "OSF preprint" in its citation`);
    }
    if (e.date !== null && !e.citation) err(rel, `${label}: dated entry without citation`);
    if (e.date === null && e.source === 'cfah' && !/pending CFAH reference/.test(e.note || '')) err(rel, `${label}: null cfah entry must note "pending CFAH reference"`);
  }
  // Reply to Beckman (tier 2): cites one of the three Griffith & White papers.
  const list = entries || [];
  for (const e of list) if (e.source === 'cfah' && e.cfah_basis === 'beckman_reply' && !/^griffith-beckman-reply-[123]$/.test(e.source_text_id || '')) err(rel, `${label}: beckman_reply entry must set source_text_id griffith-beckman-reply-1, -2, or -3`);
  // Tier 2 · CFAH non-anchor dates: stored in the documented order (CFAH-1 Table 1, then CFAH papers latest first, then the Reply to Beckman).
  { const want = orderCfah(list).filter((e) => e.source === 'cfah' && e.date != null), have = list.filter((e) => e.source === 'cfah' && e.date != null);
    if (want.some((e, i) => e !== have[i])) err(rel, `${label}: CFAH entries are not in the documented order (Tier 1 · CFAH anchor point, then Tier 2 · CFAH non-anchor dates: Table 1, CFAH papers latest first, Reply to Beckman); rerun node scripts/cfah/import.mjs`); }
  const cf = (entries || []).find((e) => e.source === 'cfah');
  return cf && cf.year_bc_ad != null ? cf.year_bc_ad : null;
}

// Scripture links: Berean Literal Bible on BibleHub only.
{
  const scan = (rel, node, path) => {
    if (Array.isArray(node)) return node.forEach((x, i) => scan(rel, x, `${path}[${i}]`));
    if (node && typeof node === 'object') {
      if (node.superseded_for_links_by) return; // a superseded source entry may keep its own (non-link) URL
      const scriptural = ['bible', 'masoretic-genealogy'].includes(node.source) || node.source_id === 'blb-biblehub';
      for (const [k, v] of Object.entries(node)) {
        if (typeof v === 'string') {
          if (isNonBlbScripture(v)) err(rel, `${path}.${k}: non-BLB Scripture link ${v} (use scripts/blb.mjs)`);
          else if (/^https?:\/\/(www\.)?biblehub\.com\/blb\//.test(v) && !isBlbUrl(v)) err(rel, `${path}.${k}: malformed BLB link ${v}`);
          else if (scriptural && ['link', 'url'].includes(k) && !isBlbUrl(v)) err(rel, `${path}.${k}: Scripture entry must link to the BLB, got ${v}`);
        } else scan(rel, v, `${path}.${k}`);
      }
    }
  };
  for (const { rel, doc } of Object.values(records)) {
    scan(rel, doc, '');
    for (const r of doc.scripture_refs || []) if (!blbFromOsis(r)) err(rel, `scripture_refs: "${r}" cannot be mapped to a BLB chapter`);
  }
  scan('data/chronologies.json', chronDoc, '');
  scan('data/sources.json', srcDoc, '');
}
const peopleById = {};
for (const { doc, kind } of Object.values(records)) if (kind === 'person') peopleById[doc.id] = doc;
let calculatedItems = new Map();
let calculatedGoverning = new Map();
try {
  const built = assertCalculatedCatalog(peopleById);
  calculatedItems = built.items;
  calculatedGoverning = built.governing;
} catch (e) { err('scripts/calculated/catalog.mjs', e.message); }
function kinCheck(rel, value, label) {
  if (value == null) return;
  const list = Array.isArray(value) ? value : [value];
  const seen = new Set();
  for (const item of list) {
    const id = typeof item === 'string' ? item : item?.id;
    if (typeof item === 'object') {
      if (item.uncertain !== true) err(rel, `${label}: a kin object is only for an uncertain link`);
      if (!srcIds.has(item.source)) err(rel, `${label}: unknown source "${item.source}"`);
    }
    if (seen.has(id)) err(rel, `${label}: duplicate "${id}"`);
    seen.add(id);
    need(rel, id, 'person', label);
  }
}
const sortingTargets = [];
for (const { rel, doc, kind } of Object.values(records)) {
  for (const id of doc.related || []) need(rel, id, null, 'related');
  for (const s of doc.sources || []) if (!srcIds.has(s)) err(rel, `sources: unknown source "${s}"`);
  for (const l of doc.free_source_links || []) if (!srcIds.has(l.source_id)) err(rel, `free_source_links: unknown source "${l.source_id}"`);
  if (doc.sorting_basis && !chronIds.has(doc.sorting_basis.chronology)) err(rel, 'sorting_basis: unknown chronology');
  if (kind === 'event') {
    doc.people.forEach((id) => need(rel, id, 'person', 'people'));
    doc.locations.forEach((id) => need(rel, id, 'location', 'locations'));
    doc.maps.forEach((id) => need(rel, id, 'map', 'maps'));
    checkEntries(rel, 'chronologies', doc.chronologies);
    sortingTargets.push({ rel, doc, entries: doc.chronologies, kind });
  }
  if (kind === 'person') {
    need(rel, doc.father, 'person', 'father');
    kinCheck(rel, doc.mother, 'mother');
    kinCheck(rel, doc.spouse, 'spouse');
    doc.children.forEach((id) => need(rel, id, 'person', 'children'));
    const expectCalc = calculatedItems.get(doc.id) || null;
    const gotCalc = doc.calculated || null;
    if (JSON.stringify(gotCalc) !== JSON.stringify(expectCalc)) err(rel, 'calculated dates do not match scripts/calculated/catalog.mjs; re-run node scripts/calculated/apply.mjs');
    (doc.events || []).forEach((id) => need(rel, id, 'event', 'events'));
    for (const [k, entries] of Object.entries(doc.dates)) checkEntries(rel, `dates.${k}`, entries);
    sortingTargets.push({ rel, doc, entries: doc.dates.birth || [], kind });
  }
  if (kind === 'location' || kind === 'map') (doc.maps || []).forEach((id) => need(rel, id, 'map', 'maps'));
  if (kind === 'map') (doc.locations || []).forEach((id) => need(rel, id, 'location', 'locations'));
}

// 4-tier sorting rule (scripts/sort-rule.mjs). People: tier birth, else reign start,
// else provisional, else one calculated year, else none.
const ruleTiers = (chronDoc.sorting_rule?.tiers || []).map((t) => t.tier).join(',');
if (ruleTiers !== TIERS.map((t) => t.tier).join(',')) err('data/chronologies.json', `sorting_rule tiers must be ${TIERS.map((t) => t.tier).join(' > ')}`);
for (const t of chronDoc.sorting_rule?.tiers || []) if (t.label !== TIER_LABEL[t.tier]) err('data/chronologies.json', `sorting_rule tier ${t.tier} label must be "${TIER_LABEL[t.tier]}" (Kevin, 2026-11-13)`);
const tierCount = {};
let reignStartCount = 0;
for (const { rel, doc, entries, kind } of sortingTargets) {
  const b = doc.sorting_basis;
  const exp = kind === 'person' ? personTierSort(doc) : tierPick(entries);
  tierCount[b.tier] = (tierCount[b.tier] || 0) + 1;
  if (kind === 'event' && b.slot) err(rel, 'events do not carry sorting_basis.slot');
  if (b.slot === 'reign_start') reignStartCount++;
  if (exp) {
    if (b.tier !== exp.tier || b.tier_rank !== exp.rank || b.chronology !== exp.chronology) err(rel, `sorting_basis should be tier ${exp.rank} "${exp.tier}" (${exp.chronology}), found "${b.tier}"/${b.tier_rank}/${b.chronology}`);
    if (doc.sorting_year !== exp.year) err(rel, `sorting_year should be ${exp.year} (tier ${exp.rank} ${exp.tier}${exp.slot === 'reign_start' ? ', reign start' : ''}), found ${doc.sorting_year}`);
    if (exp.slot === 'reign_start') {
      if (b.slot !== 'reign_start') err(rel, 'a reign-start sort must set sorting_basis.slot to "reign_start"');
      if (!['cfah', 'ussher-jones', 'ussher'].includes(exp.chronology)) err(rel, 'a reign-start sort may use only the four sort tiers');
    } else if (b.slot != null && b.slot !== 'birth') err(rel, `sorting_basis.slot "${b.slot}" does not match the birth year that sets the sort`);
  } else if (b.slot === 'reign_start' && b.tier !== 'calculated') {
    err(rel, 'sorting_basis.slot is reign_start, but no tier 1–4 year is stored on dates.reign');
  } else if (b.tier === 'derived') {
    const src = records[b.derived_from];
    if (!src) err(rel, `sorting_basis.derived_from "${b.derived_from}" not found`);
    else if (src.doc.sorting_basis?.tier === 'derived' || src.doc.sorting_basis?.tier === 'none') err(rel, 'derived_from must point at a record sorted by tiers 1-4');
    else if (doc.sorting_year !== src.doc.sorting_year) err(rel, `derived sorting_year ${doc.sorting_year} != ${b.derived_from} sorting_year ${src.doc.sorting_year}`);
    if (b.tier_rank !== null) err(rel, 'derived tier must have tier_rank null');
  } else if (b.tier === 'provisional') {
    // Generations (secondary) may only supply a PROVISIONAL sort where no tier 1-4 year exists.
    // Morecraft may do the same only for a record the Morecraft import created, and only where Generations gives no date either.
    const g = entries.find((e) => e.source === 'generations' && e.year_bc_ad != null && !e.superseded_by);
    const m = entries.find((e) => e.source === 'morecraft' && e.year_bc_ad != null);
    if (b.tier_rank !== null) err(rel, 'provisional tier must have tier_rank null');
    if (b.chronology === 'morecraft') {
      if (g) err(rel, 'provisional (morecraft) sort used although a dated generations entry exists; generations comes first');
      if (!doc.description?.startsWith('Added from the Morecraft import')) err(rel, 'morecraft may supply a provisional sort only for records the Morecraft import created');
      if (!m) err(rel, 'provisional (morecraft) tier needs a dated morecraft entry');
      else if (doc.sorting_year !== m.year_bc_ad) err(rel, `provisional sorting_year should be ${m.year_bc_ad} (first dated morecraft entry), found ${doc.sorting_year}`);
    } else if (b.chronology !== 'generations') err(rel, 'provisional tier must name chronology "generations" or "morecraft"');
    else if (!g) err(rel, 'provisional tier needs a dated generations entry');
    else if (doc.sorting_year !== g.year_bc_ad) err(rel, `provisional sorting_year should be ${g.year_bc_ad} (first dated, non-superseded generations entry), found ${doc.sorting_year}`);
  } else if (b.tier === 'calculated') {
    const gov = calculatedGoverning.get(doc.id);
    if (kind !== 'person') err(rel, 'tier "calculated" is only allowed for people');
    else if (!gov) err(rel, 'calculated sort used where no calculated year governs');
    else {
      if (b.tier_rank !== null) err(rel, 'calculated tier must have tier_rank null');
      if (b.chronology !== gov.source) err(rel, `calculated chronology should be "${gov.source}", found "${b.chronology}"`);
      if (b.slot !== gov.slot) err(rel, `calculated slot should be "${gov.slot}", found "${b.slot}"`);
      if (b.derived_from) err(rel, 'a calculated sort does not use derived_from');
      if (doc.sorting_year !== gov.year_bc_ad) err(rel, `calculated sorting_year should be ${gov.year_bc_ad}, found ${doc.sorting_year}`);
      if (b.note !== calculatedBasisNote(gov)) err(rel, 'calculated sort note does not match the arithmetic');
    }
  } else if (b.tier === 'none') {
    if (kind !== 'person') err(rel, 'tier "none" (null sorting_year) is only allowed for people; events need a derived sort');
    if (doc.sorting_year !== null) err(rel, 'tier "none" requires sorting_year null');
    if (b.tier_rank !== null) err(rel, 'tier "none" must have tier_rank null');
    if (calculatedGoverning.has(doc.id)) err(rel, `a calculated ${calculatedGoverning.get(doc.id).slot} should set the sort`);
  } else err(rel, `no tier 1-4 year available, but sorting_basis claims "${b.tier}"`);
}

// Secondary display chronologies must never drive sorting
const SORT_CHRONS = new Set(['cfah', 'ussher-jones', 'ussher']);
for (const t of chronDoc.sorting_rule?.tiers || []) if (!SORT_CHRONS.has(t.chronology)) err('data/chronologies.json', `sorting_rule tier uses non-sort chronology "${t.chronology}"`);
for (const c of chronDoc.chronologies) if ((c.id === 'jordan' || c.id === 'jordan-compilation') && (c.primary || !/SECONDARY DISPLAY/.test(c.description))) err('data/chronologies.json', `${c.id} must be a non-primary SECONDARY DISPLAY chronology`);
// Generations curriculum: secondary display chronology; never a sort tier, never overrides tiers 1-4.
{
  const gen = chronDoc.chronologies.find((c) => c.id === 'generations');
  if (gen && (gen.primary || !/SECONDARY DISPLAY/.test(gen.description))) err('data/chronologies.json', 'generations must be a non-primary SECONDARY DISPLAY chronology');
  const GEN_SRC = new Set(srcDoc.sources.filter((s) => /^generations-/.test(s.id)).map((s) => s.id));
  for (const { rel, doc, entries } of sortingTargets) {
    const b = doc.sorting_basis || {};
    if ((b.chronology === 'generations' || b.derived_from === 'generations') && b.tier !== 'provisional' && b.tier !== 'calculated') err(rel, 'generations may never set the sort except via the explicit "provisional" or "calculated" tier');
    const tierHit = doc.type === 'person' ? personTierSort(doc) : tierPick(entries);
    if (b.tier === 'provisional' && tierHit) err(rel, 'provisional (generations) sort used although a tier 1-4 year exists');
  }
  for (const { rel, doc } of Object.values(records)) {
    const all = [...(doc.chronologies || []), ...Object.values(doc.dates || {}).flat()];
    for (const e of all.filter((x) => x.source === 'generations')) {
      if (!GEN_SRC.has(e.source_text_id)) err(rel, `generations entry needs source_text_id of a generations-* source, got "${e.source_text_id}"`);
      if (e.date !== null && !/PDF p\. \d+/.test(e.citation || '')) err(rel, `generations entry "${e.date}" needs a "PDF p. N" page citation`);
      const src = srcDoc.sources.find((s) => s.id === e.source_text_id);
      if (src && e.link && !e.link.startsWith(src.url)) err(rel, `generations entry link must point at the original PDF (${src.url})`);
      if (e.superseded_by) {
        const nb = srcDoc.sources.find((s) => s.id === e.superseded_by);
        if (!nb || !GEN_SRC.has(e.superseded_by) || e.superseded_by === e.source_text_id) err(rel, `superseded_by "${e.superseded_by}" must be another generations-* source`);
        else if (!all.some((x) => x.source === 'generations' && x.source_text_id === e.superseded_by)) err(rel, `entry superseded by ${e.superseded_by}, but the record has no entry from it`);
        if (!e.edition_note) err(rel, 'superseded entry needs an edition_note');
      }
      if (src?.access === 'private-copy' && doc.free_source_links?.some((l) => l.source_id === src.id)) err(rel, `private copy ${src.id} may not be listed in free_source_links`);
    }
  }
}
// Morecraft (A Christian Survey of World History): secondary display chronology. Never a sort tier; it may supply a
// provisional sort only to records the Morecraft import created (checked with the provisional tier above).
{
  const mc = chronDoc.chronologies.find((c) => c.id === 'morecraft');
  if (mc && (mc.primary || !/SECONDARY DISPLAY/.test(mc.description))) err('data/chronologies.json', 'morecraft must be a non-primary SECONDARY DISPLAY chronology');
  const MC_SRC = new Set(srcDoc.sources.filter((s) => /^morecraft-/.test(s.id)).map((s) => s.id));
  for (const { rel, doc } of sortingTargets) { const b = doc.sorting_basis || {}; if ((b.chronology === 'morecraft' || b.derived_from === 'morecraft') && b.tier !== 'provisional' && b.tier !== 'calculated') err(rel, 'morecraft may never set the sort except via the explicit "provisional" or "calculated" tier'); }
  for (const { rel, doc } of Object.values(records)) {
    for (const e of [...(doc.chronologies || []), ...Object.values(doc.dates || {}).flat()].filter((x) => x.source === 'morecraft')) {
      if (!MC_SRC.has(e.source_text_id)) err(rel, `morecraft entry needs source_text_id of a morecraft-* source, got "${e.source_text_id}"`);
      if (!/PDF p\. \d+\)?$/.test(e.citation || '')) err(rel, 'morecraft entry needs a "(PDF p. N)" page citation');
      if (!e.date) err(rel, 'morecraft entry needs the date as printed');
      if (e.year_am != null) err(rel, 'morecraft gives no AM years');
      if ((e.note || '').length > 400) err(rel, 'morecraft note too long: the book is copyrighted, keep notes short and in our own words');
    }
    for (const id of MC_SRC) if (doc.free_source_links?.some((l) => l.source_id === id)) err(rel, `private copy ${id} may not be listed in free_source_links`);
  }
}
// Herodotus (The Histories, tr. Rawlinson): secondary display chronology; never sets the sort, never carries a BC year.
{
  const her = chronDoc.chronologies.find((c) => c.id === 'herodotus');
  if (her && (her.primary || !/SECONDARY DISPLAY/.test(her.description))) err('data/chronologies.json', 'herodotus must be a non-primary SECONDARY DISPLAY chronology');
  const HER_SRC = new Set(srcDoc.sources.filter((s) => /^herodotus-/.test(s.id)).map((s) => s.id));
  for (const { rel, doc } of sortingTargets) if ((doc.sorting_basis?.chronology === 'herodotus' || doc.sorting_basis?.derived_from === 'herodotus') && doc.sorting_basis?.tier !== 'calculated') err(rel, 'herodotus may never set the sort');
  for (const { rel, doc } of Object.values(records)) {
    for (const e of [...(doc.chronologies || []), ...Object.values(doc.dates || {}).flat()].filter((x) => x.source === 'herodotus')) {
      if (e.year_bc_ad != null || e.year_bc_ad_end != null || e.year_am != null) err(rel, 'herodotus entries record Herodotus\'s own words only: year_bc_ad/year_am must be null (put derived years in the note, labelled DERIVED)');
      if (!HER_SRC.has(e.source_text_id)) err(rel, `herodotus entry needs source_text_id of a herodotus-* source, got "${e.source_text_id}"`);
      if (!/Histories \d\.\d+/.test(e.citation || '') || !/PDF p\. \d+/.test(e.citation || '')) err(rel, 'herodotus entry needs a "Histories B.C" and "PDF p. N" citation');
      if (!(e.link || '').startsWith('https://en.wikisource.org/wiki/The_History_of_Herodotus_(Rawlinson)/Book_')) err(rel, 'herodotus entry link must point at the public-domain Wikisource text');
    }
    for (const l of doc.free_source_links || []) { const s = srcDoc.sources.find((x) => x.id === l.source_id); if (s?.access === 'private-copy') err(rel, `private copy ${s.id} may not be listed in free_source_links`); }
  }
}
let raleighDerivedSummary = '';
// Raleigh, The History of the World (1617): secondary display. Never sets the sort.
// year_bc_ad stays null. A display parenthetical is computed from Creation in 4032 BC and is not stored as a year.
{
  let raleighShown = 0;
  let raleighSkipped = 0;
  try { assertRaleighDerived(); } catch (e) { err('scripts/raleigh/derived-year.mjs', e.message); }
  if (ITALICS_NOTE !== 'Dates in italics are derived.') err('scripts/raleigh/derived-year.mjs', 'the italics note must read "Dates in italics are derived."');
  const buildSrc = readFileSync(join(root, 'site/build.mjs'), 'utf8');
  if (!buildSrc.includes('ITALICS_NOTE')) err('site/build.mjs', 'a page that shows an italic derived year must print ITALICS_NOTE');
  const ral = chronDoc.chronologies.find((c) => c.id === 'raleigh-history-of-the-world');
  if (ral && (ral.primary || !/SECONDARY DISPLAY/.test(ral.description))) err('data/chronologies.json', 'raleigh-history-of-the-world must be a non-primary SECONDARY DISPLAY chronology');
  if (ral && !/never sets sorting_year/.test(ral.description || '')) err('data/chronologies.json', 'raleigh description must say it never sets sorting_year');
  if (!ral) err('data/chronologies.json', 'raleigh-history-of-the-world is missing');
  if (ral && (!/4032/.test(ral.year_conventions || '') || !/4031/.test(ral.year_conventions || ''))) err('data/chronologies.json', 'raleigh year_conventions must state the 4032 BC display anchor and the 4031 BC Julian Period difference');
  for (const { rel, doc } of sortingTargets) if ((doc.sorting_basis?.chronology === 'raleigh-history-of-the-world' || doc.sorting_basis?.derived_from === 'raleigh-history-of-the-world') && doc.sorting_basis?.tier !== 'calculated') err(rel, 'raleigh-history-of-the-world may never set the sort');
  for (const { rel, doc } of Object.values(records)) {
    for (const e of [...(doc.chronologies || []), ...Object.values(doc.dates || {}).flat()]) {
      for (const problem of raleighDerivedProblems(e)) err(rel, problem);
      if (e.source !== RALEIGH_SOURCE) continue;
      if (e.year_bc_ad != null || e.year_bc_ad_end != null) err(rel, 'raleigh entries keep year_bc_ad null; the derived year is display text only');
      if (e.source_text_id !== 'raleigh-history-of-the-world-1617') err(rel, `raleigh entry needs source_text_id raleigh-history-of-the-world-1617, got "${e.source_text_id}"`);
      if (!/1617/.test(e.citation || '') || !(/Chronological Table/.test(e.citation || '') || /Book /.test(e.citation || '') || /Preface/.test(e.citation || ''))) err(rel, 'raleigh citation must name the 1617 text and a Book, the Preface, or the Chronological Table');
      if (!e.date) err(rel, 'raleigh entry needs the words as printed');
      const shown = raleighAmDisplay(e.year_am, e.year_am_end);
      if (shown.text) raleighShown += 1;
      else raleighSkipped += 1;
    }
  }
  const appJs = readFileSync(join(root, 'site/src/app.js'), 'utf8');
  if (!appJs.includes(RALEIGH_DERIVED_NOTE)) err('site/src/app.js', 'timeline tooltip is missing the Raleigh derived-year note');
  const table = loadChronologicalTable();
  try { assertJulianSplit(); } catch (e) { err('scripts/raleigh/table.mjs', e.message); }
  const report = yearColumnReport(table);
  if (report.missing) err('sources/raleigh/A10357.earlyprint-unadorned.xml', `${report.missing} chronological-table section(s) have no Julian/World year column`);
  for (const flag of report.flags) if (flag.badge === 'mismatch') err('sources/raleigh/A10357.earlyprint-unadorned.xml', `${flag.sig}: ${flag.flag} (${flag.text})`);
  let floodCell = false;
  for (const section of table.sections) {
    const idx = yearColumnIndex(section);
    for (const row of section.rows) {
      const cell = idx >= 0 ? row.cells[idx] : null;
      if (!cell || cell.covered) continue;
      const ann = annotateWorldYear(cell.original || '');
      if ((cell.original || '').includes('2338 1656') && ann.text.includes('AM 1656') && ann.html.includes('<em>2377 BC</em>')) floodCell = true;
    }
  }
  if (!floodCell) err('sources/raleigh/A10357.earlyprint-unadorned.xml', 'Flood year cell 2338 1656 does not show AM 1656 and <em>2377 BC</em>');
  const floodDoc = records['the-flood']?.doc;
  const floodRows = [...(floodDoc?.chronologies || [])].filter((e) => e.source === RALEIGH_SOURCE && e.year_am === 1656);
  if (floodRows.length < 1) err('data/events/the-flood.json', 'expected a Raleigh Flood entry at AM 1656');
  for (const e of floodRows) {
    const shown = raleighAmDisplay(e.year_am, e.year_am_end);
    if (!shown.text?.includes('AM 1656') || !shown.html?.includes('<em>2377 BC</em>')) err('data/events/the-flood.json', `Raleigh Flood display is "${shown.text}" / "${shown.html}"`);
  }
  const skipped = report.flags.filter((f) => f.badge !== 'mismatch');
  raleighDerivedSummary = `Raleigh derived display: ${raleighShown} chronology entries show a derived year, ${raleighSkipped} flagged with none. Table year cells: ${report.derived} derived (${report.derivedNoted} of them also flagged), ${report.flagged} not derived, ${report.plain} empty.`;
  if (skipped.length) {
    raleighDerivedSummary += ` Noted or not derived: ${skipped.map((f) => `${f.sig} [${f.badge}] "${String(f.text).replace(/\s+/g, ' ')}"`).join('; ')}.`;
  }
}
// Cory, Ancient Fragments (1876 Hodges): secondary display. Durations and sari, never a BC year, never a sort.
{
  const cory = chronDoc.chronologies.find((c) => c.id === 'cory');
  if (cory && (cory.primary || !/SECONDARY DISPLAY/.test(cory.description))) err('data/chronologies.json', 'cory must be a non-primary SECONDARY DISPLAY chronology');
  const CORY_SRC = new Set(srcDoc.sources.filter((s) => /^cory-/.test(s.id)).map((s) => s.id));
  for (const { rel, doc } of sortingTargets) if ((doc.sorting_basis?.chronology === 'cory' || doc.sorting_basis?.derived_from === 'cory') && doc.sorting_basis?.tier !== 'calculated') err(rel, 'cory may never set the sort');
  for (const { rel, doc } of Object.values(records)) {
    for (const e of [...(doc.chronologies || []), ...Object.values(doc.dates || {}).flat()].filter((x) => x.source === 'cory')) {
      if (e.year_bc_ad != null || e.year_bc_ad_end != null || e.year_am != null) err(rel, 'cory entries record the edition\'s own words only: year_bc_ad, year_bc_ad_end and year_am must be null (put derived years in the note, labelled DERIVED)');
      if (!CORY_SRC.has(e.source_text_id)) err(rel, `cory entry needs source_text_id of a cory-* source, got "${e.source_text_id}"`);
      if (!/p\. \d+/.test(e.citation || '')) err(rel, 'cory entry needs a "p. N" citation');
      if (!(e.link || '').startsWith('https://archive.org/details/corysancientfrag00coryuoft/')) err(rel, 'cory entry link must point at the public-domain Internet Archive scan');
    }
  }
}
// Shuckford, Sacred and Profane History (1819 Creighton), vol. 1: secondary display. Never sets the sort.
{
  const sh = chronDoc.chronologies.find((c) => c.id === 'shuckford');
  if (sh && (sh.primary || !/SECONDARY DISPLAY/.test(sh.description))) err('data/chronologies.json', 'shuckford must be a non-primary SECONDARY DISPLAY chronology');
  const SH_SRC = new Set(srcDoc.sources.filter((s) => /^shuckford-/.test(s.id)).map((s) => s.id));
  for (const { rel, doc } of sortingTargets) if ((doc.sorting_basis?.chronology === 'shuckford' || doc.sorting_basis?.derived_from === 'shuckford') && doc.sorting_basis?.tier !== 'calculated') err(rel, 'shuckford may never set the sort');
  for (const { rel, doc } of Object.values(records)) {
    for (const e of [...(doc.chronologies || []), ...Object.values(doc.dates || {}).flat()].filter((x) => x.source === 'shuckford')) {
      if (!SH_SRC.has(e.source_text_id)) err(rel, `shuckford entry needs source_text_id of a shuckford-* source, got "${e.source_text_id}"`);
      if (!/1819/.test(e.citation || '') || !/p\. \d+/.test(e.citation || '')) err(rel, 'shuckford entry needs an 1819 citation with a printed page');
      if (!(e.link || '').startsWith('https://archive.org/details/sacredprofanehis01shuc/page/n')) err(rel, 'shuckford entry link must point at the 1819 Internet Archive scan');
      if (e.year_bc_ad != null && !/before Christ|before our Saviour/i.test(e.date || '')) err(rel, 'shuckford may store a BC year only when the printed words are “before Christ” or “before our Saviour”');
      if (e.year_am != null && e.year_bc_ad != null) err(rel, 'shuckford entry stores Anno Mundi or a printed BC year, not both');
    }
  }
}
// Hales, A New Analysis of Chronology (1830, 2nd ed.): secondary display. He prints B.C. Never sets the sort.
{
  const hales = chronDoc.chronologies.find((c) => c.id === 'hales');
  if (hales && (hales.primary || !/SECONDARY DISPLAY/.test(hales.description))) err('data/chronologies.json', 'hales must be a non-primary SECONDARY DISPLAY chronology');
  const HALES_SRC = new Set(srcDoc.sources.filter((s) => /^hales-/.test(s.id)).map((s) => s.id));
  for (const { rel, doc } of sortingTargets) if ((doc.sorting_basis?.chronology === 'hales' || doc.sorting_basis?.derived_from === 'hales') && doc.sorting_basis?.tier !== 'calculated') err(rel, 'hales may never set the sort');
  for (const { rel, doc } of Object.values(records)) {
    for (const e of [...(doc.chronologies || []), ...Object.values(doc.dates || {}).flat()].filter((x) => x.source === 'hales')) {
      if (!HALES_SRC.has(e.source_text_id)) err(rel, `hales entry needs source_text_id of a hales-* source, got "${e.source_text_id}"`);
      if (!/1830/.test(e.citation || '') || !/vol\. /.test(e.citation || '') || !/p\. /.test(e.citation || '')) err(rel, 'hales entry needs an 1830 citation with a volume and a page');
      if (!/^https:\/\/archive\.org\/details\/newanalysisofchr0[1-4]hale\/page\/n\d+\/mode\/1up$/.test(e.link || '')) err(rel, 'hales entry link must point at a full-view page of the 1830 Internet Archive scan');
      if (e.year_am != null) err(rel, 'hales entries in this pass store no Anno Mundi: year_am must be null (a printed B.C. year is year_bc_ad; Anno Mundi is not converted)');
      if (e.year_bc_ad != null && !(e.date || '').includes(String(Math.abs(e.year_bc_ad)))) err(rel, 'hales year_bc_ad must be the B.C. digits printed in the quotation');
    }
  }
}
// Jones 21st ed. (2019): display-only comparison. Never a sort tier. Kevin, 2026-10-28.
{
  const J19 = 'jones-2019';
  const J19_SRC = 'jones-chronology-ot-2019';
  const ARCHIVE = 'https://web.archive.org/web/20221023135542/https://www.floydnolenjonesministries.com/files/135786316.pdf';
  const j19 = chronDoc.chronologies.find((c) => c.id === J19);
  if (!j19) err('data/chronologies.json', 'jones-2019 is missing');
  else if (j19.primary || !/SECONDARY DISPLAY/.test(j19.description)) err('data/chronologies.json', 'jones-2019 must be a non-primary SECONDARY DISPLAY chronology');
  if (j19 && !/never sets sorting_year/.test(j19.description || '')) err('data/chronologies.json', 'jones-2019 description must say it never sets sorting_year');
  if (!/jones-2019/.test(chronDoc.sorting_rule?.description || '')) err('data/chronologies.json', 'sorting_rule must list jones-2019 among the display chronologies that never set sorting_year');
  const src = srcDoc.sources.find((s) => s.id === J19_SRC);
  if (!src) err('data/sources.json', 'jones-chronology-ot-2019 is missing');
  else {
    if (src.url !== ARCHIVE) err('data/sources.json', 'jones-chronology-ot-2019 url must be the Archive.org copy only');
    if ((src.alt_urls || []).length) err('data/sources.json', 'jones-chronology-ot-2019 must have no other link');
  }
  if (isJones23({ source: J19, source_text_id: J19_SRC, citation: '21st ed. (2019)' })) err('scripts/sort-rule.mjs', 'isJones23 must not treat jones-2019 as the 23rd edition');
  if (isJones23({ source: 'ussher-jones', source_text_id: J19_SRC, citation: 'Jones, 21st ed. (Master Books, 2019)' })) err('scripts/sort-rule.mjs', 'a 21st-edition citation must not count as the 23rd edition');
  if (TIERS.some((t) => t.match({ source: J19, year_bc_ad: 30 }))) err('scripts/sort-rule.mjs', 'jones-2019 matches a sort tier');
  const drop = (e) => e.source === J19 || e.source_text_id === J19_SRC;
  const sig = (p) => (p ? `${p.tier}|${p.rank}|${p.chronology}|${p.year}|${p.slot || ''}` : '');
  for (const { rel, doc, kind } of sortingTargets) {
    const b = doc.sorting_basis || {};
    if ((b.chronology === J19 || b.derived_from === J19) && b.tier !== 'calculated') err(rel, 'jones-2019 may never set the sort');
    if (doc.standby?.source_chronology === J19) err(rel, 'jones-2019 may never set a standby placement');
    const full = kind === 'person' ? personTierSort(doc) : tierPick(doc.chronologies);
    let bare;
    if (kind === 'person') {
      const dates = {};
      for (const [slot, list] of Object.entries(doc.dates || {})) dates[slot] = (list || []).filter((e) => !drop(e));
      bare = personTierSort({ ...doc, dates });
    } else bare = tierPick((doc.chronologies || []).filter((e) => !drop(e)));
    if (full?.entry?.source === J19 || full?.entry?.source_text_id === J19_SRC) err(rel, 'the tier sort comes from the 21st edition (2019)');
    if (sig(full) !== sig(bare)) err(rel, 'removing the 21st edition (2019) would change the sort');
  }
  for (const { rel, doc } of Object.values(records)) {
    const all = [...(doc.chronologies || []), ...Object.values(doc.dates || {}).flat()];
    for (const e of all.filter((x) => x.source === 'ussher-jones')) {
      if (e.source_text_id === J19_SRC) err(rel, 'a ussher-jones entry must not cite the 21st edition; jones-2019 is display only');
    }
    for (const e of all.filter((x) => x.source === J19)) {
      if (e.source_text_id !== J19_SRC) err(rel, `jones-2019 entry needs source_text_id ${J19_SRC}, got "${e.source_text_id}"`);
      if (!/21st ed/.test(e.citation || '') || !/2019/.test(e.citation || '') || !/p\. \d+/.test(e.citation || '')) err(rel, 'jones-2019 entry needs a 21st ed. (2019) citation with a printed page');
      if (e.link !== ARCHIVE) err(rel, 'jones-2019 entry link must be the Archive.org copy');
      if (e.year_am == null || e.year_bc_ad == null) err(rel, 'jones-2019 entry needs both year_am and year_bc_ad');
      const gov = all.find((x) => x.source === 'ussher-jones' && x.source_text_id === 'jones-chronology-ot-2026');
      if (gov && e.year_am === gov.year_am && e.year_bc_ad === gov.year_bc_ad) err(rel, 'jones-2019 agrees with the 23rd edition and must not be stored');
    }
  }
}
// Dynasty of Slaves (BLK SHP Scott, 2026): display only. Never a sort tier, and not provisional.
{
  const DOS = 'dynasty-of-slaves';
  const DOS_SRC = 'dynasty-of-slaves-2026';
  const LISTING = 'https://books.google.com/books/about/Dynasty_of_Slaves.html?id=vqoO0gEACAAJ';
  const dos = chronDoc.chronologies.find((c) => c.id === DOS);
  if (!dos) err('data/chronologies.json', 'dynasty-of-slaves is missing');
  else {
    if (dos.primary || !/SECONDARY DISPLAY/.test(dos.description)) err('data/chronologies.json', 'dynasty-of-slaves must be a non-primary SECONDARY DISPLAY chronology');
    if (!/never sets or overrides a sort year/.test(dos.description || '')) err('data/chronologies.json', 'dynasty-of-slaves description must say it never sets a sort year');
    if (dos.sort_priority !== 18) err('data/chronologies.json', 'dynasty-of-slaves sort_priority must be 18 so it does not outrank a printed year already stored');
  }
  if ((chronDoc.sorting_rule?.tiers || []).some((t) => t.chronology === DOS || t.tier === DOS)) err('data/chronologies.json', 'dynasty-of-slaves must not be a sort tier');
  if (!/dynasty-of-slaves/.test(chronDoc.sorting_rule?.description || '')) err('data/chronologies.json', 'sorting_rule must list dynasty-of-slaves among the display chronologies that never set sorting_year');
  const src = srcDoc.sources.find((s) => s.id === DOS_SRC);
  if (!src) err('data/sources.json', 'dynasty-of-slaves-2026 is missing');
  else {
    if (src.access !== 'private-copy') err('data/sources.json', 'dynasty-of-slaves-2026 must be private-copy');
    if (src.url !== LISTING) err('data/sources.json', 'dynasty-of-slaves-2026 url must be the Google Books listing');
    if ((src.alt_urls || []).length) err('data/sources.json', 'dynasty-of-slaves-2026 must have no other link');
    if ((src.authors || []).join(' ') !== 'BLK SHP Scott') err('data/sources.json', 'dynasty-of-slaves-2026 author must be the printed name BLK SHP Scott');
    if (/Proton|proton\.me|private-src|drive\.google/i.test(`${src.license_note} ${src.note} ${src.url}`)) err('data/sources.json', 'dynasty-of-slaves-2026 must not name a private path');
    // Kevin, 2026-11-11: BLK SHP Scott is the pen name and stays the identifier; a note points to Scott Magdalein.
    if (!/BLK SHP Scott is the pen name of Scott Magdalein/.test(src.note || '')) err('data/sources.json', 'dynasty-of-slaves-2026 note must say BLK SHP Scott is the pen name of Scott Magdalein');
  }
  for (const { rel, doc } of sortingTargets) {
    const b = doc.sorting_basis || {};
    if ((b.chronology === DOS || b.derived_from === DOS) && b.tier !== 'calculated') err(rel, 'dynasty-of-slaves may never set the sort');
  }
  for (const { rel, doc } of Object.values(records)) {
    const all = [...(doc.chronologies || []), ...Object.values(doc.dates || {}).flat()];
    for (const e of all.filter((x) => x.source === DOS)) {
      if (e.source_text_id !== DOS_SRC) err(rel, `dynasty-of-slaves entry needs source_text_id ${DOS_SRC}, got "${e.source_text_id}"`);
      if (!/Dynasty of Slaves, (Introduction|Chapter [1-8]|Epilogue|Appendix), \S/.test(e.citation || '')) err(rel, 'dynasty-of-slaves citation needs the chapter and a section');
      if (/private-src|Proton|proton\.me|drive\.google|line \d+/i.test(`${e.citation} ${e.note} ${e.date}`)) err(rel, 'dynasty-of-slaves entry must not cite a private path or a file line');
      if (!e.date) err(rel, 'dynasty-of-slaves entry needs the date as printed');
      if (e.year_am != null) err(rel, 'dynasty-of-slaves gives no AM years');
      if (e.year_bc_ad != null && !(e.date || '').includes(String(Math.abs(e.year_bc_ad)))) err(rel, 'dynasty-of-slaves year_bc_ad must be digits printed in the date phrase');
      if (e.year_bc_ad_end != null && !(e.date || '').includes(String(Math.abs(e.year_bc_ad_end)))) err(rel, 'dynasty-of-slaves year_bc_ad_end must be digits printed in the date phrase');
      if ((e.note || '').length > 400) err(rel, 'dynasty-of-slaves note too long: the book is copyrighted, keep notes short and in our own words');
      if (e.link !== LISTING && !isBlbUrl(e.link)) err(rel, 'dynasty-of-slaves link must be the listing or a BLB chapter');
    }
    if (doc.free_source_links?.some((l) => l.source_id === DOS_SRC)) err(rel, 'private copy dynasty-of-slaves-2026 may not be listed in free_source_links');
  }
}
// Gertoux 2015 (HAL hal-03207471v4): display only. Never a sort tier, and not provisional.
{
  const G = 'gertoux';
  const G_SRC = 'gertoux-2015';
  const HAL = 'https://hal.science/hal-03207471v4';
  const g = chronDoc.chronologies.find((c) => c.id === G);
  if (!g) err('data/chronologies.json', 'gertoux is missing');
  else {
    if (g.primary || !/SECONDARY DISPLAY/.test(g.description)) err('data/chronologies.json', 'gertoux must be a non-primary SECONDARY DISPLAY chronology');
    if (!/never sets or overrides a sort year/.test(g.description || '')) err('data/chronologies.json', 'gertoux description must say it never sets a sort year');
    if (g.sort_priority !== 19) err('data/chronologies.json', 'gertoux sort_priority must be 19 so it does not outrank a printed year already stored');
  }
  if ((chronDoc.sorting_rule?.tiers || []).some((t) => t.chronology === G || t.tier === G)) err('data/chronologies.json', 'gertoux must not be a sort tier');
  if (!/gertoux/.test(chronDoc.sorting_rule?.description || '')) err('data/chronologies.json', 'sorting_rule must list gertoux among the display chronologies that never set sorting_year');
  const src = srcDoc.sources.find((s) => s.id === G_SRC);
  if (!src) err('data/sources.json', 'gertoux-2015 is missing');
  else {
    if (src.access !== 'free-to-read') err('data/sources.json', 'gertoux-2015 must be free-to-read');
    if (src.url !== HAL) err('data/sources.json', 'gertoux-2015 url must be the HAL v4 record');
    if (src.year !== '2015') err('data/sources.json', 'gertoux-2015 year must be 2015');
    if (!/HAL authorisation v1/.test(src.license_note || '')) err('data/sources.json', 'gertoux-2015 license_note must cite HAL authorisation v1');
  }
  for (const { rel, doc } of sortingTargets) {
    const b = doc.sorting_basis || {};
    if ((b.chronology === G || b.derived_from === G) && b.tier !== 'calculated') err(rel, 'gertoux may never set the sort');
  }
  for (const { rel, doc } of Object.values(records)) {
    const all = [...(doc.chronologies || []), ...Object.values(doc.dates || {}).flat()];
    for (const e of all.filter((x) => x.source === G)) {
      if (e.source_text_id !== G_SRC) err(rel, `gertoux entry needs source_text_id ${G_SRC}, got "${e.source_text_id}"`);
      if (!/HAL hal-03207471v4/.test(e.citation || '') || !/p{1,2}\. /.test(e.citation || '')) err(rel, 'gertoux citation needs HAL hal-03207471v4 and a printed page');
      if (e.link !== HAL) err(rel, 'gertoux entry link must be the HAL v4 record');
      if (!e.date) err(rel, 'gertoux entry needs the date as printed');
      if (e.year_am != null) err(rel, 'gertoux gives no AM years');
      if (e.year_bc_ad != null && !(e.date || '').includes(String(Math.abs(e.year_bc_ad)))) err(rel, 'gertoux year_bc_ad must be digits printed in the date phrase');
      if (e.year_bc_ad_end != null && !(e.date || '').includes(String(Math.abs(e.year_bc_ad_end)))) err(rel, 'gertoux year_bc_ad_end must be digits printed in the date phrase');
      if ((e.note || '').length > 400) err(rel, 'gertoux note too long: keep notes short and in our own words');
    }
  }
}
// Conventional dating display group (Kevin, 2026-11-12): display only. It never sets the sort, a provisional year,
// or a standby placement, and is not on the home timeline. Its dates show last, in their own block, on record pages.
{
  const CJ = 'data/chronologies.json';
  const groups = chronDoc.display_groups || [];
  const conv = groups.find((g) => g.id === 'conventional');
  const CONV_NOTE = 'These views are based on conventional dating practices.';
  if (!conv) err(CJ, 'display_groups must include the conventional group');
  else {
    if (conv.name !== 'Conventional dating') err(CJ, 'conventional group name must be "Conventional dating"');
    if (conv.sets_sort !== false || conv.on_home_timeline !== false) err(CJ, 'conventional group must have sets_sort false and on_home_timeline false');
    if (!(conv.note || '').startsWith(CONV_NOTE)) err(CJ, `conventional group note must begin "${CONV_NOTE}"`);
    if (!conv.chronologies.includes('dynasty-of-slaves')) err(CJ, 'conventional group must include dynasty-of-slaves');
  }
  const groupIds = new Set(groups.map((g) => g.id));
  if (groupIds.size !== groups.length) err(CJ, 'duplicate display group id');
  const members = new Set();
  for (const g of groups) {
    for (const id of g.chronologies) {
      const c = chronDoc.chronologies.find((x) => x.id === id);
      if (!c) { err(CJ, `display group ${g.id}: unknown chronology ${id}`); continue; }
      if (c.display_group !== g.id) err(CJ, `${id} must have display_group "${g.id}"`);
      if (c.primary) err(CJ, `${id} is in display group ${g.id} and may not be primary`);
      members.add(id);
    }
  }
  for (const c of chronDoc.chronologies) {
    if (c.display_group && !groupIds.has(c.display_group)) err(CJ, `${c.id}: unknown display_group ${c.display_group}`);
    if (c.display_group && !members.has(c.id)) err(CJ, `${c.id}: display_group ${c.display_group} does not list it`);
  }
  if ((chronDoc.sorting_rule?.tiers || []).some((t) => members.has(t.chronology) || groupIds.has(t.tier))) err(CJ, 'a display-group chronology may not be a sort tier');
  for (const { rel, doc } of sortingTargets) {
    const b = doc.sorting_basis || {};
    if (members.has(b.chronology) || members.has(b.derived_from)) err(rel, `${b.chronology || b.derived_from} is in the Conventional dating group and may never set the sort`);
  }
  for (const { rel, doc } of Object.values(records)) {
    if (members.has(doc.standby?.source_chronology)) err(rel, `${doc.standby.source_chronology} is in the Conventional dating group and may never set a standby placement`);
  }
}
for (const { rel, doc } of sortingTargets) if (['jordan', 'jordan-compilation'].some((j) => doc.sorting_basis?.chronology === j || doc.sorting_basis?.derived_from === j)) err(rel, 'sorting_basis may not use a secondary Jordan chronology');

// Masoretic Genesis 5 cross-check (KJV/MT figures: [id, age at named son, lifespan])
const GEN5 = [['adam',130,930],['seth',105,912],['enosh',90,905],['kenan',70,910],['mahalalel',65,895],['jared',162,962],['enoch',65,365],['methuselah',187,969],['lamech',182,777],['noah',500,950]];
let am = 0;
for (const [id, age, life] of GEN5) {
  const r = records[id];
  if (r) {
    const mt = (k) => (r.doc.dates[k] || []).find((e) => e.source === 'masoretic-genealogy');
    const b = mt('birth'); const d = mt('death') || mt('translated');
    if (!b || b.year_am !== am) err(r.rel, `MT birth should be AM ${am}, found ${b?.year_am}`);
    if (!d || d.year_am !== am + life) err(r.rel, `MT death/translation should be AM ${am + life}, found ${d?.year_am}`);
    if (r.doc.scripture_facts?.lifespan_years !== life) err(r.rel, `lifespan should be ${life}`);
  }
  am += age;
}
// Masoretic Genesis 11 cross-check (Shem's son Arphaxad AM 1658 = 2 years after the Flood; [id, age at named son, lifespan])
const GEN11 = [['arphaxad',35,438],['salah',30,433],['eber',34,464],['peleg',30,239],['reu',32,239],['serug',30,230],['nahor',29,148],['terah',null,205]];
let am11 = 1658;
for (const [id, age, life] of GEN11) {
  const r = records[id];
  if (r) {
    const mt = (k) => (r.doc.dates[k] || []).find((e) => e.source === 'masoretic-genealogy');
    const b = mt('birth'); const d = mt('death');
    if (!b || b.year_am !== am11) err(r.rel, `MT birth should be AM ${am11}, found ${b?.year_am}`);
    if (d && d.year_am !== am11 + life) err(r.rel, `MT death should be AM ${am11 + life}, found ${d?.year_am}`);
    if (r.doc.scripture_facts?.lifespan_years != null && r.doc.scripture_facts.lifespan_years !== life) err(r.rel, `lifespan should be ${life}`);
  }
  if (age != null) am11 += age;
}
// Name forms: data/name-forms.json. Letters must be the ones the citation quotes.
const NAME_HISTORY = new Set([
  'raleigh-history-of-the-world-1617', 'josephus-antiquities-whiston', 'herodotus-rawlinson-wikisource',
  'ussher-annals-1658', 'ussher-annals-transcription', 'annals-of-clonmacnoise-1896', 'cory-ancient-fragments-1876',
  // Kevin, 2026-11-08 (N28). The private-copy gate below still allows only the Herakles spelling already printed on Naamah.
  'johnson-genesis-characters-greek-art',
]);
const nameDoc = validate('data/name-forms.json', 'name-forms');
const seenNameIds = new Set();
for (const person of nameDoc.people || []) {
  if (seenNameIds.has(person.id)) err('data/name-forms.json', `duplicate person ${person.id}`);
  seenNameIds.add(person.id);
  if (records[person.id]?.kind !== 'person') err('data/name-forms.json', `${person.id}: not a person`);
  for (const f of person.forms) {
    const where = `${person.id} “${f.form}”`;
    if (!f.citation.includes(f.form)) err('data/name-forms.json', `${where}: citation does not contain the form`);
    if (!srcIds.has(f.source_text_id)) err('data/name-forms.json', `${where}: unknown source ${f.source_text_id}`);
    const src = srcDoc.sources.find((s) => s.id === f.source_text_id);
    if (src?.access === 'private-copy') {
      // Kevin, 2026-11-08 (N28): Herakles is already printed in the Naamah description.
      // The footnote quotes that sentence and links to the public listing, not the book.
      const heraklesOk = person.id === 'heracles' && f.form === 'Herakles'
        && f.source_text_id === 'johnson-genesis-characters-greek-art'
        && f.link === src.url
        && (records.naamah?.doc.description || '').includes('Herakles')
        && f.citation.includes('Herakles')
        && /not quoted/i.test(f.citation);
      if (!heraklesOk) err('data/name-forms.json', `${where}: private copy ${f.source_text_id} cannot witness a name`);
    }
    if (f.role === 'alternate' && f.script !== 'latin') err('data/name-forms.json', `${where}: an alternate spelling is in Latin letters`);
    if (f.role === 'rendering' && f.script !== 'greek') err('data/name-forms.json', `${where}: a later rendering is Greek`);
    if (f.role === 'original' && !['hebrew', 'aramaic', 'greek'].includes(f.script)) err('data/name-forms.json', `${where}: original language is Hebrew, Aramaic or Greek`);
    if ((f.script === 'hebrew' || f.script === 'aramaic') && !/[\u0590-\u05FF]/.test(f.form)) err('data/name-forms.json', `${where}: ${f.script} form has no Hebrew letters`);
    if (f.script === 'greek' && !/[\u0370-\u03FF\u1F00-\u1FFF]/.test(f.form)) err('data/name-forms.json', `${where}: Greek form has no Greek letters`);
    if (f.script === 'latin' && !/[A-Za-z]/.test(f.form)) err('data/name-forms.json', `${where}: Latin-letter form has no Latin letter`);
    if (f.witness === 'bible') {
      if (f.source_text_id !== 'stepbible-tipnr') err('data/name-forms.json', `${where}: a Bible form cites stepbible-tipnr`);
      if (!f.scripture_ref) err('data/name-forms.json', `${where}: a Bible form needs a scripture_ref`);
      else if (f.link !== blbFromOsis(f.scripture_ref)) err('data/name-forms.json', `${where}: link is not the BLB verse for ${f.scripture_ref}`);
    } else if (f.scripture_ref) err('data/name-forms.json', `${where}: scripture_ref is only for a Bible witness`);
    if (f.witness === 'history' && !NAME_HISTORY.has(f.source_text_id)) err('data/name-forms.json', `${where}: ${f.source_text_id} is not a history source for names`);
  }
}

const flood = records['the-flood'];
if (flood) {
  const mt = flood.doc.chronologies.find((e) => e.source === 'masoretic-genealogy');
  if (mt?.year_am !== 1056 + 600) err(flood.rel, `MT Flood should be AM 1656 (Noah born 1056 + 600), found ${mt?.year_am}`);
}

const counts = Object.entries(collections).map(([d, k]) => `${Object.values(records).filter((r) => r.kind === k).length} ${d}`).join(', ');
// CFAH chart gallery: data/cfah-charts.json (links only; images are never copied into the repo)
const chartDoc = validate('data/cfah-charts.json', 'cfah-charts');
const chartIds = new Set();
for (const c of chartDoc.charts || []) {
  if (chartIds.has(c.id)) err('data/cfah-charts.json', `duplicate chart id ${c.id}`);
  chartIds.add(c.id);
  if (!srcIds.has(c.source)) err('data/cfah-charts.json', `${c.id}: unknown source ${c.source}`);
  for (const r of c.related || []) if (!records[r]) err('data/cfah-charts.json', `${c.id}: related record ${r} not found`);
  if (c.thumbnail && !c.thumbnail.startsWith('https://assets.answersresearchjournal.org/')) err('data/cfah-charts.json', `${c.id}: thumbnails may only hotlink publicly served ARJ images`);
}

// Doré Bible illustrations (1866): data/illustrations/dore-1866.json. Images are linked through the
// Internet Archive IIIF Image API (v2 primary), never copied; every URL must be the one
// scripts/dore/urls.mjs builds from the file name. Record links name an existing person or event
// and say why. scripture_ref must map to a BLB chapter. Apocrypha files (an x after the number) are rejected.
let doreCount = 0;
{
  const samples = [
    ['001 The Creation of Light.jpg', { number: 1, suffix: '', title: 'The Creation of Light' }],
    ['009 Noah Curses Ham and Canaan.jpg', { number: 9, suffix: '', title: 'Noah Curses Ham and Canaan' }],
    ['117x Tobias and the Angel.jpg', { number: 117, suffix: 'x', title: 'Tobias and the Angel' }],
    ['136x Judas Maccabeus befoe the Army of Nicanor.jpg', { number: 136, suffix: 'x', title: 'Judas Maccabeus befoe the Army of Nicanor' }],
  ];
  for (const [name, want] of samples) {
    const got = parseDoreFileName(name);
    if (!got || got.number !== want.number || got.suffix !== want.suffix || got.title !== want.title) {
      err('scripts/dore/parse.mjs', `parseDoreFileName(${JSON.stringify(name)}) returned ${JSON.stringify(got)}`);
    }
  }
  if (parseDoreFileName('12 The Creation of Light.jpg') || parseDoreFileName('001NoSpace.jpg') || parseDoreFileName('001xNoSpace.jpg')) {
    err('scripts/dore/parse.mjs', 'parser accepted a file name that is not number, optional x, space, title, .jpg');
  }
  const rel = 'data/illustrations/dore-1866.json';
  if (existsSync(join(root, rel))) {
    const doc = validate(rel, 'illustrations');
    if (!srcIds.has(doc.source)) err(rel, `unknown source ${doc.source}`);
    const nums = new Set();
    for (const il of doc.illustrations || []) {
      const tag = `illustration ${il.number}`;
      if (nums.has(il.number)) err(rel, `${tag}: duplicate number`); nums.add(il.number);
      const parsed = parseDoreFileName(il.file);
      if (!parsed) err(rel, `${tag}: file name "${il.file}" is not a number, optional x, space, title, and .jpg`);
      else {
        if (parsed.suffix === 'x' || il.suffix === 'x') err(rel, `${tag}: Apocrypha file (x suffix) is not part of this set`);
        if (il.suffix !== parsed.suffix) err(rel, `${tag}: suffix must be the suffix parsed from the file name`);
        if (il.number !== parsed.number) err(rel, `${tag}: number does not match file name "${il.file}"`);
        if (il.title !== parsed.title) err(rel, `${tag}: title must be the file name after the number, suffix, and space`);
      }
      const u = doreUrls(il.file);
      for (const [k, want] of [['image', u.display], ['image_small', u.small], ['iiif_info', u.iiif_info], ['details_url', u.details]]) if (il[k] !== want) err(rel, `${tag}: ${k} must be ${want}`);
      if (!il.image.startsWith(IIIF_BASE)) err(rel, `${tag}: display image must come from the Archive.org IIIF Image API v2`);
      if (Math.abs(il.display_height - Math.round(DISPLAY_W * il.original_height / il.original_width)) > 1) err(rel, `${tag}: display_height must be ${DISPLAY_W} x original_height / original_width`);
      if (il.scripture_ref && !blbFromOsis(il.scripture_ref)) err(rel, `${tag}: scripture_ref "${il.scripture_ref}" cannot be mapped to a BLB chapter`);
      const ids = [];
      for (const link of il.records) {
        const r = link.id;
        ids.push(r);
        if (!records[r]) err(rel, `${tag}: record ${r} not found`);
        else if (!['person', 'event'].includes(records[r].kind)) err(rel, `${tag}: ${r} is a ${records[r].kind}; illustrations go on people and events`);
        else if (link.basis === 'event-depicted' && records[r].kind !== 'event') err(rel, `${tag}: ${r} is a person; event-depicted is for an event`);
        else if (link.basis === 'depicted' && records[r].kind !== 'person') err(rel, `${tag}: ${r} is an event; depicted is for a person`);
        else if (records[r].kind === 'event' && !['event-depicted', 'named-in-title'].includes(link.basis)) err(rel, `${tag}: ${r} is an event; use event-depicted, or named-in-title when the file title names that event`);
        if (link.basis === 'in-scripture-passage' || (records[r]?.kind === 'person' && !['named-in-title', 'depicted'].includes(link.basis))) {
          err(rel, `${tag}: ${r} person link basis "${link.basis}" is not allowed; use named-in-title or depicted`);
        }
        if (link.ref) err(rel, `${tag}: ${r} must not carry a ref`);
        if (link.basis === 'depicted') {
          if (typeof link.note !== 'string' || !link.note.trim()) err(rel, `${tag}: ${r} depicted needs a note saying who is shown and where`);
        } else if (link.note) err(rel, `${tag}: ${r} basis ${link.basis} must not carry a note`);
      }
      if (new Set(ids).size !== ids.length) err(rel, `${tag}: duplicate record id`);
      doreCount++;
    }
    if (doreCount === 220) {
      const x = (doc.illustrations || []).find((il) => /x/i.test(il.suffix) || /^\d{3}x /.test(il.file));
      if (x) err(rel, `illustration ${x.number}: x-suffix file slipped into the 220`);
    }
    const sizesRel = 'scripts/dore/sizes.json';
    if (existsSync(join(root, sizesRel))) {
      const sizes = JSON.parse(readFileSync(join(root, sizesRel), 'utf8'));
      const files = new Set();
      for (const il of doc.illustrations || []) {
        files.add(il.file);
        const s = sizes[il.file];
        if (!s) err(rel, `illustration ${il.number}: no measurement in ${sizesRel}`);
        else if (il.original_width !== s.width || il.original_height !== s.height) err(rel, `illustration ${il.number}: original size must match ${sizesRel} (${s.width}×${s.height})`);
      }
      for (const name of Object.keys(sizes)) {
        if (/^\d{3}x /.test(name)) err(sizesRel, `${name}: an x-suffix file must not be in the size cache`);
        else if (!files.has(name)) err(rel, `${name} is measured in ${sizesRel} but is not in the illustrations`);
      }
    }
  }
}

// Doré local thumbnails (site/static/img/dore/thumbs/NNN.webp, from scripts/dore/fetch-thumbs.mjs).
// Every plate in the data has one, unless listed in data/illustrations/dore-thumbs-pending.json; there are none for other numbers or for x-suffix (Apocrypha) files;
// only .webp; each at most 100 KB; the folder well under 5 MB; the stored width/height match the file.
// Guard against committed full-size images: no .jpg/.jpeg/.png/.webp/.gif over 100 KB anywhere under
// site/ or data/, except the verify screenshots (site/screenshots/) and the build output (site/dist/).
const THUMB_MAX = 100 * 1024;
let doreThumbs = 0;
let doreThumbBytes = 0;
let doreThumbsPending = 0;
{
  const webpSize = (buf) => {
    if (buf.length < 30 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
    const kind = buf.toString('ascii', 12, 16);
    if (kind === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (kind === 'VP8L') {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
    if (kind === 'VP8X') return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
    return null;
  };
  const rel = 'data/illustrations/dore-1866.json';
  const dir = join(root, DORE_THUMB_DIR);
  if (existsSync(join(root, rel))) {
    const doc = JSON.parse(readFileSync(join(root, rel), 'utf8'));
    const want = new Map((doc.illustrations || []).map((il) => [doreThumbName(il.number), il]));
    const have = existsSync(dir) ? readdirSync(dir) : [];
    // Deferred thumbnails (Archive.org IIIF failing on 2026-10-29): a plate may lack its thumbnail only if it
    // is listed in data/illustrations/dore-thumbs-pending.json. The list must be exactly the plates without one.
    const pendRel = 'data/illustrations/dore-thumbs-pending.json';
    const pending = new Map();
    if (existsSync(join(root, pendRel))) {
      const pd = JSON.parse(readFileSync(join(root, pendRel), 'utf8'));
      if (!Array.isArray(pd.plates)) err(pendRel, 'plates must be an array');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(pd.recorded_on || '')) err(pendRel, 'recorded_on must be a YYYY-MM-DD date');
      if (!pd.note) err(pendRel, 'note is required');
      if (pd.count !== (pd.plates || []).length) err(pendRel, `count ${pd.count} does not match ${(pd.plates || []).length} plates`);
      const byNum = new Map((doc.illustrations || []).map((il) => [il.number, il]));
      for (const p of pd.plates || []) {
        const il = byNum.get(p.number);
        const tag = `pending plate ${p.number}`;
        if (pending.has(p.number)) err(pendRel, `${tag}: listed twice`);
        pending.set(p.number, p);
        if (!il) { err(pendRel, `${tag}: no plate with this number in ${rel}`); continue; }
        if (p.file !== il.file || p.title !== il.title || p.details_url !== il.details_url) err(pendRel, `${tag}: file, title and details_url must match ${rel}`);
        if (have.includes(doreThumbName(p.number))) err(pendRel, `${tag}: has a thumbnail file; remove it from the pending list`);
        if (Object.hasOwn(il, 'thumb_width') || Object.hasOwn(il, 'thumb_height')) err(rel, `illustration ${p.number}: listed as pending, so it must not have thumb_width/thumb_height`);
      }
    }
    for (const name of have) {
      const p = `${DORE_THUMB_DIR}/${name}`;
      if (!/\.webp$/.test(name)) { err(p, 'only .webp files belong in the Doré thumbnail folder'); continue; }
      if (/x\.webp$/i.test(name)) err(p, 'no thumbnail for an x-suffix (Apocrypha) file');
      if (!want.has(name)) { err(p, 'no plate in the data has this number'); continue; }
      const buf = readFileSync(join(dir, name));
      doreThumbs++;
      doreThumbBytes += buf.length;
      if (buf.length > THUMB_MAX) err(p, `${buf.length} bytes; a thumbnail may be at most 100 KB`);
      const dim = webpSize(buf);
      const il = want.get(name);
      if (!dim) err(p, 'not a WebP file');
      else if (dim.width !== il.thumb_width || dim.height !== il.thumb_height) err(rel, `illustration ${il.number}: thumb_width/thumb_height ${il.thumb_width}×${il.thumb_height} do not match ${p} (${dim.width}×${dim.height})`);
    }
    for (const [name, il] of want) {
      if (have.includes(name)) {
        if (!Number.isInteger(il.thumb_width) || !Number.isInteger(il.thumb_height)) err(rel, `illustration ${il.number}: has ${DORE_THUMB_DIR}/${name} but no thumb_width/thumb_height`);
      } else if (!pending.has(il.number)) err(rel, `illustration ${il.number}: no thumbnail ${DORE_THUMB_DIR}/${name} and not listed in ${pendRel}; run npm run dore:thumbs`);
    }
    doreThumbsPending = pending.size;
    if (doreThumbBytes >= 5 * 1024 * 1024) err(DORE_THUMB_DIR, `${doreThumbBytes} bytes in total; the folder must stay well under 5 MB`);
  }
  const skip = new Set([join(root, 'site/dist'), join(root, 'site/screenshots')]);
  const walk = (d) => {
    if (!existsSync(d)) return;
    for (const ent of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, ent.name);
      if (ent.isDirectory()) { if (!skip.has(p) && ent.name !== 'node_modules') walk(p); continue; }
      if (!/\.(jpe?g|png|webp|gif)$/i.test(ent.name)) continue;
      const size = statSync(p).size;
      if (size > THUMB_MAX) err(p.slice(root.length + 1), `${size} bytes: images over 100 KB must not be committed under site/ or data/ (full-size images come from IIIF)`);
    }
  };
  walk(join(root, 'site'));
  walk(join(root, 'data'));
}

// King lists (CFAH pass, phase 3): every row links to an existing record of the right kind; ids unique; source known.
if (kingDoc) {
  const seen = new Set();
  for (const l of kingDoc.lists) {
    if (seen.has(l.id)) err('data/king-lists.json', `duplicate list id ${l.id}`); seen.add(l.id);
    if (!srcIds.has(l.source)) err('data/king-lists.json', `${l.id}: unknown source ${l.source}`);
    for (const e of l.entries) {
      if (e.person && records[e.person]?.kind !== 'person') err('data/king-lists.json', `${l.id}: person ${e.person} not found`);
      if (e.event && records[e.event]?.kind !== 'event') err('data/king-lists.json', `${l.id}: event ${e.event} not found`);
      if (!e.person && !e.event && !l.unrecorded_reason && !e.note) err('data/king-lists.json', `${l.id}: row "${e.name}" has no record and the list gives no unrecorded_reason`);
    }
  }
}
// Former event slugs. The build writes a 301 in site/dist/_redirects. An alias is not a record.
{
  const aliasOwner = new Map();
  for (const { rel, doc, kind } of Object.values(records)) {
    if (!doc.aliases) continue;
    if (kind !== 'event') err(rel, 'aliases belong only on events');
    for (const alias of doc.aliases) {
      if (records[alias]) err(rel, `alias "${alias}" is also a record id`);
      if (alias === doc.id) err(rel, `alias "${alias}" is the record's own id`);
      if (aliasOwner.has(alias)) err(rel, `alias "${alias}" is already used by ${aliasOwner.get(alias)}`);
      aliasOwner.set(alias, doc.id);
    }
  }
  if (!records['sennacherib-besieges-jerusalem']?.doc.aliases?.includes('sennacherib-first-invasion')) {
    err('data/events/sennacherib-besieges-jerusalem.json', 'must keep the alias sennacherib-first-invasion so /events/sennacherib-first-invasion/ redirects');
  }
  if (records['sennacherib-first-invasion']) err('data/events/sennacherib-first-invasion.json', 'the old slug is an alias, not a record');
}
// Standby placement: allowed only while sorting_year is null. It never sets the sort.
{
  const ctx = makeStandbyContext({
    records: Object.values(records).map((r) => r.doc),
    chronologies: chronDoc.chronologies,
    kingLists: kingDoc?.lists || [],
  });
  for (const { rel, doc, kind } of Object.values(records)) {
    if (kind !== 'person' && kind !== 'event') continue;
    const sb = doc.standby;
    if (sb && doc.sorting_year != null) err(rel, 'standby is allowed only when sorting_year is null');
    if (sb?.basis === 'source-printed') {
      if (sb.from_record != null) err(rel, 'source-printed standby must have from_record null');
      if (!chronIds.has(sb.source_chronology)) err(rel, `standby source_chronology "${sb.source_chronology}" is not a chronology`);
      else if (!hasPrintedYear(doc, sb.source_chronology, sb.year_bc_ad)) err(rel, `source-printed standby year ${sb.year_bc_ad} does not match a ${sb.source_chronology} entry`);
    } else if (sb?.basis === 'linked-record') {
      if (sb.source_chronology != null) err(rel, 'linked-record standby must have source_chronology null');
      const src = records[sb.from_record];
      if (!src) err(rel, `standby from_record "${sb.from_record}" not found`);
      else if (src.doc.sorting_year !== sb.year_bc_ad) err(rel, `standby year ${sb.year_bc_ad} != ${sb.from_record} sorting_year ${src.doc.sorting_year}`);
    }
    const expected = computeStandby(doc, ctx);
    if (JSON.stringify(sb ?? null) !== JSON.stringify(expected ?? null)) err(rel, 'standby does not match scripts/standby/compute.mjs; re-run it');
  }
}
// Raleigh accounts: each passage is his 1617 text, and each account names a person or an event.
{
  const rel = 'data/raleigh-accounts.json';
  const doc = validate(rel, 'raleigh-accounts');
  const corpus = normalizedDocumentText(loadXml(root));
  const byId = new Map();
  let lastOrder = 0;
  for (const p of doc.passages) {
    if (byId.has(p.id)) err(rel, `duplicate passage ${p.id}`);
    byId.set(p.id, p);
    if (p.order <= lastOrder) err(rel, `${p.id}: passages must be in book order`);
    lastOrder = p.order;
    if (p.passage !== normalizeWs(p.passage)) err(rel, `${p.id}: passage is not whitespace-normalised`);
    if (!corpus.includes(p.passage)) err(rel, `${p.id}: passage is not verbatim in the 1617 XML`);
    if (!/sig\./.test(p.citation) || !p.citation.includes(p.signature)) err(rel, `${p.id}: citation must name its signature`);
    if (p.signature_end !== p.signature && !p.citation.includes(p.signature_end)) err(rel, `${p.id}: citation must name the ending signature`);
  }
  const extracted = extractPassages(loadXml(root), { throughChapter: THROUGH_CHAPTER, book2Through: BOOK2_THROUGH, book3Through: BOOK3_THROUGH, book4Through: BOOK4_THROUGH, book4SectionThrough: BOOK4_SECTION_THROUGH, book5Through: BOOK5_THROUGH });
  for (const msg of alignStoredPassages(doc.passages, extracted)) err(rel, msg);
  for (const [recordId, ids] of Object.entries(doc.accounts)) {
    const rec = records[recordId];
    if (!rec || (rec.kind !== 'person' && rec.kind !== 'event')) err(rel, `${recordId}: account must name a person or an event`);
    let prev = 0;
    for (const id of ids) {
      const p = byId.get(id);
      if (!p) err(rel, `${recordId}: unknown passage ${id}`);
      else if (p.order <= prev) err(rel, `${recordId}: passages must stay in book order`);
      else prev = p.order;
    }
  }
}
{
  const rel = 'data/name-link-overrides.json';
  validate(rel, 'name-link-overrides');
  const peopleDocs = Object.values(records).filter((r) => r.kind === 'person').map((r) => r.doc);
  const formsById = Object.fromEntries((nameDoc.people || []).map((p) => [p.id, p.forms]));
  for (const msg of selfCheckNameLinks({ people: peopleDocs, nameForms: formsById })) err('scripts/names/link.mjs', msg);
  const review = buildNameLinkReview(root);
  for (const msg of review.problems) err(rel, msg);
  const reviewPath = join(root, 'docs/name-link-review.md');
  const current = existsSync(reviewPath) ? readFileSync(reviewPath, 'utf8') : '';
  if (current !== review.markdown) err('docs/name-link-review.md', 'does not match node scripts/names/link-review.mjs');
}
if (raleighDerivedSummary) console.log(raleighDerivedSummary);
if (errors.length) {
  console.error(`FAIL: ${errors.length} problem(s) in ${checked} files\n` + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
const standbyLine = standbySummaryLine(standbyCounts(Object.values(records).map((r) => r.doc)));
console.log(`PASS: ${checked} files valid (chronologies, sources, ${counts}, ${chartIds.size} CFAH charts, ${doreCount} Doré illustrations, ${doreThumbs} Doré thumbnails ${(doreThumbBytes / 1024).toFixed(0)} KB, ${doreThumbsPending} pending); cross-references, 4-tier sorting rule and MT Genesis 5 and 11 arithmetic consistent.`);
console.log('Sorting tiers used: ' + Object.entries(tierCount).map(([k, v]) => `${k}=${v}`).join(', '));
console.log(`Reign-start sorts: ${reignStartCount}`);
console.log(standbyLine);
