#!/usr/bin/env node
// Read-only coverage audit of the stored Raleigh body intake.
// The source of truth is extractPassages at the current through-values
// (the same range covered.mjs and validate.mjs use). This script writes nothing.
//
//   npm run raleigh:coverage
//   node scripts/raleigh/coverage-audit.mjs
//
// Exit 1 on a hard failure: a gap or duplicate passage id, stored text that
// is not the 1617 extract, an account pointing at a missing record or at a
// passage outside the extract, a Raleigh chronology year_bc_ad that is not
// null, a sorting_year set by Raleigh as a tier, an attached hand surface
// that is not verbatim in its passage, a name-form quote that is not in its
// passage and is not one of the table cells listed under Mismatches, or a
// stored passage (other than the ten Kevin omitted from the modern edition,
// N113) with no modern-file target.
// A count that does not match the pass-log cumulative line is a hard failure
// when this script is counting the same thing the line counts. A difference
// of definition is printed under Mismatches, with the records named, and
// does not by itself fail the run.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  extractPassages,
  loadXml,
  alignStoredPassages,
  normalizeWs,
  THROUGH_CHAPTER,
  BOOK2_THROUGH,
  BOOK3_THROUGH,
  BOOK4_THROUGH,
  BOOK4_SECTION_THROUGH,
  BOOK5_THROUGH,
} from './xml-text.mjs';
import { handEntries } from './hand-attach.mjs';
import { loadChronologicalTable } from './table.mjs';
import { EXCISED_PASSAGES } from './modern-edition.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const DATA = join(root, 'data');
const RALEIGH = 'raleigh-history-of-the-world';
const RALEIGH_TEXT = 'raleigh-history-of-the-world-1617';
const CREATED = "Named in Raleigh's History of the World (1617).";
const YEAR_WORD = '(?:yeare?s?|yeeres?)';
const WORLD_PHRASE = new RegExp(`${YEAR_WORD} of the world|world'?s (?:yeare?|yeere)|an\\.?\\s*mundi|anno mundi|age of the world`, 'i');
const PASS1_FORM_NOTE = 'Spelling only. This section gives him no year, age, or reign.';
const PASS2_FORM_NOTE = 'Spelling in the body. The year on the person is a separate statement.';
const EXTRA_FORM_NOTE = 'Spelling only. The form is the one printed in the cited passage.';

function printsWorldYear(text) {
  if (!text) return false;
  if (WORLD_PHRASE.test(text)) return true;
  // "he left the World in the yeere thereof 2019" (ninus). The word World
  // is in the same date, and "yeere thereof" points at it.
  return /\bworld\b/i.test(text) && new RegExp(`\\b${YEAR_WORD}\\s+thereof\\b`, 'i').test(text);
}

function foldTableLetters(text) {
  // {gap} braces, an ASCII period, and the square period ▪ the table uses in "Syl▪ Amulius".
  return normalizeWs(String(text || '')).replace(/[{}.▪·]/g, '');
}

// Per-pass additions in docs/raleigh-body-pass-log.md. There is no pass 17.
const PASS_DATED = [4, 27, 4, 2, 3, 29, 21, 9, 7, 15, 8, 32, 2, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const PASS_PEOPLE = [0, 0, 271, 73, 40, 28, 46, 22, 46, 101, 119, 61, 66, 203, 177, 117, 168, 158, 180, 212, 164, 69, 110, 165, 127];
const PASS_FORMS = [1, 4, 231, 47, 20, 45, 21, 22, 25, 32, 67, 75, 55, 114, 94, 136, 147, 87, 53, 104, 79, 21, 63, 118, 50];
const LOG = {
  dated: 167,
  people: 2723,
  forms: 1711,
  passages: 5386,
  accounts: 3247,
};

const hard = [];
const notes = [];
const mismatches = [];
const fail = (msg) => hard.push(msg);
const note = (msg) => notes.push(msg);
const mismatch = (msg) => mismatches.push(msg);
const sum = (xs) => xs.reduce((n, x) => n + x, 0);

const t0 = Date.now();
const readJSON = (p) => JSON.parse(readFileSync(p, 'utf8'));

const through = {
  throughChapter: THROUGH_CHAPTER,
  book2Through: BOOK2_THROUGH,
  book3Through: BOOK3_THROUGH,
  book4Through: BOOK4_THROUGH,
  book4SectionThrough: BOOK4_SECTION_THROUGH,
  book5Through: BOOK5_THROUGH,
};
const xml = loadXml(root);
const extracted = extractPassages(xml, through);
const accountsDoc = readJSON(join(DATA, 'raleigh-accounts.json'));
const stored = accountsDoc.passages || [];
const accounts = accountsDoc.accounts || {};

function idNum(id) {
  const m = String(id || '').match(/^p(\d{5})$/);
  return m ? Number(m[1]) : null;
}

const seenId = new Map();
stored.forEach((p, i) => {
  if (seenId.has(p.id)) fail(`duplicate stored id ${p.id} at index ${seenId.get(p.id)} and ${i}`);
  else seenId.set(p.id, i);
});
const extractedIds = new Set();
extracted.forEach((p, i) => {
  if (extractedIds.has(p.id)) fail(`duplicate extracted id ${p.id}`);
  extractedIds.add(p.id);
  const expect = `p${String(i + 1).padStart(5, '0')}`;
  if (p.id !== expect) fail(`extracted id gap or skip: index ${i} is ${p.id}, expected ${expect}`);
  const prev = i === 0 ? 0 : idNum(extracted[i - 1].id);
  const n = idNum(p.id);
  if (n == null || n !== prev + 1) fail(`extracted id sequence breaks at ${p.id}`);
});
for (let i = 0; i < Math.min(stored.length, extracted.length); i += 1) {
  if (stored[i].id !== extracted[i].id) fail(`stored ${stored[i].id} is not extracted ${extracted[i].id} at index ${i}`);
}
for (const msg of alignStoredPassages(stored, extracted)) fail(msg);

const byId = new Map(extracted.map((p) => [p.id, p]));
const storedById = new Map(stored.map((p) => [p.id, p]));

const textOwners = new Map();
for (const p of stored) {
  if (!textOwners.has(p.passage)) textOwners.set(p.passage, []);
  textOwners.get(p.passage).push(p.id);
}
const dupTexts = [...textOwners.entries()].filter(([, ids]) => ids.length > 1);
if (dupTexts.length) {
  let contentsRepeat = 0;
  let n113Repeat = 0;
  let otherRepeat = 0;
  const otherSamples = [];
  for (const [text, ids] of dupTexts) {
    const kinds = new Set(ids.map((id) => byId.get(id)?.kind));
    if (ids.some((id) => EXCISED_PASSAGES.has(id))) n113Repeat += 1;
    else if (kinds.has('contents')) contentsRepeat += 1;
    else {
      otherRepeat += 1;
      if (otherSamples.length < 6) otherSamples.push([text, ids]);
    }
  }
  const parts = [
    `${dupTexts.length} stored texts appear under more than one id.`,
    `${contentsRepeat} are a contents line repeated later as a heading.`,
    `${n113Repeat} are the Book II block printed again in Book IV (N113). Those later ids stay stored; the modern edition omits p04142–p04151.`,
  ];
  if (otherRepeat) parts.push(`${otherRepeat} are another repeat.`);
  note(parts.join(' '));
  for (const [text, ids] of otherSamples) {
    note(`  same text at ${ids.join(', ')}: "${text.slice(0, 80).replace(/\s+/g, ' ')}"`);
  }
}

const recordIds = new Set();
for (const dir of ['people', 'events']) {
  for (const f of readdirSync(join(DATA, dir)).filter((name) => name.endsWith('.json'))) {
    recordIds.add(f.replace(/\.json$/, ''));
  }
}

const passageHosts = new Map();
let accountPassages = 0;
for (const [recordId, ids] of Object.entries(accounts)) {
  if (!Array.isArray(ids) || ids.length === 0) fail(`${recordId}: account is empty`);
  if (!recordIds.has(recordId)) fail(`${recordId}: orphan account (no person or event file)`);
  const seen = new Set();
  for (const id of ids) {
    accountPassages += 1;
    if (seen.has(id)) fail(`${recordId}: duplicate passage ${id}`);
    seen.add(id);
    if (!extractedIds.has(id)) fail(`${recordId}: passage ${id} is outside the extractor range`);
    if (!passageHosts.has(id)) passageHosts.set(id, []);
    passageHosts.get(id).push(recordId);
  }
}

let surfaceFails = 0;
for (const p of extracted) {
  for (const entry of handEntries(p.id)) {
    if (!entry.surface) continue;
    if (!p.passage.includes(entry.surface)) {
      surfaceFails += 1;
      if (surfaceFails <= 30) fail(`hand surface not verbatim: ${p.id} does not print “${entry.surface}” (${entry.id})`);
    }
  }
}
if (surfaceFails > 30) fail(`hand surfaces not verbatim: ${surfaceFails} (first 30 listed)`);

const linked = extracted.filter((p) => passageHosts.has(p.id));
const empty = extracted.filter((p) => !passageHosts.has(p.id));

function groupOf(p) {
  if (p.kind === 'preface') return 'Preface';
  if (p.kind === 'contents') return `Contents book ${p.book || '?'}`;
  return `Book ${p.book} ch. ${p.chapter}`;
}
const groups = new Map();
for (const p of extracted) {
  const g = groupOf(p);
  if (!groups.has(g)) groups.set(g, { total: 0, linked: 0, empty: [] });
  const row = groups.get(g);
  row.total += 1;
  if (passageHosts.has(p.id)) row.linked += 1;
  else row.empty.push(p.id);
}

const modern = readJSON(join(DATA, 'raleigh-modern', 'index.json'));
const modernPassages = modern.passages || {};
const fileIds = new Map();
function idsInModernFile(file) {
  if (fileIds.has(file)) return fileIds.get(file);
  const path = join(DATA, 'raleigh-modern', file);
  const set = new Set();
  if (!file || !existsSync(path)) {
    fileIds.set(file, null);
    return null;
  }
  const text = readFileSync(path, 'utf8');
  for (const m of text.matchAll(/^## (p\d{5})\b/gm)) set.add(m[1]);
  fileIds.set(file, set);
  return set;
}

let modernMissing = 0;
let modernUnresolved = 0;
for (const p of stored) {
  const entry = modernPassages[p.id];
  if (EXCISED_PASSAGES.has(p.id)) {
    if (entry) note(`${p.id} is in the modern index; Kevin's N113 ruling (2026-12-01) omits it from the modern edition`);
    continue;
  }
  if (!entry) {
    modernMissing += 1;
    if (modernMissing <= 20) fail(`${p.id}: stored passage has no entry in data/raleigh-modern/index.json`);
    continue;
  }
  const set = idsInModernFile(entry.file);
  if (!set) {
    modernUnresolved += 1;
    if (modernUnresolved <= 20) fail(`${p.id}: modern link target ${entry.file || '(none)'} is not a stored file`);
  } else if (!set.has(p.id)) {
    modernUnresolved += 1;
    if (modernUnresolved <= 20) fail(`${p.id}: ${entry.file} does not contain the heading for this passage`);
  }
}
if (modernMissing > 20) fail(`stored passages missing from the modern index: ${modernMissing}`);
if (modernUnresolved > 20) fail(`modern link targets that do not resolve: ${modernUnresolved}`);

const extraModern = Object.keys(modernPassages).filter((id) => !storedById.has(id));
if (extraModern.length) {
  note(`modern index has ${extraModern.length} passage id(s) that are not stored accounts: ${extraModern.slice(0, 12).join(', ')}${extraModern.length > 12 ? '…' : ''}`);
}
for (const id of EXCISED_PASSAGES) {
  if (!storedById.has(id)) note(`N113 omission ${id} is not a stored passage`);
  else if (!modernPassages[id]) note(`${id} omitted from the modern edition (Kevin, 2026-12-01, N113). The original passage stays stored.`);
}

const nameDoc = readJSON(join(DATA, 'name-forms.json'));
let raleighForms = 0;
let tableForms = 0;
let bodyForms = 0;
let passLogForms = 0;
let formSurfaceFails = 0;
const extraForms = [];
const oddFormNotes = [];
const table = loadChronologicalTable();
const tableCells = [];
for (const section of table.sections) {
  for (const row of section.rows || []) {
    for (const cell of row.cells || []) {
      if (cell && !cell.covered && cell.original) tableCells.push(normalizeWs(cell.original));
    }
  }
}
const tableText = normalizeWs(tableCells.join(' '));
const sigIndex = new Map();
for (const p of extracted) {
  for (const sig of [p.signature, p.signatureEnd]) {
    if (!sig) continue;
    if (!sigIndex.has(sig)) sigIndex.set(sig, []);
    sigIndex.get(sig).push(p);
  }
}

for (const person of nameDoc.people || []) {
  for (const form of person.forms || []) {
    if (form.source_text_id !== RALEIGH_TEXT || form.witness !== 'history') continue;
    raleighForms += 1;
    const citation = form.citation || '';
    const isTable = /Chronological Table/.test(citation);
    if (isTable) tableForms += 1;
    else {
      bodyForms += 1;
      const formNote = form.note || '';
      if (formNote === EXTRA_FORM_NOTE) extraForms.push({ id: person.id, form: form.form, citation });
      else if (formNote.startsWith('Spelling only. Read in') || formNote === PASS1_FORM_NOTE || formNote === PASS2_FORM_NOTE) passLogForms += 1;
      else oddFormNotes.push(`${person.id} “${form.form}” note ${JSON.stringify(formNote)}`);
    }
    const quoted = [...citation.matchAll(/The passage prints [“"]([^”"]+)[”"]/g)].map((m) => normalizeWs(m[1]));
    if (!quoted.length) continue;
    const hostIds = accounts[person.id] || [];
    for (const surface of quoted) {
      let found = false;
      if (isTable) found = tableText.includes(surface);
      else {
        for (const id of hostIds) {
          const passage = storedById.get(id);
          if (passage && passage.passage.includes(surface)) { found = true; break; }
        }
      }
      if (found) continue;
      if (isTable) {
        const folded = foldTableLetters(surface);
        const cells = tableCells.filter((cell) => foldTableLetters(cell).includes(folded));
        cells.sort((a, b) => a.length - b.length);
        if (cells.length) {
          mismatch(`name form “${surface}” on ${person.id} is not contiguous in the chronological table. The cell prints “${cells[0].slice(0, 160)}”. The citation joins a gap or drops a period. Not rewritten.`);
          continue;
        }
      }
      formSurfaceFails += 1;
      if (formSurfaceFails <= 25) {
        const sigs = [...citation.matchAll(/sig\. ([0-9]+[ab])/g)].map((m) => m[1]);
        const elsewhere = [];
        if (!isTable) {
          const pool = sigs.length ? sigs.flatMap((sig) => sigIndex.get(sig) || []) : [];
          for (const p of pool) {
            if (p.passage.includes(surface)) elsewhere.push(p.id);
            if (elsewhere.length >= 3) break;
          }
        }
        const where = elsewhere.length ? ` (prints in ${elsewhere.join(', ')}, not on this account)` : '';
        fail(`name form “${surface}” on ${person.id} is not verbatim in ${isTable ? 'the chronological table' : 'a passage on that account'}${where}`);
      }
    }
  }
}
if (formSurfaceFails > 25) fail(`name-form surfaces not verbatim: ${formSurfaceFails} (first 25 listed)`);
if (oddFormNotes.length) {
  fail(`Raleigh body name forms with a note the pass log does not use: ${oddFormNotes.length}`);
  for (const line of oddFormNotes.slice(0, 20)) fail(`  ${line}`);
}

const filesOf = (dir) => readdirSync(join(DATA, dir)).filter((name) => name.endsWith('.json')).map((name) => join(DATA, dir, name));
let createdPeople = 0;
const createdSampleOutside = [];
const yearAm = [];
const calculatedFromRaleigh = [];
let bodyStatements = 0;
const bodyStatementKeys = new Map();

function considerEntry(recordId, node, path) {
  if (!node || node.source !== RALEIGH) return;
  const calculated = node.arithmetic != null || node.kind === 'raleigh-am';
  if (!calculated) {
    if (node.year_bc_ad != null || node.year_bc_ad_end != null) {
      fail(`${recordId} ${path}: Raleigh chronology year_bc_ad must be null (got ${node.year_bc_ad}/${node.year_bc_ad_end})`);
    }
    if (String(node.note || '').startsWith('Body intake')) {
      bodyStatements += 1;
      const key = `${normalizeWs(node.date || '')}|${node.citation || ''}`;
      if (!bodyStatementKeys.has(key)) bodyStatementKeys.set(key, []);
      bodyStatementKeys.get(key).push(recordId);
    }
  }
  if (node.year_am == null && node.year_am_end == null) return;
  const citation = node.citation || '';
  const date = node.date || node.arithmetic || '';
  const isTable = /Chronological Table/.test(citation);
  let phrase = printsWorldYear(date) || printsWorldYear(citation);
  const hostIds = accounts[recordId] || [];
  const hits = [];
  if (!phrase && !isTable && !calculated) {
    const digits = String(node.year_am);
    for (const id of hostIds) {
      const passage = storedById.get(id);
      if (!passage) continue;
      if (printsWorldYear(passage.passage) && passage.passage.includes(digits)) {
        phrase = true;
        hits.push(id);
        break;
      }
    }
  }
  yearAm.push({
    recordId,
    path,
    year_am: node.year_am,
    year_am_end: node.year_am_end ?? null,
    citation,
    kind: calculated ? 'calculated' : (isTable ? 'table' : 'body'),
    phrase: calculated || isTable ? true : phrase,
    passage: hits[0] || null,
  });
  if (!calculated && !isTable && !phrase) {
    fail(`${recordId} ${path}: year_am ${node.year_am} but no linked passage prints a yeere of the World (${citation})`);
  }
}

for (const file of [...filesOf('people'), ...filesOf('events')]) {
  const doc = readJSON(file);
  const text = doc.description || '';
  if (text.startsWith(CREATED)) {
    createdPeople += 1;
    const ids = accounts[doc.id] || [];
    const outside = ids.filter((id) => !extractedIds.has(id));
    if (!ids.length) createdSampleOutside.push(`${doc.id}: created by the body intake and has no account`);
    else if (outside.length) createdSampleOutside.push(`${doc.id}: ${outside.slice(0, 4).join(', ')}`);
  }
  const basis = doc.sorting_basis;
  if (basis && (basis.chronology === RALEIGH || basis.derived_from === RALEIGH) && basis.tier !== 'calculated') {
    fail(`${doc.id}: sorting_year is set from Raleigh (tier ${basis.tier})`);
  }
  if (basis?.tier === 'calculated' && Array.isArray(doc.calculated)) {
    const hit = doc.calculated.find((c) => c && c.source === RALEIGH && c.year_bc_ad === doc.sorting_year);
    if (hit) calculatedFromRaleigh.push(`${doc.id} sorting_year ${doc.sorting_year} from Raleigh AM ${hit.year_am} (N22 calculated)`);
  }
  const walk = (node, path) => {
    if (!node || typeof node !== 'object') return;
    if (node.source === RALEIGH) considerEntry(doc.id, node, path);
    if (Array.isArray(node)) node.forEach((item, i) => walk(item, `${path}[${i}]`));
    else {
      for (const [key, value] of Object.entries(node)) {
        if (key === 'source') continue;
        if (value && typeof value === 'object') walk(value, `${path}.${key}`);
      }
    }
  };
  walk(doc.dates, 'dates');
  walk(doc.chronologies, 'chronologies');
  walk(doc.calculated, 'calculated');
}
for (const line of createdSampleOutside) fail(line);

const logDated = sum(PASS_DATED);
const logPeople = sum(PASS_PEOPLE);
const logForms = sum(PASS_FORMS);
if (logDated !== LOG.dated) fail(`pass-log arithmetic: dated additions sum to ${logDated}, cumulative line says ${LOG.dated}`);
if (logPeople !== LOG.people) fail(`pass-log arithmetic: people additions sum to ${logPeople}, cumulative line says ${LOG.people}`);
if (logForms !== LOG.forms) fail(`pass-log arithmetic: name-form additions sum to ${logForms}, cumulative line says ${LOG.forms}`);
if (stored.length !== LOG.passages) fail(`stored passages ${stored.length}; cumulative line says ${LOG.passages}`);
if (extracted.length !== LOG.passages) fail(`extractor passages ${extracted.length}; cumulative line says ${LOG.passages}`);
if (Object.keys(accounts).length !== LOG.accounts) fail(`accounts ${Object.keys(accounts).length}; cumulative line says ${LOG.accounts}`);
if (createdPeople !== LOG.people) fail(`people whose description starts with the intake sentence: ${createdPeople}; cumulative line says ${LOG.people}`);
if (passLogForms !== LOG.forms) {
  fail(`name forms whose note is a body-pass note: ${passLogForms}; cumulative line says ${LOG.forms} added`);
}
if (extraForms.length) {
  mismatch(`name forms: body-pass notes sum to ${passLogForms}, which matches the cumulative line ${LOG.forms} (per-pass additions also sum to ${logForms}). ${extraForms.length} further forms cite the body and were not in that counter. Their note is “${EXTRA_FORM_NOTE}”. Body citations are therefore ${bodyForms}. Chronological Table citations are ${tableForms}, note null. Raleigh history forms in all: ${raleighForms}.`);
  for (const row of extraForms) {
    mismatch(`  ${row.id} “${row.form}” — ${row.citation}`);
  }
}
const onceCounted = [];
const countedOnEach = [];
for (const [key, ids] of bodyStatementKeys) {
  if (ids.length < 2) continue;
  const date = key.slice(0, key.indexOf('|'));
  const line = `${ids.join(' + ')}: “${date.slice(0, 110)}”`;
  const pair = new Set(ids);
  const eglon = pair.size === 2 && pair.has('eglon') && pair.has('oppression-of-eglon') && /eighteene yeeres/.test(date);
  const wander = pair.size === 2 && pair.has('moses') && pair.has('wilderness-wanderings') && /wandered 40 yeare|consumed 38/.test(date);
  if (eglon || wander) onceCounted.push(line);
  else countedOnEach.push(line);
}
const loggedEquivalent = bodyStatements - onceCounted.length;
if (loggedEquivalent !== LOG.dated) {
  fail(`chronology entries whose note starts "Body intake": ${bodyStatements} (${bodyStatementKeys.size} unique date+citation). Collapsing the ${onceCounted.length} sentence(s) the pass log counted once still gives ${loggedEquivalent}; the cumulative line says ${LOG.dated}.`);
  for (const line of onceCounted) fail(`  counted once in the log, stored twice: ${line}`);
  for (const line of countedOnEach) fail(`  stored on each record: ${line}`);
} else if (onceCounted.length || countedOnEach.length) {
  mismatch(`dated statements: ${bodyStatements} stored entries whose note starts "Body intake", ${bodyStatementKeys.size} unique date+citation. The cumulative line says ${LOG.dated}, and the per-pass additions sum to ${logDated}. ${onceCounted.length} sentences were counted once and stored on two records, so ${bodyStatements} − ${onceCounted.length} = ${loggedEquivalent}.`);
  for (const line of onceCounted) mismatch(`  counted once, stored twice: ${line}`);
  if (countedOnEach.length) {
    mismatch(`  ${countedOnEach.length} other sentences are stored on two records and were counted on each, so they do not change the total:`);
    for (const line of countedOnEach) mismatch(`  ${line}`);
  }
}

const book4Whole = extractPassages(xml, { ...through, book4SectionThrough: null });
const intakeText = new Set(extracted.map((p) => p.passage));
const book4Extra = book4Whole.filter((p) => p.book === '4' && !intakeText.has(p.passage));

function plainPiece(fragment) {
  return normalizeWs(fragment.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
}

const bodyEnd = xml.lastIndexOf('</body>');
const finisAt = bodyEnd >= 0 ? xml.lastIndexOf('<trailer>FINIS', bodyEnd) : -1;
const finisBeforeBody = finisAt >= 0;
const finisAfterBody = bodyEnd >= 0 ? xml.indexOf('<trailer>FINIS', bodyEnd) : -1;
const back = bodyEnd >= 0 ? xml.slice(bodyEnd) : '';
const backDivs = [];
{
  const re = /<div type="([^"]+)"|<head>([\s\S]*?)<\/head>|<trailer>([\s\S]*?)<\/trailer>|<pb n="([^"]+)"/g;
  let m;
  let current = null;
  while ((m = re.exec(back))) {
    if (m[1]) {
      current = { type: m[1], heads: [], sigs: [] };
      backDivs.push(current);
    } else if (m[2] && current) current.heads.push(plainPiece(m[2]).slice(0, 140));
    else if (m[3] && current) current.heads.push(`trailer: ${plainPiece(m[3])}`);
    else if (m[4] && current && current.sigs.length < 3) current.sigs.push(m[4]);
  }
}
const toReader = xml.indexOf('To the Reader', bodyEnd > 0 ? xml.indexOf('n="780a"') : 0);
function sigAfter(at) {
  if (at < 0) return null;
  const m = xml.slice(at, at + 4000).match(/<pb n="([^"]+)"/);
  return m ? m[1] : null;
}
const kingsAt = xml.indexOf('<div type="list_of_kings"');
const kingsSig = sigAfter(kingsAt);

const lines = [];
const say = (s = '') => lines.push(s);
say('Raleigh body coverage audit');
say(`through-values: Book I ch. ${THROUGH_CHAPTER}, Book II ch. ${BOOK2_THROUGH}, Book III ch. ${BOOK3_THROUGH}, Book IV ch. ${BOOK4_THROUGH} section ${BOOK4_SECTION_THROUGH}, Book V ch. ${BOOK5_THROUGH}`);
say(`extractor: ${extracted.length} passages, ${extracted[0]?.id} ${extracted[0]?.citation} → ${extracted.at(-1)?.id} ${extracted.at(-1)?.citation}`);
say(`stored: ${stored.length} passages, ${Object.keys(accounts).length} accounts, ${accountPassages} account links`);
say(`linked passages: ${linked.length}; empty passages: ${empty.length}`);
say(`people created (intake sentence): ${createdPeople}`);
say(`name forms: ${raleighForms} Raleigh history (${bodyForms} body citation, ${tableForms} Chronological Table citation)`);
say(`dated statements (note starts "Body intake"): ${bodyStatements} entries, ${bodyStatementKeys.size} unique date+citation`);
say(`pass-log cumulative: passages ${LOG.passages}, accounts ${LOG.accounts}, dated ${LOG.dated} (additions sum ${logDated}), people ${LOG.people} (sum ${logPeople}), name forms ${LOG.forms} (sum ${logForms})`);
say('');
say('Empty passages by book and chapter');
for (const [g, row] of groups) {
  if (!row.empty.length) continue;
  const nums = row.empty.map(idNum);
  let solid = nums.length > 0;
  for (let i = 1; i < nums.length; i += 1) if (nums[i] !== nums[i - 1] + 1) solid = false;
  const listed = row.empty.length <= 20
    ? row.empty.join(', ')
    : solid
      ? `${row.empty.length} contiguous ids, ${row.empty[0]}–${row.empty.at(-1)}`
      : `${row.empty.length} ids, not a solid range, ${row.empty[0]} … ${row.empty.at(-1)}`;
  say(`  ${g}: ${row.empty.length} empty of ${row.total} (${listed})`);
}
say('');
say(`year_am on Raleigh (${yearAm.length})`);
const byKind = { table: [], body: [], calculated: [] };
for (const row of yearAm) byKind[row.kind].push(row);
say(`  table column: ${byKind.table.length}; body: ${byKind.body.length}; calculated (N22, not a chronology year): ${byKind.calculated.length}`);
for (const row of byKind.body) {
  say(`  body ${row.recordId} AM ${row.year_am}${row.year_am_end != null ? `–${row.year_am_end}` : ''} ${row.phrase ? 'prints a yeere of the World' : 'NO PHRASE'} ${row.passage || ''} ${row.citation}`);
}
say(`calculated sorts taken from a Raleigh yeere of the World (N22; listed as a count, not a failure): ${calculatedFromRaleigh.length}`);
say('');
say('After Book V, Part I, Chapter VI');
say(`  Last stored passage ${extracted.at(-1)?.id} is ${extracted.at(-1)?.citation}.`);
say(`  FINIS trailer before </body>: ${finisBeforeBody ? 'present (the body closer)' : 'not found'}.`);
say(`  A later FINIS trailer after </body>: ${finisAfterBody >= 0 ? 'present (colophon area; not the body closer)' : 'absent'}.`);
say(`  "To the Reader" after sig. 780a: ${toReader >= 0 ? 'present' : 'absent'}.`);
if (kingsAt >= 0 && bodyEnd >= 0 && kingsAt < bodyEnd) {
  say(`  list_of_kings is inside the body${kingsSig ? `, first signature ${kingsSig}` : ''}, before the end of Book V. The extractor does not make it a passage. It is not text after Chapter VI.`);
} else if (kingsAt >= 0) {
  say(`  list_of_kings is after </body>${kingsSig ? `, signature ${kingsSig}` : ''}. Not intaken.`);
} else {
  say('  No <div type="list_of_kings"> in the XML.');
}
say('  Back-matter divs after </body> (not body chapters; not intaken):');
for (const div of backDivs) {
  const head = div.heads[0] ? ` head “${div.heads[0]}”` : '';
  const sig = div.sigs.length ? ` sig ${div.sigs.join(', ')}` : '';
  say(`    ${div.type}${sig}${head}`);
}
say(`  The chronological table already imported by scripts/raleigh/table.mjs is the <div type="chronological_table"> in this back matter: ${table.sections.length} sections, ${table.dataRows} data rows, signatures ${table.signatures?.join('–') || '(none)'}. It is the same table, not a second work.`);
if (!book4Extra.length) {
  say(`  Book IV, Part I, Chapter ${BOOK4_THROUGH} has no further passages after section n="${BOOK4_SECTION_THROUGH}". extractPassages with the section cut removed yields ${book4Whole.length} passages, the same texts as the intake (${extracted.length}).`);
} else {
  say(`  Book IV past section n="${BOOK4_SECTION_THROUGH}" still has ${book4Extra.length} passage(s) the intake does not store. Not intaken.`);
  for (const p of book4Extra.slice(0, 8)) say(`    ${p.citation}: ${p.passage.slice(0, 100)}`);
}
say('');
say('Mismatches (reported; not rewritten)');
if (!mismatches.length) say('  (none)');
for (const line of mismatches) say(`  ${line}`);
say('');
say('Notes');
if (!notes.length) say('  (none)');
for (const line of notes) say(`  ${line}`);
say('');
say(`Hard failures: ${hard.length}`);
for (const line of hard) say(`  ${line}`);
say('');
say(`elapsed ${((Date.now() - t0) / 1000).toFixed(1)}s`);
say(hard.length ? 'RESULT: FAIL' : 'RESULT: PASS');
console.log(lines.join('\n'));
process.exit(hard.length ? 1 : 0);
