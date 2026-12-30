#!/usr/bin/env node
// Static site generator for the Universal Ancient History Timeline Portal.
// Reads ../data (single source of truth) and writes site/dist/.
// No framework, no server, no database. Pagefind indexes dist/ afterwards (see package.json "build").
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BOOKS as BLB_BOOKS, blbFromOsis, blbFromText } from '../scripts/blb.mjs';
import { loadChronologicalTable, toCsv, toMarkdown, toXls, yearColumnIndex, splitJulianHeading, annotateSplitYear, assertJulianSplit } from '../scripts/raleigh/table.mjs';
import { createTableLinker } from '../scripts/raleigh/table-links.mjs';
import { displayNameForm, displaySpelling, renderProse } from '../scripts/raleigh/spelling.mjs';
import { loadXml, extractPassages, alignStoredPassages, THROUGH_CHAPTER, BOOK2_THROUGH, BOOK3_THROUGH, BOOK4_THROUGH, BOOK4_SECTION_THROUGH, BOOK5_THROUGH } from '../scripts/raleigh/xml-text.mjs';
import { annotateWorldYear, assertRaleighDerived, raleighAmHtml, raleighRecordHtml, raleighRecordShort, showsItalicDerived, RALEIGH_DERIVED_NOTE, ITALICS_NOTE } from '../scripts/raleigh/derived-year.mjs';
import { standbyCounts, standbySummaryLine } from '../scripts/standby/compute.mjs';
import { isJones23, reignStartPhrase } from '../scripts/sort-rule.mjs';
import { redirectLines, redirectsFileHasSennacherib } from '../scripts/redirects.mjs';
import { protectHtml } from './email-protect.mjs';
import { doreUrls, doreThumbPublicPath, DISPLAY_W, SMALL_W, THUMB_W } from '../scripts/dore/urls.mjs';
import { createNameLinker, unitsForRecord } from '../scripts/names/link.mjs';
import { mdParse, splitBlocksH2 } from '../scripts/md.mjs';
import { dosWindowModel } from '../scripts/dynasty-of-slaves/window-timeline.mjs';

assertRaleighDerived();
assertJulianSplit();

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const DATA = join(root, 'data');
const DIST = join(here, 'dist');
const NM = join(root, 'node_modules');

// ---------- load data ----------
const readJSON = (p) => JSON.parse(readFileSync(p, 'utf8'));
const loadDir = (d) => readdirSync(join(DATA, d)).filter((f) => f.endsWith('.json')).sort().map((f) => readJSON(join(DATA, d, f)));
const events = loadDir('events');
const people = loadDir('people');
const locations = loadDir('locations');
const maps = loadDir('maps');
const chronFile = readJSON(join(DATA, 'chronologies.json'));
const chronologies = chronFile.chronologies;
const sources = readJSON(join(DATA, 'sources.json')).sources;
const chartDoc = readJSON(join(DATA, 'cfah-charts.json'));
const charts = chartDoc.charts;
const kingDoc = existsSync(join(DATA, 'king-lists.json')) ? readJSON(join(DATA, 'king-lists.json')) : { lists: [], not_recorded: [] };
const doreDoc = existsSync(join(DATA, 'illustrations/dore-1866.json')) ? readJSON(join(DATA, 'illustrations/dore-1866.json')) : { illustrations: [] };
const nameFormDoc = readJSON(join(DATA, 'name-forms.json'));
const nameForms = Object.fromEntries((nameFormDoc.people || []).map((p) => [p.id, p.forms]));
const nameLinkOverrides = readJSON(join(DATA, 'name-link-overrides.json'));
const raleighAccounts = readJSON(join(DATA, 'raleigh-accounts.json'));
// Stored modern edition (data/raleigh-modern/index.json): the canonical
// modern form of every passage, addressable by the same passage id the
// intake uses. The Modern toggle serves this; the Original toggle still
// renders the original text with renderProse.
const raleighModern = existsSync(join(DATA, 'raleigh-modern', 'index.json'))
  ? readJSON(join(DATA, 'raleigh-modern', 'index.json'))
  : { passages: {} };
const raleighModernById = raleighModern.passages || {};
const raleighExtract = extractPassages(loadXml(root), { throughChapter: THROUGH_CHAPTER, book2Through: BOOK2_THROUGH, book3Through: BOOK3_THROUGH, book4Through: BOOK4_THROUGH, book4SectionThrough: BOOK4_SECTION_THROUGH, book5Through: BOOK5_THROUGH });
const raleighAlignErrors = alignStoredPassages(raleighAccounts.passages, raleighExtract);
if (raleighAlignErrors.length) {
  console.error(raleighAlignErrors.slice(0, 12).join('\n'));
  throw new Error(`Raleigh italics: ${raleighAlignErrors.length} problem(s)`);
}
for (let i = 0; i < raleighExtract.length; i += 1) raleighAccounts.passages[i].italics = raleighExtract[i].italics;
const raleighPassageById = Object.fromEntries(raleighAccounts.passages.map((p) => [p.id, p]));
const passageHosts = new Map();
for (const [recordId, ids] of Object.entries(raleighAccounts.accounts || {})) {
  for (const id of ids || []) {
    let list = passageHosts.get(id);
    if (!list) { list = []; passageHosts.set(id, list); }
    list.push(recordId);
  }
}
const nameLinker = createNameLinker({ people, nameForms, overrides: nameLinkOverrides });
const tableLinker = createTableLinker({ nameLinker, events });
const kingListsOf = (id) => kingDoc.lists.filter((l) => l.entries.some((e) => e.person === id || e.event === id));

const byId = {};
for (const r of [...events, ...people, ...locations, ...maps]) byId[r.id] = r;
const chronById = Object.fromEntries(chronologies.map((c) => [c.id, c]));
// Conventional dating (Kevin, 2026-11-12): a display group, never a sort tier. Its dates are kept out of the
// main date tables and the home timeline, and shown last, in a red block at the bottom of a record's dates.
const convGroup = (chronFile.display_groups || []).find((g) => g.id === 'conventional') || null;
const convIds = new Set(convGroup?.chronologies || []);
const isConv = (e) => convIds.has(e?.source);
const notConv = (list) => (list || []).filter((e) => !isConv(e));
const DOS_TIMELINE = '/chronologies/dynasty-of-slaves/';
const DOS_WINDOW = '/chronologies/dynasty-of-slaves/timeline/';
let dosPageCounts = null;
const sourceById = Object.fromEntries(sources.map((s) => [s.id, s]));
// A source superseded for links (e.g. KJV/Gutenberg → BLB on BibleHub) is shown as its replacement wherever it is linked.
const linkSrc = (id) => { const s = sourceById[id]; return s?.superseded_for_links_by ? sourceById[s.superseded_for_links_by] || s : s; };
const uniqSrc = (ids) => [...new Map(ids.map(linkSrc).filter(Boolean).map((s) => [s.id, s])).values()];

// ---------- Library: complete books held in the repo ----------
// Every book the site holds in full, with its source id in data/sources.json.
// kind 'raleigh': the stored modern edition (data/raleigh-modern/).
// kind 'jordan': a full text in sources/jordan/books/ (© Jordan, included
// with the owner's stated permission). kind 'bc': the Biblical Chronology
// newsletter run in sources/jordan/bc-*.md (© Jordan, same permission).
// Cover colours are per-book, typographic covers in the Apple Books manner:
// a solid ground, the title in Vollkorn, a rule, and the author. The
// newsletter keeps a light journal ground; the rest are cloth-bound darks.
const LIBRARY_BOOKS = [
  { slug: 'raleigh-history-of-the-world', kind: 'raleigh', sourceId: 'raleigh-history-of-the-world-1617',
    shortTitle: 'The History of the World', blurb: 'Sir Walter Raleigh\u2019s History of the World (1617), in modern spelling: the whole work, stored by section.',
    licence: 'Public domain. The 1617 text is public domain by age; the EarlyPrint / EEBO-TCP transcription is CC0 1.0.',
    cover: { bg: '#6e1423', ink: '#f6f3ed', rule: '#d9a441' } },
  { slug: 'covenant-sequence', kind: 'jordan', sourceId: 'jordan-book-covenant-sequence-1989', file: 'covenant-sequence-1989.md',
    blurb: 'Jordan\u2019s study of the covenant sequence in Leviticus and Deuteronomy.',
    cover: { bg: '#1e3d2f', ink: '#eef3ec', rule: '#c9a86a' } },
  { slug: 'failure-of-american-baptist-culture', kind: 'jordan', sourceId: 'jordan-cc1-failure-american-baptist-culture-1982', file: 'cc1-failure-of-american-baptist-culture-1982-jordan-essays.md',
    blurb: 'Jordan\u2019s introduction and review from Christianity and Civilization No. 1 (1982). Only Jordan\u2019s own essays are included.',
    cover: { bg: '#2b2b2e', ink: '#f2f0eb', rule: '#b08d57' } },
  { slug: 'judges', kind: 'jordan', sourceId: 'jordan-book-judges-1985', file: 'judges-1985.md',
    blurb: 'Jordan\u2019s commentary on the book of Judges.',
    cover: { bg: '#1f2a44', ink: '#eef1f6', rule: '#c9a86a' } },
  { slug: 'law-of-the-covenant', kind: 'jordan', sourceId: 'jordan-book-law-of-the-covenant-1984', file: 'law-of-the-covenant-1984.md',
    blurb: 'Jordan\u2019s exposition of Exodus 21\u201323.',
    cover: { bg: '#14424a', ink: '#e9f2f2', rule: '#d9a441' } },
  { slug: 'reconstruction-of-the-church', kind: 'jordan', sourceId: 'jordan-cc4-reconstruction-of-the-church-1985', file: 'cc4-reconstruction-of-the-church-1985-jordan-essays.md',
    blurb: 'Jordan\u2019s three essays from Christianity and Civilization No. 4 (1985). Only Jordan\u2019s own essays are included.',
    cover: { bg: '#4a3226', ink: '#f3ede2', rule: '#c9a86a' } },
  { slug: 'sociology-of-the-church', kind: 'jordan', sourceId: 'jordan-book-sociology-of-the-church-1986', file: 'sociology-of-the-church-1986.md',
    blurb: 'Jordan\u2019s essays on the church.',
    cover: { bg: '#3d4426', ink: '#f0f2e4', rule: '#d9a441' } },
  { slug: 'through-new-eyes', kind: 'jordan', sourceId: 'jordan-book-through-new-eyes-1988', file: 'through-new-eyes-1988.md',
    blurb: 'Jordan\u2019s development of a biblical view of the world.',
    cover: { bg: '#16233d', ink: '#e9edf5', rule: '#c9a86a' } },
  { slug: 'from-creation-to-solomon', kind: 'jordan', sourceId: 'jordan-sbc-2', file: 'studies-in-biblical-chronology-2-from-creation-to-solomon-2001.md',
    blurb: 'Jordan\u2019s chronology from Creation to Solomon (Studies in Biblical Chronology No. 2).',
    cover: { bg: '#e8ddc8', ink: '#3a2e1f', rule: '#8a6d3b' } },
  { slug: 'pentateuch-commentary', kind: 'jordan', sourceId: 'jordan-sbc-3', file: 'studies-in-biblical-chronology-3-pentateuch-commentary-2001.md',
    blurb: 'Jordan\u2019s chronological and calendrical commentary on the Pentateuch (Studies in Biblical Chronology No. 3).',
    cover: { bg: '#3d2436', ink: '#f2e9f0', rule: '#d9a441' } },
  { slug: 'biblical-chronology', kind: 'bc', sourceId: 'jordan-biblical-horizons-chronology',
    shortTitle: 'Biblical Chronology', blurb: 'Jordan\u2019s Biblical Chronology newsletter, Vols. 1\u20139 (1989\u20131997): the complete run, 93 issues.',
    licence: '\u00A9 James B. Jordan. Included with the owner\u2019s stated permission; not covered by this repository\u2019s MIT or CC BY 4.0 licences.',
    cover: { bg: '#f6f3ed', ink: '#2b2b2e', rule: '#840000' } },
];
// The cover shows the main title only; a parenthetical (series, editor)
// belongs under the cover, not on it.
const coverTitle = (b) => (b.title || '').split(' (')[0];
const bookCover = (b, large = false) => {
  const c = b.cover || { bg: '#2b2b2e', ink: '#f2f0eb', rule: '#b08d57' };
  return `<div class="book-cover${large ? ' book-cover-large' : ''}" style="--cover-bg:${c.bg};--cover-ink:${c.ink};--cover-rule:${c.rule}" role="img" aria-label="Cover of ${esc(b.title)}"><span class="book-cover-title">${shown(coverTitle(b))}</span><span class="book-cover-rule" aria-hidden="true"></span><span class="book-cover-author">${esc(b.author)}</span></div>`;
};
const JORDAN_LICENCE = '\u00A9 James B. Jordan. Included with the owner\u2019s stated permission; not covered by this repository\u2019s MIT or CC BY 4.0 licences.';
for (const b of LIBRARY_BOOKS) {
  const s = sourceById[b.sourceId];
  b.title = b.shortTitle || s?.title || b.slug;
  b.author = s?.authors?.join(', ') || '';
  b.year = s?.year || '';
  b.sourceUrl = s?.url || '';
  b.pdfUrl = s?.alt_urls?.[0] || (b.sourceId.startsWith('jordan-sbc-') ? s?.url : null);
  if (b.kind === 'jordan') b.licence = JORDAN_LICENCE;
}
const libraryBySlug = Object.fromEntries(LIBRARY_BOOKS.map((b) => [b.slug, b]));
// Where a source id has a reader: the book landing page, or one issue page.
function readerUrlForSource(id) {
  if (!id) return null;
  if (id === 'raleigh-history-of-the-world-1617') return '/library/raleigh-history-of-the-world/';
  const book = LIBRARY_BOOKS.find((b) => b.sourceId === id);
  if (book) return `/library/${book.slug}/`;
  if (id === 'jordan-bc-garynorth-archive') return '/library/biblical-chronology/';
  const m = id.match(/^jordan-bc-(\d+)-(\d+)$/);
  if (m) return `/library/biblical-chronology/${Number(m[1])}-${Number(m[2])}/`;
  return null;
}
const readerLinkForSource = (id) => {
  const url = readerUrlForSource(id);
  return url ? ` <a href="${esc(url)}">Read online</a>` : '';
};

// ---------- helpers ----------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Titles, summaries, and notes. I/J only, so a modern description keeps "yeere".
const shown = (s) => esc(displaySpelling(s));
const DIRS = { event: 'events', person: 'people', location: 'locations', map: 'maps' };
const TYPE_LABEL = { event: 'Event', person: 'Person', location: 'Place', map: 'Map' };
const urlOf = (r) => `/${DIRS[r.type]}/${r.id}/`;
const link = (id) => { const r = byId[id]; return r ? `<a href="${urlOf(r)}">${shown(r.title)}</a>` : `<span class="muted">${esc(id)} (not yet a record)</span>`; };
const ext = (href, text) => href ? `<a href="${esc(href)}" rel="noopener" target="_blank">${text}<span class="visually-hidden"> (opens in a new tab)</span></a>` : text;
// CFAH on /chronologies/ is two platform sections (ARJ and OSF), built from sources
// with platform, role, parent, and copy_kind. Responses are a fork tree: a top-level
// comment names the papers it addresses, and a reply hangs under the first response
// in responds_to. Copies nest under the paper or response they duplicate.
const onCfahList = (s) => s.platform === 'arj' || s.platform === 'osf' || s.platform === 'academia';
const byListOrder = (a, b) => (a.list_order ?? 9999) - (b.list_order ?? 9999) || String(a.title).localeCompare(String(b.title));
const cfahKids = (id, role) => sources.filter((s) => s.parent === id && s.role === role).sort(byListOrder);
const responseKind = (title) => {
  const kinds = [
    /\bReply\b/.test(title) ? 'Reply' : '',
    /\bResponse\b/.test(title) ? 'Response' : '',
    /\bComments?\b/.test(title) ? 'Comment' : '',
  ].filter(Boolean);
  return kinds.length === 1 ? kinds[0] : '';
};
const paperRangeLabel = (ids) => {
  const papers = ids.map((id) => sourceById[id]).filter((s) => s?.role === 'paper');
  const nums = papers.map((s) => {
    const m = String(s.id).match(/^cfah-(\d+)$/);
    return m ? Number(m[1]) : null;
  });
  if (!nums.length || nums.some((n) => n == null)) return '';
  const uniq = [...new Set(nums)].sort((a, b) => a - b);
  if (uniq.length === 1) return `Paper ${uniq[0]}`;
  const contiguous = uniq.every((n, i) => i === 0 || n === uniq[i - 1] + 1);
  if (contiguous) return `Papers ${uniq[0]}–${uniq[uniq.length - 1]}`;
  if (uniq.length === 2) return `Papers ${uniq[0]} and ${uniq[1]}`;
  return `Papers ${uniq.slice(0, -1).join(', ')} and ${uniq[uniq.length - 1]}`;
};
const responseShortLabel = (s) => {
  const comments = s.title.match(/Comments\s+\d+/);
  if (comments) return comments[0];
  const parts = s.title.match(/Parts\s+\d+[–-]\d+\.\s*Reply/);
  if (parts) return parts[0];
  if (/^Further Comments\b/.test(s.title)) return 'Further Comments';
  const papers = s.title.match(/Papers\s+\d+[–-]\d+\s*[:.]\s*(?:Comments|Response)/);
  if (papers) {
    const surname = String(s.authors?.[0] || '').split(/\s+/).filter(Boolean).pop();
    return /Comments/.test(papers[0]) && surname ? `${papers[0]} (${surname})` : papers[0];
  }
  return s.title;
};
const cfahItemHtml = (s) => {
  const copies = cfahKids(s.id, 'copy');
  const tag = s.role === 'copy'
    ? ` <span class="tag tag-copy">${esc(s.copy_kind)}</span>`
    : (s.access ? ` <span class="tag">${esc(s.access)}</span>` : '');
  const nest = copies.length ? `<ul class="links cfah-copies">${copies.map(cfahItemHtml).join('')}</ul>` : '';
  return `<li>${ext(s.url, esc(s.title))}${tag}${nest}</li>`;
};
const cfahThreadHtml = (responses) => {
  const ids = new Set(responses.map((s) => s.id));
  const children = new Map();
  const tops = [];
  for (const s of responses) {
    const parent = (s.responds_to || []).map((id) => sourceById[id]).find((t) => t?.role === 'response');
    if (parent) {
      if (!ids.has(parent.id)) throw new Error(`CFAH response ${s.id} answers ${parent.id}, which is not in this Responses list`);
      if (!children.has(parent.id)) children.set(parent.id, []);
      children.get(parent.id).push(s);
    } else tops.push(s);
  }
  const fork = (s) => {
    const kind = responseKind(s.title);
    if (!kind) throw new Error(`CFAH response ${s.id} has no single Comment, Reply, or Response in its title`);
    const targets = s.responds_to || [];
    const responseTargets = targets.map((id) => sourceById[id]).filter((t) => t?.role === 'response');
    const paperIds = targets.filter((id) => sourceById[id]?.role === 'paper');
    const onPapers = responseTargets.length ? '' : paperRangeLabel(paperIds);
    if (!responseTargets.length && paperIds.length && !onPapers) throw new Error(`CFAH response ${s.id} has no paper-range label`);
    const authors = (s.authors || []).map((a) => String(a).trim()).filter(Boolean);
    const onHtml = onPapers ? ` <span class="cfah-on">on ${esc(onPapers)}</span>` : '';
    const alsoHtml = responseTargets.length > 1
      ? ` <span class="cfah-also">also answers: ${responseTargets.slice(1).map((t) => ext(t.url, esc(responseShortLabel(t)))).join('; ')}</span>`
      : '';
    const authorHtml = authors.length ? ` <span class="cfah-author">${esc(authors.join(', '))}</span>` : '';
    const copies = cfahKids(s.id, 'copy');
    const copyHtml = copies.length ? `<ul class="links cfah-copies">${copies.map(cfahItemHtml).join('')}</ul>` : '';
    const kids = (children.get(s.id) || []).slice().sort(byListOrder);
    const nest = kids.length ? `<ol class="cfah-thread">${kids.map(fork).join('')}</ol>` : '';
    return `<li class="cfah-fork" data-id="${esc(s.id)}"><div class="cfah-fork-node"><span class="tag tag-kind">${kind}</span> ${ext(s.url, esc(s.title))}${authorHtml}${onHtml}${alsoHtml}</div>${copyHtml}${nest}</li>`;
  };
  return `<ol class="cfah-thread">${tops.sort(byListOrder).map(fork).join('')}</ol>`;
};
const cfahPlatformListHtml = (ulId) => {
  const sections = sources.filter((s) => s.role === 'series' && onCfahList(s)).sort(byListOrder);
  return `<ul class="links cfah-platforms" id="${esc(ulId)}">${sections.map((sec) => {
    const papers = cfahKids(sec.id, 'paper');
    const responses = cfahKids(sec.id, 'response');
    const headTag = sec.access ? ` <span class="tag">${esc(sec.access)}</span>` : '';
    // The Academia.edu section (Kevin, 2026-11-13) has papers only; ARJ and OSF always carry Responses.
    const resp = responses.length ? `<li class="cfah-responses"><p class="cfah-responses-label">Responses</p>${cfahThreadHtml(responses)}</li>` : '';
    return `<li class="cfah-platform">${ext(sec.url, esc(sec.series_label || sec.title))}${headTag}<ul class="links">${papers.map(cfahItemHtml).join('')}${resp}</ul></li>`;
  }).join('')}</ul>`;
};

// Historical years: negative = BC, no year 0.
const yearLabel = (y, end) => {
  if (y == null) return null;
  const one = (v) => (v < 0 ? `${-v} BC` : `AD ${v}`);
  if (end != null && end !== y) {
    if (y < 0 && end < 0) return `${-y}/${-end} BC`;
    return `${one(y)} – ${one(end)}`;
  }
  return one(y);
};
const amLabel = (am, end) => (am == null ? null : end != null && end !== am ? `AM ${am}–${end}` : `AM ${am}`);
const dateEntries = (rec) => [...(rec?.chronologies || []), ...Object.values(rec?.dates || {}).flat()];
const raleighAside = (rec) => {
  const html = raleighRecordHtml(dateEntries(rec));
  return html ? ` <span class="muted small raleigh-derived" title="${esc(RALEIGH_DERIVED_NOTE)}">${html}</span>` : '';
};
const italicsNote = () => `<p class="small muted raleigh-derived-note">${esc(ITALICS_NOTE)} ${esc(RALEIGH_DERIVED_NOTE)}</p>`;
const placeYear = (r) => (r.sorting_year != null ? r.sorting_year : (r.standby?.year_bc_ad ?? null));
const standbyPhrase = (rec) => {
  const s = rec?.standby;
  if (!s) return '';
  if (s.basis === 'source-printed') {
    const c = chronById[s.source_chronology];
    return `printed by ${c?.abbreviation || c?.name || s.source_chronology}`;
  }
  const from = byId[s.from_record];
  return `placed with ${displaySpelling(from?.title || s.from_record)}`;
};
const standbyItemLabel = (rec) => `${yearLabel(rec.standby.year_bc_ad)} · standby placement · ${standbyPhrase(rec)}`;

// OSIS → readable reference + Berean Literal Bible link (scripts/blb.mjs: first chapter/verse of the range)
const BOOKS = Object.fromEntries(Object.entries(BLB_BOOKS).map(([k, v]) => [k, v[0]]));
const osis = (ref) => {
  const [a, b] = ref.split('-');
  const pa = a.split('.');
  const book = BOOKS[pa[0]] || pa[0];
  const cv = (p) => (p.length > 1 ? p.join(':') : p[0]);
  let text = `${book} ${cv(pa.slice(1))}`;
  if (b) {
    let pb = b.split('.');
    if (BOOKS[pb[0]] || /^[1-4]?[A-Z]/.test(pb[0])) {
      if (pb[0] !== pa[0]) { text += `–${BOOKS[pb[0]] || pb[0]} ${cv(pb.slice(1))}`; pb = null; } else pb = pb.slice(1);
    }
    if (pb) text += pb.length === 1 && pa.length === 3 ? `–${pb[0]}` : `–${cv(pb)}`;
  }
  return { text, href: blbFromOsis(ref) };
};
const scriptureList = (refs) => !refs?.length ? '' : `<ul class="chips">${refs.map((r) => { const o = osis(r); return `<li>${ext(o.href, esc(o.text))}</li>`; }).join('')}</ul>`;

// Chronology display order (owner spec): CFAH anchor point, CFAH non-anchor dates (Table 1, paper text, Reply to Beckman), Ussher-Jones, Ussher, Jordan (secondary, display only), Bible, (MT arithmetic), Josephus, Raleigh, Clonmacnoise.
const ROW_ORDER = ['cfah:anchor_point', 'cfah:table1_baseline', 'cfah:beckman_reply', 'cfah:paper_text', 'cfah:', 'ussher-jones', 'jones-2019', 'ussher', 'jordan', 'jordan-compilation', 'generations', 'herodotus', 'morecraft', 'cory', 'shuckford', 'hales', 'gertoux', 'bible', 'masoretic-genealogy', 'josephus', 'raleigh-history-of-the-world', 'annals-of-clonmacnoise'];
const rowKey = (e) => (e.source === 'cfah' ? `cfah:${e.cfah_basis || ''}` : e.source);
const rowRank = (e) => { const i = ROW_ORDER.indexOf(rowKey(e)); return i < 0 ? 99 : i; };
const chronName = (e, opts = {}) => {
  if (e.source === 'cfah') {
    if (e.cfah_basis === 'anchor_point') return 'CFAH <span class="tag tag-t1">anchor point</span>';
    if (e.cfah_basis === 'table1_baseline') return 'CFAH-1 Table 1 <span class="tag tag-t2">non-anchor date</span>';
    if (e.cfah_basis === 'beckman_reply') return 'CFAH Reply to Beckman <span class="tag tag-t2">non-anchor date</span>';
    if (e.cfah_basis === 'paper_text') return 'CFAH <span class="tag tag-t2">non-anchor date</span>';
    return 'CFAH';
  }
  if (e.source === 'jordan') return 'Jordan <span class="tag tag-sec" title="Secondary display chronology; never sets the sort year">secondary</span>';
  if (e.source === 'herodotus') return `Herodotus <span class="tag tag-sec" title="Herodotus, The Histories (tr. Rawlinson); secondary display only; never sets the sort and gives no BC years">secondary</span><div class="small muted">The Histories, tr. Rawlinson</div>`;
  if (e.source === 'generations') {
    const book = !opts.hideBook && e.source_text_id && sourceById[e.source_text_id] ? `<div class="small muted">${esc(sourceById[e.source_text_id].short || sourceById[e.source_text_id].title)}</div>` : '';
    return `Generations <span class="tag tag-sec" title="Generations curriculum (Swanson et al.); secondary display only; supplies a provisional sort only where no tier 1-4 date exists">secondary</span>${book}`;
  }
  if (e.source === 'morecraft') return `Morecraft <span class="tag tag-sec" title="Joe Morecraft III, A Christian Survey of World History; secondary display only; supplies a provisional sort only to records it alone dates">secondary</span><div class="small muted">A Christian Survey of World History</div>`;
  if (e.source === 'cory') return `Cory <span class="tag tag-sec" title="Cory, Ancient Fragments (1876, ed. Hodges); secondary display only; never sets the sort and gives no BC years">secondary</span><div class="small muted">Ancient Fragments, 1876</div>`;
  if (e.source === 'shuckford') return `Shuckford <span class="tag tag-sec" title="Shuckford, Sacred and Profane History (1819, ed. Creighton), vol. 1; secondary display only; never sets the sort. Anno Mundi is not converted to BC.">secondary</span><div class="small muted">Sacred and Profane History, 1819</div>`;
  if (e.source === 'hales') return `Hales <span class="tag tag-sec" title="Hales, A New Analysis of Chronology (1830, 2nd ed.); secondary display only; never sets the sort. He prints B.C. years. Anno Mundi is not converted.">secondary</span><div class="small muted">A New Analysis of Chronology, 1830</div>`;
  if (e.source === 'gertoux') return `Gertoux <span class="tag tag-sec" title="Gérard Gertoux, Examination of anachronisms in biblical and Neo-Assyrian chronologies (2015, HAL hal-03207471v4); secondary display only; never sets the sort.">secondary</span><div class="small muted">HAL hal-03207471v4, 2015</div>`;
  if (e.source === 'jordan-compilation') return 'Jordan (compilation) <span class="tag tag-sec" title="Unnamed compiler\'s charts of Jordan\'s system; secondary display only">secondary</span>';
  if (e.source === 'jones-2019') return 'Ussher–Jones <div class="small muted edition">21st ed. (2019)</div>';
  const c = chronById[e.source];
  if (isConv(e) && c) return `${esc(c.authors?.length ? c.authors.join(', ') : c.name)} <span class="tag tag-conv" title="Conventional dating: display only; never sets the sort">conventional</span>${c.abbreviation ? `<div class="small muted">${esc(c.abbreviation)}</div>` : ''}`;
  return esc(c ? c.abbreviation || c.name : e.source);
};
const TIERS = {
  'cfah-anchor': { cls: 't1', label: 'Tier 1 · CFAH anchor point' },
  'cfah-table1': { cls: 't2', label: 'Tier 2 · CFAH non-anchor dates' },
  'ussher-jones': { cls: 't3', label: 'Tier 3 · Floyd Nolen Jones' },
  ussher: { cls: 't4', label: 'Tier 4 · Ussher, Annals of the World' },
  derived: { cls: 'td', label: 'Derived · sort year copied from a related record' },
  provisional: { cls: 'tp', label: 'Provisional · Generations curriculum date (no CFAH / Ussher–Jones / Ussher date exists; pending owner decision)' },
  calculated: { cls: 'tc', label: 'Calculated · arithmetic from printed figures (fills a gap only)' },
  none: { cls: 'tn', label: 'Undated · no tier gives a year' },
};
// Dating tiers are an inset grouped list. Each row is a switch. The label is not a capsule.
const tierToggle = (tier, label, pressed, swatch) => `<button type="button" class="inset-row tier-toggle" data-tier-toggle="${tier}" aria-pressed="${pressed ? 'true' : 'false'}"><span class="swatch ${swatch}" aria-hidden="true"></span><span class="inset-row-label">${esc(label)}</span><span class="switch" aria-hidden="true"></span></button>`;
const tierFilter = (buttons, noteId, note) => `<div class="inset-group"><div class="inset-list" role="group" aria-label="Dating tiers" aria-describedby="${noteId}">${buttons}</div><p class="inset-footer" id="${noteId}">${esc(note)}</p></div>`;
// Which entry set the sort (mirrors scripts/sort-rule.mjs).
// A reign-start ussher-jones year prefers the 23rd edition, then the stored year.
const sortingEntry = (entries, basis, sortYear) => {
  if (!basis) return null;
  const has = (e) => e.year_bc_ad != null;
  const t = basis.tier;
  const list = entries || [];
  const byYear = (hits) => (sortYear == null ? hits[0] : hits.find((e) => e.year_bc_ad === sortYear) || hits[0]) || null;
  if (t === 'cfah-anchor') return list.find((e) => e.source === 'cfah' && e.cfah_basis === 'anchor_point' && has(e));
  if (t === 'cfah-table1') return list.find((e) => e.source === 'cfah' && (e.cfah_basis === 'table1_baseline' || e.cfah_basis === 'beckman_reply') && has(e));
  if (t === 'ussher-jones') {
    const hits = list.filter((e) => e.source === 'ussher-jones' && has(e));
    if (basis.slot === 'reign_start') {
      const ed23 = hits.filter(isJones23);
      return byYear(ed23.length ? ed23 : hits);
    }
    return byYear(hits);
  }
  if (t === 'ussher') return byYear(list.filter((e) => e.source === 'ussher' && has(e)));
  if (t === 'provisional') return basis.chronology === 'morecraft' ? list.find((e) => e.source === 'morecraft' && has(e)) : list.find((e) => e.source === 'generations' && has(e) && !e.superseded_by);
  return null;
};
const sortEntriesOf = (rec) => {
  if (rec.sorting_basis?.slot === 'reign_start') return rec.dates?.reign || [];
  return rec.chronologies || rec.dates?.birth || [];
};
// Four-tier rule applied to any date list (birth/death/translated): CFAH anchor point > CFAH non-anchor dates > Floyd Nolen Jones > Ussher.
// Lists are stored in the documented order (scripts/sort-rule.mjs orderCfah), so the first hit in a tier is the one that sorts.
const TIER_PICKS = [
  ['cfah-anchor', (e) => e.source === 'cfah' && e.cfah_basis === 'anchor_point'],
  ['cfah-table1', (e) => e.source === 'cfah' && ['table1_baseline', 'paper_text', 'beckman_reply'].includes(e.cfah_basis)],
  ['ussher-jones', (e) => e.source === 'ussher-jones'],
  ['ussher', (e) => e.source === 'ussher'],
  // Provisional only (no tier 1-4 date): Generations curriculum, same rule as the record sort.
  ['provisional', (e) => e.source === 'generations' && !e.superseded_by],
  // ... then Morecraft, for people only it dates (the same order as the record sort).
  ['provisional', (e) => e.source === 'morecraft'],
];
const tierYear = (entries) => {
  for (const [tier, pick] of TIER_PICKS) {
    const e = (entries || []).find((x) => pick(x) && x.year_bc_ad != null);
    if (e) return { y: e.year_bc_ad, yEnd: e.year_bc_ad_end ?? null, tier };
  }
  return null;
};

// Display only. One top-level row per author (CFAH anchor, CFAH-1 Table 1 and CFAH paper text stay separate chronologies).
// Quotes that share a year nest under that date. A different year is a sub-row. Nothing here writes sorting_year, a tier or standby.
// Jones 2019 is the same author as Ussher–Jones. A differing year is a sub-row under that row.
const authorKey = (e) => {
  if (e.source === 'cfah') return `cfah:${e.cfah_basis || ''}`;
  if (e.source === 'jones-2019') return 'ussher-jones';
  return e.source;
};
const dateIdentity = (e) => {
  const years = [e.year_bc_ad, e.year_bc_ad_end, e.year_am, e.year_am_end];
  const sup = e.superseded_by || '';
  if (!years.some((y) => y != null)) return `text:${e.date ?? ''}\u001f${sup}`;
  return `year:${years.map((y) => (y == null ? '' : String(y))).join(',')}\u001f${sup}`;
};
const plainYear = (e) => {
  if (e.source === 'raleigh-history-of-the-world') return amLabel(e.year_am, e.year_am_end) || '';
  return [yearLabel(e.year_bc_ad, e.year_bc_ad_end), amLabel(e.year_am, e.year_am_end)].filter(Boolean).join(' · ');
};
const yearCell = (e) => {
  const years = e.source === 'raleigh-history-of-the-world'
    ? raleighAmHtml(e.year_am, e.year_am_end)
    : [yearLabel(e.year_bc_ad, e.year_bc_ad_end), amLabel(e.year_am, e.year_am_end)].filter(Boolean).join('<br>');
  return years || '<span class="muted">—</span>';
};
const apTags = (e) => `${e.cfah_ap ? `<span class="tag tag-ap">${esc(e.cfah_ap)}</span> ` : ''}${e.cfah_preprint ? '<span class="tag tag-preprint" title="OSF preprint: not peer-reviewed in Answers Research Journal">OSF preprint</span>' : ''}`;
const entryFlags = (e, setter, sortYear) => {
  const flags = [];
  if (e === setter) flags.push('<span class="flag flag-sort" title="This entry sets the sort year">Sets sort year</span>');
  if (sortYear != null && e.year_bc_ad != null && e.year_bc_ad !== sortYear) {
    const d = e.year_bc_ad - sortYear;
    flags.push(`<span class="flag flag-diff">Differs from sort year by ${Math.abs(d)} yr${Math.abs(d) === 1 ? '' : 's'}</span>`);
  }
  return flags;
};
const flagHtml = (flags) => (flags.length ? `<div class="flags">${flags.join(' ')}</div>` : '');
const citeBody = (e) => {
  const href = e.link || (['bible', 'masoretic-genealogy'].includes(e.source) ? blbFromText(e.citation) : null);
  const link = e.citation ? ext(href, esc(e.citation)) : '<span class="muted">—</span>';
  const edition = e.edition_note ? `<div class="note"><span class="tag tag-old">${esc(/not in/.test(e.edition_note) ? 'not in 2nd ed.' : 'edition')}</span> ${shown(e.edition_note)}</div>` : '';
  const note = e.note ? `<div class="note">${shown(e.note)}</div>` : '';
  return `${link}${edition}${note}`;
};
const sourceLine = (e) => {
  const src = e.source_text_id && sourceById[e.source_text_id];
  return src ? `<div class="small muted">${esc(src.short || src.title)}</div>` : '';
};
function supersededDetails(entries) {
  if (entries.length === 1) {
    const e = entries[0];
    const nb = sourceById[e.superseded_by];
    return `<details><summary><span class="tag tag-old">superseded</span> ${shown(e.date)} <span class="small muted">· ${esc(e.edition_note || `superseded by ${nb?.short || e.superseded_by}`)}</span></summary>
<div class="small">${yearLabel(e.year_bc_ad, e.year_bc_ad_end) || ''}${e.precision ? ` · Precision: ${esc(e.precision)}` : ''}</div>
<div>${e.citation ? ext(e.link, esc(e.citation)) : ''}</div>${e.note ? `<div class="note">${shown(e.note)}</div>` : ''}</details>`;
  }
  const e0 = entries[0];
  const nb = sourceById[e0.superseded_by];
  const label = plainYear(e0) || displaySpelling(e0.date || '') || 'superseded';
  const sameText = entries.every((e) => e.date === e0.date);
  const items = entries.map((e) => {
    const quote = !sameText && e.date ? `<div class="date-quote">${shown(e.date)}</div>` : '';
    return `<li>${quote}${sourceLine(e)}<div>${e.citation ? ext(e.link, esc(e.citation)) : ''}</div>${e.note ? `<div class="note">${shown(e.note)}</div>` : ''}</li>`;
  }).join('');
  return `<details><summary><span class="tag tag-old">superseded</span> ${esc(label)} <span class="small muted">· ${esc(e0.edition_note || `superseded by ${nb?.short || e0.superseded_by}`)}</span></summary>
<ul class="date-quotes">${items}</ul></details>`;
}
function dateCell(entries) {
  const pending = entries.every((e) => e.date == null);
  const texts = entries.map((e) => e.date ?? null);
  const sameText = texts.every((t) => t === texts[0]);
  const body = pending
    ? '<span class="muted">Not yet established</span>'
    : shown(sameText ? texts[0] : (plainYear(entries[0]) || texts.find(Boolean) || ''));
  const apSame = new Set(entries.map((e) => e.cfah_ap || '')).size === 1 && new Set(entries.map((e) => (e.cfah_preprint ? '1' : ''))).size === 1;
  const tagged = entries.find((e) => e.cfah_ap || e.cfah_preprint);
  const tags = apSame && tagged ? `<div>${apTags(tagged)}</div>` : '';
  const precisions = new Set(entries.map((e) => e.precision || ''));
  const prec = !pending && precisions.size === 1 && [...precisions][0] ? `<div class="small muted">Precision: ${esc([...precisions][0])}</div>` : '';
  const edition = entries.every((e) => e.source === 'jones-2019') ? '<div class="small muted edition">21st ed. (2019)</div>' : '';
  return `${edition}${body}${tags}${prec}`;
}
function quoteList(entries, setter, sortYear) {
  const sameText = entries.every((e) => (e.date ?? null) === (entries[0].date ?? null));
  const showSource = new Set(entries.map((e) => e.source_text_id || '')).size > 1;
  const showAp = new Set(entries.map((e) => e.cfah_ap || '')).size > 1 || new Set(entries.map((e) => (e.cfah_preprint ? '1' : ''))).size > 1;
  const showPrec = new Set(entries.map((e) => (e.date == null ? '' : (e.precision || '')))).size > 1;
  const items = entries.map((e) => {
    const quote = !sameText && e.date != null ? `<div class="date-quote">${shown(e.date)}</div>` : '';
    const src = showSource ? sourceLine(e) : '';
    const ap = showAp && (e.cfah_ap || e.cfah_preprint) ? `<div>${apTags(e)}</div>` : '';
    const prec = showPrec && e.precision && e.date != null ? `<div class="small muted">Precision: ${esc(e.precision)}</div>` : '';
    return `<li>${quote}${src}${citeBody(e)}${ap}${prec}</li>`;
  }).join('');
  const who = entries.find((e) => e === setter) || entries.find((e) => e.year_bc_ad != null) || entries[0];
  return `<ul class="date-quotes">${items}</ul>${flagHtml(entryFlags(who, setter, sortYear))}`;
}
function authorLabel(entries) {
  const ids = new Set(entries.map((e) => e.source_text_id || ''));
  return chronName(entries[0], { hideBook: ids.size > 1 });
}
function renderSingleRow(e, setter, sortYear) {
  const key = esc(authorKey(e));
  if (e.superseded_by) {
    return `<tr class="superseded" data-author="${key}">
<th scope="row">${chronName(e)}</th>
<td colspan="3">${supersededDetails([e])}</td>
</tr>`;
  }
  const pending = e.date == null;
  return `<tr class="${pending ? 'pending' : ''}${e === setter ? ' is-sort' : ''}" data-author="${key}">
<th scope="row">${chronName(e)}</th>
<td>${dateCell([e])}</td>
<td class="nowrap">${yearCell(e)}</td>
<td>${citeBody(e)}${flagHtml(entryFlags(e, setter, sortYear))}</td>
</tr>`;
}
function renderDateRow(key, label, entries, setter, sortYear, { sub, span }) {
  const sup = entries.every((e) => e.superseded_by);
  const pending = entries.every((e) => e.date == null);
  const sets = entries.some((e) => e === setter);
  const classes = [];
  if (pending && !sup) classes.push('pending');
  if (sets) classes.push('is-sort');
  if (sup && span === 1) classes.push('superseded');
  if (sub) classes.push('chron-sub');
  const cls = classes.length ? ` class="${classes.join(' ')}"` : '';
  const attr = sub ? ` data-author-sub="${esc(key)}"` : ` data-author="${esc(key)}"`;
  const th = sub ? '' : `<th scope="${span > 1 ? 'rowgroup' : 'row'}"${span > 1 ? ` rowspan="${span}"` : ''}>${label}</th>`;
  if (sup) {
    const cellCls = span > 1 ? ' class="superseded"' : '';
    return `<tr${cls}${attr}>
${th}<td colspan="3"${cellCls}>${supersededDetails(entries)}</td>
</tr>`;
  }
  const dateCls = sub ? ' class="date-sub"' : '';
  const cites = entries.length === 1 ? `${citeBody(entries[0])}${flagHtml(entryFlags(entries[0], setter, sortYear))}` : quoteList(entries, setter, sortYear);
  return `<tr${cls}${attr}>
${th}<td${dateCls}>${dateCell(entries)}</td>
<td class="nowrap">${yearCell(entries[0])}</td>
<td>${cites}</td>
</tr>`;
}
function chronTable(entries, { sortYear, basis, caption }) {
  const sorted = [...entries].map((e, i) => ({ e, i })).sort((a, b) => rowRank(a.e) - rowRank(b.e) || a.i - b.i).map((x) => x.e);
  const setter = sortingEntry(entries, basis, sortYear);
  const groups = [];
  const index = new Map();
  for (const e of sorted) {
    const key = authorKey(e);
    if (!index.has(key)) {
      index.set(key, groups.length);
      groups.push({ key, entries: [] });
    }
    groups[index.get(key)].entries.push(e);
  }
  const rows = groups.map((group) => {
    if (group.entries.length === 1) return renderSingleRow(group.entries[0], setter, sortYear);
    const dates = [];
    const seen = new Map();
    for (const e of group.entries) {
      const id = dateIdentity(e);
      if (!seen.has(id)) {
        seen.set(id, dates.length);
        dates.push([]);
      }
      dates[seen.get(id)].push(e);
    }
    const label = authorLabel(group.entries);
    if (dates.length === 1) return renderDateRow(group.key, label, dates[0], setter, sortYear, { sub: false, span: 1 });
    return dates.map((list, i) => renderDateRow(group.key, label, list, setter, sortYear, { sub: i > 0, span: dates.length })).join('\n');
  }).join('\n');
  return `<div class="table-wrap" role="region" aria-label="${shown(caption)}" tabindex="0"><table class="chron">
<caption>${shown(caption)}</caption>
<thead><tr><th scope="col">Chronology</th><th scope="col">Date as stated</th><th scope="col">Year (BC / AM)</th><th scope="col">Citation &amp; note</th></tr></thead>
<tbody>${rows}</tbody></table></div>`;
}

// Data-driven disagreement detection (no new dates: compares stated figures only)
function disagreements(entries, sortYear) {
  const out = [];
  const bc = {}; const am = {};
  for (const e of entries) {
    if (e.superseded_by) continue; // older edition: noted on its collapsed row instead
    const name = e.source === 'cfah' ? (e.cfah_basis === 'table1_baseline' ? 'CFAH-1 Table 1' : e.cfah_basis === 'beckman_reply' ? 'CFAH Reply to Beckman' : 'CFAH') : (chronById[e.source]?.abbreviation || chronById[e.source]?.name || e.source);
    if (e.year_bc_ad != null) (bc[e.year_bc_ad] ||= new Set()).add(name);
    if (e.year_am != null) (am[e.year_am] ||= new Set()).add(name);
  }
  const fmt = (o, f) => Object.entries(o).sort((a, b) => a[0] - b[0]).map(([y, s]) => `<strong>${esc(f(+y))}</strong> (${esc([...s].join(', '))})`).join('; ');
  if (Object.keys(bc).length > 1) out.push(`BC years differ: ${fmt(bc, (y) => yearLabel(y))}.`);
  if (Object.keys(am).length > 1) out.push(`Anno Mundi figures differ: ${fmt(am, (y) => `AM ${y}`)}.`);
  return out;
}

// The Conventional dating block: last in a record's dates, red, with the group's note. sections = [{ label, entries }].
function conventionalBlock(title, sections) {
  const list = sections.filter((x) => x.entries?.length);
  if (!convGroup || !list.length) return '';
  const tables = list.map((x) => `${x.label ? `<h3 class="conv-slot">${esc(x.label)}</h3>` : ''}${chronTable(x.entries, { sortYear: null, basis: null, caption: `${x.label ? `${x.label} of ` : 'Dates for '}${displaySpelling(title)}, conventional dating` })}`).join('');
  return `<section class="card conv-dating" id="conventional-dating" aria-labelledby="conv-h" data-group="conventional">
<h2 id="conv-h">${esc(convGroup.name)} <span class="conv-label">display only</span></h2>
<p class="conv-note">${esc(convGroup.note)}</p>
${list.some((x) => x.entries.some((e) => e.source === 'dynasty-of-slaves')) ? `<p class="conv-link"><a href="${DOS_TIMELINE}">Dynasty of Slaves timeline</a></p>` : ''}
${tables}</section>`;
}

function flagsSection(rec, entries) {
  const auto = entries ? disagreements(entries, rec.sorting_year) : [];
  const oq = rec.open_questions || [];
  if (!auto.length && !oq.length) return '';
  return `<section class="card flags-card" aria-labelledby="flags-h"><h2 id="flags-h">Disagreements &amp; open questions</h2>
${auto.length ? `<ul class="flag-list">${auto.map((t) => `<li><span class="flag flag-diff">Chronologies disagree</span> ${t}</li>`).join('')}</ul>` : ''}
${oq.length ? `<ul class="flag-list">${oq.map((t) => `<li><span class="flag flag-oq">Open question</span> ${shown(t)}</li>`).join('')}</ul>` : ''}
<p class="small muted">Flags are generated from the figures stored in the data. The master timeline still sorts by the CFAH-weighted sort year.</p></section>`;
}

function sortBadge(rec) {
  const b = rec.sorting_basis || {};
  const t = (b.tier === 'provisional' && b.chronology === 'morecraft' ? { cls: 'tp', label: 'Provisional · Morecraft date (no CFAH / Ussher–Jones / Ussher / Generations date exists; pending owner decision)' } : TIERS[b.tier]) || { cls: 'tn', label: b.tier || 'unknown' };
  const ent = sortingEntry(sortEntriesOf(rec), b, rec.sorting_year);
  const yl = yearLabel(rec.sorting_year, b.slot === 'reign_start' || b.tier === 'calculated' ? null : ent?.year_bc_ad_end) || 'Undated';
  const shownYear = b.tier === 'calculated' ? `calc. ${yl}` : yl;
  let extra = '';
  if (b.tier === 'derived' && b.derived_from) extra = ` from ${link(b.derived_from)}`;
  const calcSlot = b.slot === 'death' ? 'Sorted by a calculated death' : b.slot === 'translated' ? 'Sorted by a calculated translation' : b.slot === 'reign_start' ? 'Sorted by a calculated reign start' : 'Sorted by a calculated birth';
  const slotLine = b.tier === 'calculated'
    ? `<p class="sort-slot">${esc(calcSlot)}.</p>`
    : (b.slot === 'reign_start' ? `<p class="sort-slot">${esc(reignStartPhrase(b.tier))}.</p>` : '');
  return `<div class="sortbox">
<div class="sortyear"><span class="small muted">Sort year</span><strong>${esc(shownYear)}</strong>
<p class="tier-line"><span class="swatch tier-${t.cls}" aria-hidden="true"></span><span class="tier tier-${t.cls}">${esc(t.label)}</span>${extra}</p>
${slotLine}${b.note ? `<p class="small muted">${shown(b.note)}</p>` : ''}</div></div>`;
}

const linkList = (ids, title) => !ids?.length ? '' : `<section class="card"><h2>${esc(title)}</h2><ul class="links">${ids.map((id) => `<li>${link(id)}</li>`).join('')}</ul></section>`;

// ---------- CFAH chart gallery (links only; images are never copied) ----------
const chartCard = (c, h = 'h2') => `<li class="chart-card" id="${esc(c.id)}">
${c.thumbnail ? `<a class="chart-thumb" href="${esc(c.image_url)}" rel="noopener" target="_blank"><img src="${esc(c.thumbnail)}" alt="${esc(c.caption)}" loading="lazy" decoding="async" referrerpolicy="strict-origin-when-cross-origin"><span class="visually-hidden"> (full image opens in a new tab)</span></a>` : `<div class="chart-text" aria-hidden="true"><span>${esc(c.paper)}</span><span>${esc(c.figure)}</span></div>`}
<div class="chart-body"><${h} class="chart-title">${esc(c.paper)} · ${esc(c.figure)}</${h}>
<p>${esc(c.caption)}</p>
<p class="small muted">${esc(c.section)}</p>
${c.credit ? `<p class="small muted">Image credit (per the paper): ${esc(c.credit)}</p>` : ''}
<ul class="links small"><li>${ext(c.image_url, c.thumbnail ? 'Open image' : 'Open file on OSF')}</li><li>${ext(c.paper_url, 'Open paper')}</li></ul>
${c.related?.length ? `<p class="small">Records: ${c.related.map(link).join(', ')}</p>` : ''}
<p class="small muted">${esc(c.host)}</p></div></li>`;
const chartsFor = (id) => charts.filter((c) => c.related?.includes(id));
const chartSection = (id) => { const cs = chartsFor(id); return !cs.length ? '' : `<section class="card"><h2>CFAH charts</h2><ul class="chart-grid chart-grid-small">${cs.map((c) => chartCard(c, 'h3')).join('')}</ul><p class="small"><a href="/gallery/">All CFAH charts</a></p></section>`; };

// ---------- Gustave Doré, Bible illustrations (1866) ----------
// Display images come from the Internet Archive IIIF Image API (data/illustrations/dore-1866.json); none is copied.
// A small local WebP thumbnail (site/static/img/dore/thumbs/NNN.webp) shows at once, blurred, under the spinner,
// until the IIIF image loads over it. If IIIF fails entirely the thumbnail stays, with the Archive.org link.
// v2 is the image the page requests. v3 is the fallback (site/src/dore.js retries once, then links to Archive.org).
// Plates listed in data/illustrations/dore-thumbs-pending.json have no local thumbnail yet (no thumb_width):
// their frame keeps the reserved aspect-ratio box and the spinner, with no placeholder image; the gallery
// dot is a plain dot; the index loads a ~300 px IIIF image (v2, then v3) instead.
const hasThumb = (il) => Number.isInteger(il.thumb_width) && Number.isInteger(il.thumb_height);
// One illustration: a figure. Two or more: a swipeable gallery (scroll-snap).
// The figure sits beside the title. On a narrow screen it stacks under the title.
const doreIds = (il) => il.records.map((r) => r.id);
const doreFor = (id) => doreDoc.illustrations.filter((il) => doreIds(il).includes(id)).sort((a, b) => a.number - b.number);
const doreFigure = (il, i, n, currentId) => {
  const ref = il.scripture_ref ? osis(il.scripture_ref) : null;
  const others = doreIds(il).filter((r) => r !== currentId && byId[r]);
  const urls = doreUrls(il.file);
  const fileNo = `${String(il.number).padStart(3, '0')}${il.suffix || ''}`;
  return `<figure class="dore-fig${n > 1 ? ' dore-slide' : ''}"${n > 1 ? ` role="group" aria-roledescription="slide" aria-label="${i + 1} of ${n}: ${esc(il.title)}"` : ''}>
<div class="dore-frame" style="aspect-ratio: ${il.original_width} / ${il.original_height}" aria-busy="true">${hasThumb(il) ? `<img class="dore-thumb" src="${doreThumbPublicPath(il.number)}" width="${il.thumb_width}" height="${il.thumb_height}"${i === 0 ? '' : ' loading="lazy"'} decoding="async" alt="" aria-hidden="true">` : ''}<div class="dore-loading" role="status"><span class="dore-spinner" aria-hidden="true"></span><span class="visually-hidden">Loading illustration</span></div>
<a href="${esc(il.details_url)}" rel="noopener" target="_blank"><img class="dore-img" src="${esc(il.image_small)}" srcset="${esc(il.image_small)} ${SMALL_W}w, ${esc(il.image)} ${DISPLAY_W}w" sizes="(min-width: 800px) 340px, 92vw" width="${DISPLAY_W}" height="${il.display_height}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fallback-src="${esc(urls.small_v3)}" data-fallback-srcset="${esc(urls.small_v3)} ${SMALL_W}w, ${esc(urls.display_v3)} ${DISPLAY_W}w" alt="Gustave Doré, ${esc(il.title)} (wood engraving, 1866)"><span class="visually-hidden"> (opens on Archive.org in a new tab)</span></a>
<p class="dore-unavailable small muted" hidden>The Internet Archive did not return this image just now. ${ext(il.details_url, 'Open it on Archive.org')}.</p></div>
<figcaption><span class="dore-title">${esc(il.title)}</span><br><span class="small">Gustave Doré, 1866. Archive.org file ${fileNo}.${ref ? ` Scene: ${ext(ref.href, esc(ref.text))}.` : ''}</span>
<ul class="links small"><li>${ext(il.details_url, 'Open on Archive.org')}</li>${others.length ? `<li>Also on: ${others.map(link).join(', ')}</li>` : ''}</ul></figcaption></figure>`;
};
const doreSection = (id) => {
  const ils = doreFor(id);
  if (!ils.length) return '';
  const n = ils.length;
  // No visible heading (Kevin, 2026-10-29): the section is labelled for assistive technology only.
  // The public-domain credit is in the site footer (doreCredit), not here.
  if (n === 1) return `<section class="card dore record-dore" aria-label="Illustration">${doreFigure(ils[0], 0, 1, id)}</section>`;
  return `<section class="card dore record-dore" aria-label="Illustrations, ${n}">
<div class="dore-gallery" data-dore-gallery role="region" aria-roledescription="carousel" aria-label="Illustrations">
<div class="dore-track" tabindex="0" aria-label="Illustrations: swipe, or use the arrow keys">${ils.map((il, i) => doreFigure(il, i, n, id)).join('')}</div>
<div class="dore-controls"><button type="button" class="dore-btn" data-dore="prev" aria-label="Previous illustration">‹ Prev</button>
<ol class="dore-dots">${ils.map((il, i) => `<li><button type="button" class="dore-dot" aria-label="Show ${i + 1}: ${esc(il.title)}">${hasThumb(il) ? `<img src="${doreThumbPublicPath(il.number)}" width="${il.thumb_width}" height="${il.thumb_height}" loading="lazy" decoding="async" alt="">` : '<span class="dore-dot-plain" aria-hidden="true"></span>'}</button></li>`).join('')}</ol>
<button type="button" class="dore-btn" data-dore="next" aria-label="Next illustration">Next ›</button><span class="dore-status small muted" aria-live="polite"></span></div>
</div></section>`;
};
// The Doré section comes first in the source so that, from 800px up, it floats right beside the title and
// the cards after it narrow beside it (display: flow-root) and go full width below it: no empty gap
// under the sort-year card. Under 800px, CSS order puts it back under the title.
const recordTop = (id, identity) => {
  const dore = doreSection(id);
  if (!dore) return identity;
  return `<div class="record-top">${dore}<div class="record-head">${identity}</div></div>`;
};
const articleOpen = (id) => (doreFor(id).length ? '<article class="has-dore">' : '<article>');
const doreScript = (id) => (doreFor(id).length ? '<script src="/assets/dore.js" defer></script>' : '');

function sourcesSection(rec) {
  const fsl = rec.free_source_links || [];
  const ids = uniqSrc(rec.sources || []).filter((s) => !fsl.some((l) => l.source_id === s.id));
  if (!fsl.length && !ids.length) return '';
  const li = (s, url, locator) => `<li>${ext(url || s?.url, esc(s?.title || 'Source'))}${locator ? ` <span class="muted">— ${esc(locator)}</span>` : ''}${s?.access ? ` <span class="tag">${esc(s.access)}</span>` : ''}${s ? readerLinkForSource(s.id) : ''}</li>`;
  return `<section class="card"><h2>Free sources</h2><ul class="links">
${fsl.map((l) => li(sourceById[l.source_id], l.url, l.locator)).join('')}
${ids.map((s) => li(s, null, null)).join('')}</ul>
<p class="small muted">Copyrighted works (CFAH papers, F. N. Jones) are linked, not reproduced.</p></section>`;
}

function mapThumbs(ids) {
  const list = (ids || []).map((id) => byId[id]).filter(Boolean);
  if (!list.length) return '';
  return `<section class="card"><h2>Maps</h2><ul class="thumbs">${list.map((m) => `<li><a class="thumb" href="${urlOf(m)}">${m.thumbnail ? `<img src="${esc(m.thumbnail)}" alt="Thumbnail of ${esc(m.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : '<span class="noimg" aria-hidden="true">🗺</span>'}<span>${esc(m.title)}</span></a></li>`).join('')}</ul></section>`;
}

// ---------- layout ----------
function page({ title, desc, body, path, pagefind = true, pagefindIgnore = false, extraHead = '', scripts = '', type, book, chrome = true }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${shown(title)} · Ancient History Timeline</title>
<meta name="description" content="${shown(desc || '')}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#f5f5f7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/styles.css">
${extraHead}
</head>
<body${pagefindIgnore ? ' data-pagefind-ignore' : ''}${chrome ? '' : ' class="reader-fullscreen"'}>
<a class="skip" href="#main">Skip to content</a>
${chrome ? `<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/">Ancient History Timeline</a>
    <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="primary-nav" hidden>
      <svg class="nav-icon" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3 5h14M3 10h14M3 15h14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>
      <span class="visually-hidden">Menu</span>
    </button>
    <nav id="primary-nav" aria-label="Primary"><ul>
      <li><a href="/"${path === '/' ? ' aria-current="page"' : ''}>Timeline</a></li>
      <li><a href="/browse/"${path === '/browse/' ? ' aria-current="page"' : ''}>Browse</a></li>
      <li><a href="/chronologies/"${path === '/chronologies/' || path.startsWith('/chronologies/') ? ' aria-current="page"' : ''}>Chronologies</a></li>
      <li><a href="/gallery/"${path === '/gallery/' ? ' aria-current="page"' : ''}>Charts</a></li>
      <li><a href="/library/"${path === '/library/' || path.startsWith('/library/') ? ' aria-current="page"' : ''}>Library</a></li>
      <li><a href="/about/"${path === '/about/' ? ' aria-current="page"' : ''}>About</a></li>
    </ul></nav>
    <form class="header-search" action="/search/" method="get" role="search">
      <label for="q" class="visually-hidden">Search</label>
      <input id="q" name="q" type="search" placeholder="Search" autocomplete="off">
    </form>
  </div>
</header>
<script src="/assets/nav.js"></script>` : ''}
<main id="main" class="wrap"${pagefind && !pagefindIgnore ? ' data-pagefind-body' : ''}>
${type ? `<span hidden data-pagefind-filter="type">${esc(type)}</span>` : ''}${book ? `<span hidden data-pagefind-filter="book">${esc(book)}</span>` : ''}
${body}
</main>
${chrome ? `<footer class="site-footer"><div class="wrap small muted">
<p>Young-Earth Creation framework; the Bible is the infallible standard. Sorted by <a href="/chronologies/">CFAH</a> anchor points (Griffith &amp; White), then CFAH non-anchor dates, Floyd Nolen Jones, and Ussher, <i>Annals of the World</i>.</p>
<p>Place data © <a href="https://www.openbible.info/geo/" rel="noopener">OpenBible.info</a>, <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a>. Map tiles © <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> contributors. Historic maps: <a href="https://www.loc.gov/maps/" rel="noopener">Library of Congress</a>. Timeline: <a href="https://visjs.org/" rel="noopener">vis-timeline</a>; family chart: <a href="https://github.com/donatso/family-chart" rel="noopener">family-chart</a>; map: <a href="https://leafletjs.com/" rel="noopener">Leaflet</a>; search: <a href="https://pagefind.app/" rel="noopener">Pagefind</a>. Reference finding: <a href="https://github.com/bibleup/bibleup" rel="noopener">BibleUp</a>.</p>
<p class="dore-credit">Gustave Doré's Bible illustrations (1866) are public domain. Images are served by the Internet Archive (<a href="https://archive.org/details/gustavedore" rel="noopener">gustavedore</a>); small thumbnails are stored on this site. Titles and numbers are the Archive.org file names. <a href="/illustrations/dore/">All ${doreDoc.illustrations.length} plates</a>.</p>
<p>A written Bible reference opens the Berean Standard Bible from <a href="https://bible.helloao.org/" rel="noopener">bible.helloao.org</a>, with the Amundson Interpretive Version from <a href="https://aivbible.kevinamundson.me" rel="noopener">aivbible.kevinamundson.me</a>. Scripture links still open the Berean Literal Bible on BibleHub.</p>
</div></footer>` : ''}
${scripts}
<script src="/assets/bibleup.js" defer></script>
</body></html>`;
}

const out = (rel, html) => { const p = join(DIST, rel); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, protectHtml(html)); };
const head = (rec, opts = {}) => `<p class="eyebrow">${esc(TYPE_LABEL[rec.type])}</p><h1>${shown(rec.title)}</h1>${!opts.hideAlt && rec.alt_names?.length ? `<p class="muted">Also: ${shown(rec.alt_names.join(', '))}</p>` : ''}${rec.summary ? `<p class="lede">${shown(rec.summary)}</p>` : ''}`;
const crumbs = (rec) => `<nav aria-label="Breadcrumb" class="crumbs"><ol><li><a href="/">Timeline</a></li><li><a href="/browse/#${DIRS[rec.type]}">${esc(TYPE_LABEL[rec.type])}s</a></li><li aria-current="page">${shown(rec.title)}</li></ol></nav>`;
const leafletHead = '<link rel="stylesheet" href="/assets/vendor/leaflet/leaflet.css">';
const leafletScript = '<script src="/assets/vendor/leaflet/leaflet.js" defer></script>';

// ---------- reverse indexes ----------
const eventsAt = (locId) => events.filter((e) => e.locations?.includes(locId)).map((e) => e.id);
const recordsUsingMap = (mapId) => [...events, ...locations].filter((r) => r.maps?.includes(mapId)).map((r) => r.id);
const eventsWith = (pid) => events.filter((e) => e.people?.includes(pid)).map((e) => e.id);

// Location payload for client maps
const locPayload = (l) => ({ id: l.id, title: displaySpelling(l.title), lat: l.lat, lng: l.lng, url: urlOf(l), certainty: l.certainty?.level || 'unknown', percent: l.certainty?.percent ?? null, summary: displaySpelling(l.summary || '') });
const jsonScript = (id, obj) => `<script type="application/json" id="${id}">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// ---------- build ----------
rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
cpSync(join(here, 'src'), join(DIST, 'assets'), { recursive: true });
// site/static/ is copied to the site root as is (Doré thumbnails: /img/dore/thumbs/NNN.webp).
if (existsSync(join(here, 'static'))) cpSync(join(here, 'static'), DIST, { recursive: true });
mkdirSync(join(DIST, 'assets/vendor/leaflet'), { recursive: true });
cpSync(join(NM, 'leaflet/dist/leaflet.js'), join(DIST, 'assets/vendor/leaflet/leaflet.js'));
cpSync(join(NM, 'leaflet/dist/leaflet.css'), join(DIST, 'assets/vendor/leaflet/leaflet.css'));
cpSync(join(NM, 'leaflet/dist/images'), join(DIST, 'assets/vendor/leaflet/images'), { recursive: true });
cpSync(join(NM, 'leaflet/LICENSE'), join(DIST, 'assets/vendor/leaflet/LICENSE.txt'));
mkdirSync(join(DIST, 'assets/vendor/vis-timeline'), { recursive: true });
cpSync(join(NM, 'vis-timeline/standalone/umd/vis-timeline-graph2d.min.js'), join(DIST, 'assets/vendor/vis-timeline/vis-timeline-graph2d.min.js'));
cpSync(join(NM, 'vis-timeline/styles/vis-timeline-graph2d.min.css'), join(DIST, 'assets/vendor/vis-timeline/vis-timeline-graph2d.min.css'));
cpSync(join(NM, 'vis-timeline/LICENSE.MIT.txt'), join(DIST, 'assets/vendor/vis-timeline/LICENSE.MIT.txt'));
mkdirSync(join(DIST, 'assets/vendor/bibleup'), { recursive: true });
cpSync(join(NM, '@bibleup/bibleup/LICENSE'), join(DIST, 'assets/vendor/bibleup/LICENSE.txt'));
{
  // BibleUp's matcher, then site/src/bibleup.js. One file, one script tag on every page.
  const lib = readFileSync(join(NM, '@bibleup/bibleup/dist/umd/bibleup-core.min.js'), 'utf8').replace(/\n?\/\/# sourceMappingURL=.*\s*$/, '\n');
  const init = readFileSync(join(here, 'src/bibleup.js'), 'utf8');
  writeFileSync(join(DIST, 'assets/bibleup.js'), `${lib}${init}`);
}
mkdirSync(join(DIST, 'assets/vendor/d3'), { recursive: true });
cpSync(join(NM, 'd3/dist/d3.min.js'), join(DIST, 'assets/vendor/d3/d3.min.js'));
cpSync(join(NM, 'd3/LICENSE'), join(DIST, 'assets/vendor/d3/LICENSE.txt'));
mkdirSync(join(DIST, 'assets/vendor/family-chart'), { recursive: true });
cpSync(join(NM, 'family-chart/dist/family-chart.min.js'), join(DIST, 'assets/vendor/family-chart/family-chart.min.js'));
cpSync(join(NM, 'family-chart/dist/styles/family-chart.css'), join(DIST, 'assets/vendor/family-chart/family-chart.css'));
cpSync(join(NM, 'family-chart/LICENSE.txt'), join(DIST, 'assets/vendor/family-chart/LICENSE.txt'));

// Tiered records sort before a standby placement in the same year. A null year stays last.
const sortKey = (a, b) => {
  const ya = placeYear(a);
  const yb = placeYear(b);
  const nameOf = (r) => displaySpelling(r.title);
  if (ya == null && yb == null) return nameOf(a).localeCompare(nameOf(b), 'en');
  if (ya == null) return 1;
  if (yb == null) return -1;
  if (ya !== yb) return ya - yb;
  const sa = a.sorting_year == null && a.standby ? 1 : 0;
  const sb = b.sorting_year == null && b.standby ? 1 : 0;
  if (sa !== sb) return sa - sb;
  return (a.sort_order_within_year ?? 0) - (b.sort_order_within_year ?? 0) || nameOf(a).localeCompare(nameOf(b), 'en');
};
const tierCls = (r) => (TIERS[r.sorting_basis?.tier] || TIERS.none).cls;

// Home
{
  const standbyRecords = [...events, ...people].filter((r) => r.sorting_year == null && r.standby);
  const standbySummary = standbyCounts([...events, ...people]);
  const stamp = (rec, item) => {
    const short = raleighRecordShort(dateEntries(rec));
    return short ? { ...item, raleigh: short } : item;
  };
  const items = [
    ...events.filter((e) => e.sorting_year != null).map((e) => stamp(e, { id: e.id, group: 'events', title: displaySpelling(e.title), y: e.sorting_year, yEnd: e.chronologies.find((c) => c === sortingEntry(e.chronologies, e.sorting_basis))?.year_bc_ad_end ?? null, label: yearLabel(e.sorting_year), tier: tierCls(e), url: urlOf(e), order: e.sort_order_within_year ?? 0 })),
    ...people.filter((p) => p.sorting_year != null).map((p) => {
      const slot = p.sorting_basis?.slot;
      const calc = p.sorting_basis?.tier === 'calculated';
      const prefix = calc ? 'calc. ' : '';
      const reignSort = slot === 'reign_start';
      const end = reignSort || calc ? null : (tierYear(p.dates?.death) || tierYear(p.dates?.translated));
      const yEnd = end && end.y != null && end.y > p.sorting_year ? end.y : null;
      const label = slot === 'death' ? `${prefix}died ${yearLabel(p.sorting_year)}`
        : slot === 'translated' ? `${prefix}translated ${yearLabel(p.sorting_year)}`
        : reignSort ? `${prefix}reign start ${yearLabel(p.sorting_year)}`
        : (yEnd != null ? `${prefix}${yearLabel(p.sorting_year)} – ${yearLabel(yEnd)}` : `${prefix}born ${yearLabel(p.sorting_year)}`);
      return stamp(p, { id: p.id, group: 'people', title: displaySpelling(p.title), y: p.sorting_year, yEnd, label, tier: tierCls(p), url: urlOf(p), order: 0 });
    }),
    ...standbyRecords.map((r) => stamp(r, { id: r.id, group: r.type === 'event' ? 'events' : 'people', title: displaySpelling(r.title), y: r.standby.year_bc_ad, yEnd: null, label: standbyItemLabel(r), tier: 'standby', standby: true, url: urlOf(r), order: 50 })),
  ];
  const chrono = [...events.filter((e) => e.sorting_year != null), ...standbyRecords].sort(sortKey);
  const undated = [...events, ...people].filter((r) => r.sorting_year == null && !r.standby);
  const chronoLi = (r) => {
    const standby = r.sorting_year == null && !!r.standby;
    const y = placeYear(r);
    const mark = standby
      ? '<span class="tag tag-standby">standby</span>'
      : `<span class="tier-line"><span class="swatch tier-${tierCls(r)}" aria-hidden="true"></span><span class="tier tier-${tierCls(r)}">${esc((TIERS[r.sorting_basis?.tier] || TIERS.none).label.split(' · ')[0])}</span></span>`;
    const rawYear = yearLabel(y) || 'Undated';
    const yr = r.sorting_basis?.tier === 'calculated' ? `calc. ${rawYear}` : rawYear;
    return `<li data-placement="${standby ? 'standby' : 'tier'}" data-year="${y ?? ''}"><span class="yr">${esc(yr)}</span><a href="${urlOf(r)}">${shown(r.title)}</a> ${mark}${raleighAside(r)}</li>`;
  };
  const body = `
<section class="hero">
  <h1>Universal Ancient History Timeline</h1>
  <p class="lede">A timeline of the mighty works of God among the nations, beginning at Creation and drawn from the earliest sources available. Records are sorted by the <a href="/chronologies/">Chronological Framework of Ancient History</a> (CFAH), with Scripture as the infallible standard. Other chronologies (Ussher–Jones, Ussher, Jordan, Josephus, Herodotus, Raleigh, Cory, Shuckford, Hales, Gertoux, the Irish annals, and more) are shown side by side for comparison.</p>
</section>
<section class="card" aria-labelledby="tl-h">
  <div class="section-head">
    <div class="tl-title-row">
      <h2 id="tl-h">Timeline</h2>
      <button type="button" class="icon-btn" id="tl-range-open" aria-haspopup="dialog" aria-controls="tl-range-dialog" aria-expanded="false" aria-label="Choose the years shown"><svg class="icon-cal" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="15.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
    </div>
    <div class="toolbar" role="group" aria-label="Timeline controls">
      <button type="button" data-tl="in" aria-label="Zoom in">+</button>
      <button type="button" data-tl="out" aria-label="Zoom out">−</button>
      <button type="button" data-tl="fit">Show all</button>
    </div></div>
  <p class="small muted">Drag, swipe, or use the scroll bars. Events and People each stay on screen, with a scroll bar of their own. The calendar sets the years shown on both. Tier 1 is on. Turn other dating tiers on for more detail. Standby (no tier date) is off: it places a record that has no tier date, and it is not a sort year. Select an item to open it. Axis years are BC.</p>
  <div class="tl-split" id="timeline">
    <div class="tl-block">
      <h3 class="tl-pane-title" id="tl-events-h">Events</h3>
      <div id="timeline-events" class="timeline home-timeline" role="region" aria-labelledby="tl-events-h"></div>
    </div>
    <div class="tl-block">
      <h3 class="tl-pane-title" id="tl-people-h">People</h3>
      <div id="timeline-people" class="timeline home-timeline" role="region" aria-labelledby="tl-people-h"></div>
    </div>
  </div>
  ${tierFilter(Object.entries(TIERS).filter(([k]) => k !== 'none').map(([k, t]) => tierToggle(t.cls, t.label, k === 'cfah-anchor', `tier-${t.cls}`)).join('') + tierToggle('standby', 'Standby (no tier date)', false, 'standby'), 'tier-note', 'Standby (no tier date): dashed and grey, off until that control is on. Not a sort year.')}
  <noscript><p>The interactive timeline needs JavaScript. The chronological list below has the same records.</p></noscript>
  <dialog id="tl-range-dialog" class="tl-range-dialog" aria-labelledby="tl-range-title">
    <form id="tl-range-form" class="tl-range-form" method="dialog">
      <h3 id="tl-range-title" class="tl-range-title">Years shown</h3>
      <p class="small muted" id="tl-range-note">Sets the years visible on Events and People. A month only narrows the view. It does not change a record. There is no year 0.</p>
      <div class="segmented" role="group" aria-label="Precision">
        <button type="button" id="tl-range-mode-year" aria-pressed="true">Year</button>
        <button type="button" id="tl-range-mode-month" aria-pressed="false">Month and year</button>
      </div>
      <div class="tl-range-cols">
        <div class="tl-range-col">
          <p class="tl-range-kicker" id="tl-range-start-h">Start</p>
          <div class="tl-range-wheels">
            <div class="tl-wheel tl-wheel-month" id="tl-range-start-month" hidden></div>
            <div class="tl-wheel tl-wheel-year" id="tl-range-start-year"></div>
          </div>
        </div>
        <div class="tl-range-col">
          <p class="tl-range-kicker" id="tl-range-end-h">End</p>
          <div class="tl-range-wheels">
            <div class="tl-wheel tl-wheel-month" id="tl-range-end-month" hidden></div>
            <div class="tl-wheel tl-wheel-year" id="tl-range-end-year"></div>
          </div>
        </div>
      </div>
      <p class="tl-range-error" id="tl-range-error" role="alert" hidden>The start is after the end.</p>
      <div class="tl-range-actions">
        <button type="button" id="tl-range-cancel">Cancel</button>
        <button type="submit" id="tl-range-apply" class="tl-range-apply" value="apply" aria-errormessage="tl-range-error">Apply</button>
      </div>
    </form>
  </dialog>
</section>
<section class="card" aria-labelledby="map-h">
  <h2 id="map-h">Map</h2>
  <p class="small muted">Places with known coordinates from OpenBible.info. Marker colour shows identification certainty.</p>
  <div id="map" class="map" role="region" aria-label="Map of places"></div>
  <ul class="legend small" aria-label="Certainty legend"><li><span class="dot c-very-high" aria-hidden="true"></span>Very high</li><li><span class="dot c-high" aria-hidden="true"></span>High</li><li><span class="dot c-medium" aria-hidden="true"></span>Medium</li><li><span class="dot c-low" aria-hidden="true"></span>Low</li><li><span class="dot c-unknown" aria-hidden="true"></span>Unknown</li></ul>
  ${locations.some((l) => l.lat == null || l.lng == null) ? `<p class="small">Not mapped (location unknown): ${locations.filter((l) => l.lat == null || l.lng == null).map((l) => `${link(l.id)} <span class="muted">(${esc(l.certainty?.level || 'unknown')}${l.certainty?.percent != null ? `, ${l.certainty.percent}%` : ''})</span>`).join(', ')}</p>` : ''}
</section>
<section class="card" aria-labelledby="list-h" id="tl-alt">
  <h2 id="list-h">Records in order</h2>
  <p class="small muted">Tiered records are listed by their sort year. A standby placement is listed by its standby year and marked “standby”; a tiered record in the same year comes first. Standby is not a sort year.</p>
  <ol class="chrono-list">${chrono.map(chronoLi).join('')}</ol>
  ${undated.length ? `<p class="small muted undated-list">Undated (no tier gives a year): ${undated.map((r) => link(r.id)).join(', ')}</p>` : ''}
  ${chrono.some((r) => showsItalicDerived(dateEntries(r))) ? italicsNote() : ''}
</section>
${jsonScript('tl-data', items)}
${jsonScript('standby-summary', { ...standbySummary, line: standbySummaryLine(standbySummary) })}
${jsonScript('map-data', locations.filter((l) => l.lat != null && l.lng != null).map(locPayload))}`;
  out('index.html', page({ title: 'Timeline', desc: 'A Young-Earth Creation timeline of the mighty works of God among the nations, drawn from the earliest sources and sorted by CFAH.', body, path: '/', pagefind: false,
    extraHead: `<link rel="stylesheet" href="/assets/vendor/vis-timeline/vis-timeline-graph2d.min.css">${leafletHead}`,
    scripts: `<script src="/assets/vendor/vis-timeline/vis-timeline-graph2d.min.js" defer></script>${leafletScript}<script src="/assets/app.js" defer></script>` }));
}

const RALEIGH_INTRO = `Sir Walter Raleigh, <i>The History of the World</i> (1617). His words, in book order. <a href="https://texts.earlyprint.org/works/A10357.xml">EarlyPrint A10357</a>. The modern spelling is the stored modern edition: <a href="/raleigh-modern/">the whole work, by section, with downloads</a>. <a href="/library/raleigh-history-of-the-world/">Read online in the Library</a>.`;
const RALEIGH_POPOUT = `<svg class="raleigh-popout-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M6.5 2.5H3.2A1.2 1.2 0 0 0 2 3.7v9.1a1.2 1.2 0 0 0 1.2 1.2h9.1a1.2 1.2 0 0 0 1.2-1.2V9.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M8.5 2h5.5v5.5M14 2 7.5 8.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function raleighPassages(recordId) {
  const ids = raleighAccounts.accounts?.[recordId];
  if (!ids?.length) return [];
  const list = [];
  for (const id of ids) {
    const passage = raleighPassageById[id];
    if (passage) list.push(passage);
  }
  return list;
}

function spellingToolbar() {
  return `<div class="raleigh-toolbar"><div class="segmented" role="group" aria-label="Spelling"><button type="button" data-set-spelling="modern" aria-pressed="true">Modern spelling</button><button type="button" data-set-spelling="original" aria-pressed="false">Original spelling</button></div></div>`;
}

function spellingScript(rootId) {
  const id = JSON.stringify(rootId);
  return `<script>
document.getElementById(${id})?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-set-spelling]');
  if (!button) return;
  const root = document.getElementById(${id});
  const mode = button.getAttribute('data-set-spelling');
  if (mode !== 'modern' && mode !== 'original') return;
  root.dataset.spelling = mode;
  for (const el of root.querySelectorAll('[data-set-spelling]')) el.setAttribute('aria-pressed', el === button ? 'true' : 'false');
});
</script>`;
}

function passageSpans(p) {
  const spans = p.italics || [];
  const stored = raleighModernById[p.id];
  const modernHtml = stored && stored.modern ? stored.modern : renderProse(p.passage, spans, { modern: true });
  const notes = stored && stored.notes ? stored.notes.map((n) => `<li><em>${esc(n.word)}</em> — ${esc(n.text)}</li>`).join('') : '';
  return `<p class="raleigh-text"><span class="spell-modern">${modernHtml}</span><span class="spell-original" data-pagefind-ignore="all">${renderProse(p.passage, spans, { modern: false })}</span></p>${notes ? `<ol class="raleigh-notes">${notes}</ol>` : ''}`;
}

function raleighAccount(recordId) {
  const passages = raleighPassages(recordId);
  const rec = byId[recordId];
  if (!passages.length || !rec) return '';
  const href = `${urlOf(rec)}raleigh/`;
  const parts = passages.map((p) => `<details class="raleigh-passage"><summary>${esc(p.citation)}</summary>${passageSpans(p)}</details>`).join('\n');
  return `<section class="card raleigh-spell" id="raleigh-account" data-spelling="modern">
<a class="raleigh-popout" href="${esc(href)}" target="_blank" rel="noopener">${RALEIGH_POPOUT}<span>Open full text</span></a>
<details class="raleigh-account">
<summary>Raleigh's account</summary>
<p class="small muted">${RALEIGH_INTRO}</p>
${spellingToolbar()}
${parts}
</details>
${spellingScript('raleigh-account')}
</section>`;
}

function writeRaleighFullPages() {
  let n = 0;
  const missing = [];
  for (const recordId of Object.keys(raleighAccounts.accounts || {})) {
    const passages = raleighPassages(recordId);
    if (!passages.length) continue;
    const rec = byId[recordId];
    if (!rec || (rec.type !== 'person' && rec.type !== 'event')) {
      missing.push(recordId);
      continue;
    }
    const back = urlOf(rec);
    const blocks = passages.map((p) => `<h2>${esc(p.citation)}</h2>${passageSpans(p)}`).join('\n');
    const body = `<nav aria-label="Breadcrumb" class="crumbs"><ol><li><a href="/">Timeline</a></li><li><a href="/browse/#${DIRS[rec.type]}">${esc(TYPE_LABEL[rec.type])}s</a></li><li><a href="${esc(back)}">${shown(rec.title)}</a></li><li aria-current="page">Raleigh's account</li></ol></nav>
<article id="raleigh-full" class="raleigh-spell" data-spelling="modern">
<p class="small"><a href="${esc(back)}">Back to ${shown(rec.title)}</a></p>
<h1>Raleigh's account of ${shown(rec.title)}</h1>
<p class="small muted">${RALEIGH_INTRO}</p>
${spellingToolbar()}
${blocks}
</article>
${spellingScript('raleigh-full')}`;
    out(`${DIRS[rec.type]}/${rec.id}/raleigh/index.html`, page({
      title: `Raleigh's account of ${displaySpelling(rec.title)}`,
      desc: `Sir Walter Raleigh's 1617 account of ${displaySpelling(rec.title)}, in book order.`,
      body,
      path: `${back}raleigh/`,
      pagefind: false,
      pagefindIgnore: true,
    }));
    n += 1;
  }
  if (missing.length) console.warn(`Raleigh full view skipped ${missing.length} ids with no person or event record: ${missing.slice(0, 8).join(', ')}`);
  return n;
}

// Other people: people named by a history on this page, plus the links already stored.
// Whole tokens, longest name first, so Tubalcain does not match Tubal.
// Two records for one token stay unlinked unless the Tubal rule or an override selects one.
function seeMoreList(items) {
  if (items.length <= 5) return `<ul class="links">${items.join('')}</ul>`;
  const n = items.length - 5;
  return `<ul class="links">${items.slice(0, 5).join('')}</ul><details class="see-more"><summary>See more (${n})</summary><ul class="links">${items.slice(5).join('')}</ul></details>`;
}
function otherPeopleIds(rec) {
  const units = unitsForRecord(rec, {
    passages: raleighPassages(rec.id),
    passageHosts,
    nameForms: nameForms[rec.id] || [],
  });
  const counts = new Map();
  for (const unit of units) {
    const resolved = nameLinker.resolve(unit);
    for (const [id, n] of resolved.counts) counts.set(id, (counts.get(id) || 0) + n);
  }
  const linked = rec.type === 'event' ? (rec.people || []) : (rec.related || []);
  const ids = new Set(counts.keys());
  for (const id of linked) if (byId[id]?.type === 'person') ids.add(id);
  ids.delete(rec.id);
  const yearOf = (id) => {
    const y = byId[id]?.sorting_year;
    return y == null ? Infinity : y;
  };
  return [...ids].filter((id) => byId[id]?.type === 'person').sort((a, b) => {
    const ca = counts.get(a) || 0;
    const cb = counts.get(b) || 0;
    if (ca !== cb) return cb - ca;
    if (yearOf(a) !== yearOf(b)) return yearOf(a) - yearOf(b);
    return displaySpelling(byId[a].title).localeCompare(displaySpelling(byId[b].title), 'en');
  });
}
function otherPeopleSection(rec) {
  const ids = otherPeopleIds(rec);
  if (!ids.length) return '';
  return `<section class="card" id="other-people"><h2>Other people</h2>${seeMoreList(ids.map((id) => `<li>${link(id)}</li>`))}</section>`;
}

// Events
for (const e of events) {
  const body = `${crumbs(e)}${articleOpen(e.id)}${recordTop(e.id, `${head(e)}${sortBadge(e)}`)}
${e.description ? `<section class="card"><h2>Description</h2><p>${shown(e.description)}</p></section>` : ''}
${raleighAccount(e.id)}
${e.scripture_refs?.length ? `<section class="card"><h2>Scripture</h2>${scriptureList(e.scripture_refs)}</section>` : ''}
<section class="card"><h2>Chronologies</h2>${notConv(e.chronologies).length ? chronTable(notConv(e.chronologies), { sortYear: e.sorting_year, basis: e.sorting_basis, caption: `Dates for ${displaySpelling(e.title)}, CFAH first` }) : '<p class="muted">No date outside the Conventional dating group.</p>'}</section>
${flagsSection(e, notConv(e.chronologies))}
${conventionalBlock(e.title, [{ label: '', entries: e.chronologies.filter(isConv) }])}
${showsItalicDerived(e.chronologies) ? italicsNote() : ''}
<div class="grid2">${otherPeopleSection(e)}${linkList(e.locations, 'Places')}</div>
${mapThumbs(e.maps)}
${linkList(e.related, 'Related')}
${chartSection(e.id)}
${sourcesSection(e)}</article>`;
  out(`events/${e.id}/index.html`, page({ title: e.title, desc: e.summary, body, path: urlOf(e), type: 'Event', scripts: doreScript(e.id) }));
}

// Person timeline: window = lifespan (four-tier birth/death), own-life events solid, other events in the window as context.
function personTimeline(p) {
  const d = p.dates || {};
  const birth = tierYear(d.birth);
  const end = tierYear(d.death) || tierYear(d.translated);
  const endKind = tierYear(d.death) ? 'death' : (end ? 'translated' : null);
  const ownIds = new Set([...(p.events || []), ...eventsWith(p.id)]);
  const own = events.filter((e) => ownIds.has(e.id) && e.sorting_year != null);
  const ownUndated = events.filter((e) => ownIds.has(e.id) && e.sorting_year == null);
  const ys = own.map((e) => e.sorting_year);
  const notes = [];
  let start = birth?.y ?? null, stop = end?.y ?? null;
  // Rulers dated only by CFAH reign (or a CFAH death year): use those before falling back to linked events.
  const cfahDated = (list) => (list || []).find((e) => e.source === 'cfah' && e.year_bc_ad != null);
  const cfahReign = cfahDated(d.reign);
  const textDeath = end ? null : cfahDated(d.death);
  if (start == null && cfahReign) { start = cfahReign.year_bc_ad; notes.push(`Birth year unknown: the window starts at the CFAH reign date (${cfahReign.date}).`); }
  if (stop == null && textDeath) { stop = textDeath.year_bc_ad; notes.push(`Death year from CFAH (${textDeath.date}).`); }
  else if (stop == null && cfahReign?.year_bc_ad_end != null) { stop = cfahReign.year_bc_ad_end; notes.push(`Death year unknown: the window ends at the end of the CFAH reign (${cfahReign.date}).`); }
  if (start == null && ys.length) { start = Math.min(...ys); notes.push('Birth year unknown in tiers 1–4 or Generations (provisional): the window starts at the first linked event.'); }
  if (stop == null && ys.length) { stop = Math.max(...ys); notes.push(`Death year unknown in tiers 1–4 or Generations (provisional): the window ends at the last linked event (${displaySpelling(own.find((e) => e.sorting_year === stop).title)}, ${yearLabel(stop)}).`); }
  // no birth or death year: a reign gives the window
  const reign = start == null && stop == null ? tierYear(d.reign) : null;
  if (reign) { start = reign.y; stop = reign.yEnd ?? reign.y; notes.push(`No birth or death year in tiers 1–4 or the provisional sources: the window shows the reign (${yearLabel(start)}${stop !== start ? `–${yearLabel(stop)}` : ''}${reign.tier === 'provisional' ? ', provisional' : ''}).`); }
  let fromStandby = false;
  if (start == null && stop == null && p.standby?.year_bc_ad != null) {
    start = stop = p.standby.year_bc_ad;
    fromStandby = true;
  }
  const calcFill = (slot) => {
    const item = (p.calculated || []).find((c) => c.slot === slot);
    if (!item) return null;
    const key = slot === 'reign_start' ? 'reign' : slot;
    if ((p.dates?.[key] || []).some((e) => e.year_bc_ad != null)) return null;
    return item;
  };
  const calcBirth = calcFill('birth');
  const calcDeath = calcFill('death');
  const calcTrans = calcFill('translated');
  const calcReign = calcFill('reign_start');
  if (start == null && calcBirth) { start = calcBirth.year_bc_ad; notes.push(`Birth year calculated: ${calcBirth.arithmetic}`); }
  if (stop == null && calcDeath) { stop = calcDeath.year_bc_ad; notes.push(`Death year calculated: ${calcDeath.arithmetic}`); }
  else if (stop == null && calcTrans) { stop = calcTrans.year_bc_ad; notes.push(`Translation year calculated: ${calcTrans.arithmetic}`); }
  if (start == null && stop == null && calcReign) { start = stop = calcReign.year_bc_ad; notes.push(`Reign start calculated: ${calcReign.arithmetic}`); }
  const fromCalc = !fromStandby && !birth && !end && !reign && !!(calcBirth || calcDeath || calcTrans || calcReign);
  if (start == null && stop == null) return { none: true, notes: ['No birth or death year in tiers 1–4 and no dated linked events, so there is no timeline yet.'], ownUndated };
  if (start == null) { start = stop; notes.push('Birth year unknown and no earlier linked event.'); }
  if (stop == null) { stop = start; notes.push(cfahReign && birth == null ? 'Death year and reign end unknown, and no later linked event: the window shows the reign date only.' : 'Death year unknown and no linked events after birth: the window shows the birth year only.'); }
  if (stop < start) [start, stop] = [stop, start];
  // own-life events dated outside the lifespan (e.g. a provisional Generations date on a different chronology) widen the window so they stay visible
  const outside = own.filter((e) => e.sorting_year < start || e.sorting_year > stop);
  if (outside.length) {
    notes.push(`The window is widened to show ${outside.length === 1 ? 'a linked event' : `${outside.length} linked events`} dated outside the lifespan: ${outside.map((e) => `${displaySpelling(e.title)} (${yearLabel(e.sorting_year)}, ${e.sorting_basis?.tier === 'provisional' ? `provisional ${e.sorting_basis.chronology === 'morecraft' ? 'Morecraft' : 'Generations'} date` : e.sorting_basis?.tier || 'unsorted'})`).join('; ')}. See the event page for the conflicting dates.`);
    start = Math.min(start, ...outside.map((e) => e.sorting_year)); stop = Math.max(stop, ...outside.map((e) => e.sorting_year));
  }
  if (p.standby && !fromStandby && (p.standby.year_bc_ad < start || p.standby.year_bc_ad > stop)) {
    start = Math.min(start, p.standby.year_bc_ad);
    stop = Math.max(stop, p.standby.year_bc_ad);
  }
  const items = [];
  const isBirthEvt = (e) => birth && e.sorting_year === birth.y && /birth/.test(e.id);
  const isEndEvt = (e) => end && e.sorting_year === end.y && (/death|translated/.test(e.id));
  // Same end rule as the home chart: tier death, or translation when death has no year, and only when it is after the tier birth. Not the widened window, a reign, or lifespan_years.
  const life = birth && end && end.y > birth.y ? { y: birth.y, yEnd: end.y, label: `${yearLabel(birth.y)} – ${yearLabel(end.y)}` } : null;
  if (life) items.push({ id: 'lifespan', group: 'own', own: true, span: true, raleighOn: 'person', title: displaySpelling(p.title), y: life.y, yEnd: life.yEnd, label: life.label, tier: tierCls(p), url: '#birth', order: -2 });
  if (birth && !life && !own.some(isBirthEvt)) items.push({ id: 'birth', group: 'own', own: true, raleighOn: 'person', title: displaySpelling(`Birth of ${p.title}`), y: birth.y, label: yearLabel(birth.y, birth.yEnd), tier: (TIERS[birth.tier] || TIERS.none).cls, url: '#birth', order: -1 });
  else if (calcBirth && !life) items.push({ id: 'calc-birth', group: 'own', own: true, raleighOn: 'person', title: displaySpelling(`Birth of ${p.title}`), y: calcBirth.year_bc_ad, label: `calc. ${yearLabel(calcBirth.year_bc_ad)}`, tier: 'tc', url: '#birth', order: -1 });
  if (end && !life && !own.some(isEndEvt)) items.push({ id: endKind, group: 'own', own: true, raleighOn: 'person', title: displaySpelling(`${endKind === 'death' ? 'Death' : 'Translation'} of ${p.title}`), y: end.y, label: yearLabel(end.y, end.yEnd), tier: (TIERS[end.tier] || TIERS.none).cls, url: `#${endKind}`, order: 9 });
  else if (calcDeath && !end) items.push({ id: 'calc-death', group: 'own', own: true, raleighOn: 'person', title: displaySpelling(`Death of ${p.title}`), y: calcDeath.year_bc_ad, label: `calc. ${yearLabel(calcDeath.year_bc_ad)}`, tier: 'tc', url: '#death', order: 9 });
  else if (calcTrans && !end) items.push({ id: 'calc-translated', group: 'own', own: true, raleighOn: 'person', title: displaySpelling(`Translation of ${p.title}`), y: calcTrans.year_bc_ad, label: `calc. ${yearLabel(calcTrans.year_bc_ad)}`, tier: 'tc', url: '#translated', order: 9 });
  if (calcReign && !cfahReign && !reign) items.push({ id: 'calc-reign', group: 'own', own: true, raleighOn: 'person', title: displaySpelling(`Reign of ${p.title}`), y: calcReign.year_bc_ad, label: `calc. ${yearLabel(calcReign.year_bc_ad)}`, tier: 'tc', url: '#reign', order: 0 });
  if (cfahReign) items.push({ id: 'cfah-reign', group: 'own', own: true, raleighOn: 'person', title: displaySpelling(`Reign of ${p.title} (CFAH: ${cfahReign.date})`), y: cfahReign.year_bc_ad, label: yearLabel(cfahReign.year_bc_ad, cfahReign.year_bc_ad_end ?? null), tier: TIERS.none.cls, url: '#reign', order: 0 });
  if (textDeath) items.push({ id: 'cfah-death', group: 'own', own: true, raleighOn: 'person', title: displaySpelling(`Death of ${p.title} (CFAH: ${textDeath.date})`), y: textDeath.year_bc_ad, label: yearLabel(textDeath.year_bc_ad), tier: TIERS.none.cls, url: '#death', order: 9 });
  for (const e of own) items.push({ id: e.id, group: 'own', own: true, title: displaySpelling(e.title), y: e.sorting_year, label: yearLabel(e.sorting_year), tier: tierCls(e), url: urlOf(e), order: e.sort_order_within_year ?? 0 });
  const ctx = events.filter((e) => !ownIds.has(e.id) && e.sorting_year != null && e.sorting_year >= start && e.sorting_year <= stop);
  for (const e of ctx) items.push({ id: e.id, group: 'context', own: false, title: displaySpelling(e.title), y: e.sorting_year, label: yearLabel(e.sorting_year), tier: tierCls(e), url: urlOf(e), order: e.sort_order_within_year ?? 0 });
  if (p.standby) items.push({ id: 'standby', group: 'own', own: true, standby: true, raleighOn: 'person', title: displaySpelling(p.title), y: p.standby.year_bc_ad, label: standbyItemLabel(p), tier: 'standby', url: '#standby', order: -1 });
  for (const other of [...events, ...people]) {
    if (other.id === p.id || other.sorting_year != null || !other.standby) continue;
    const y = other.standby.year_bc_ad;
    if (y < start || y > stop) continue;
    items.push({ id: other.id, group: 'context', own: false, standby: true, title: displaySpelling(other.title), y, label: standbyItemLabel(other), tier: 'standby', url: urlOf(other), order: 80 });
  }
  items.sort((a, b) => a.y - b.y || (a.standby ? 1 : 0) - (b.standby ? 1 : 0) || a.order - b.order || a.title.localeCompare(b.title));
  for (const it of items) {
    const rec = it.raleighOn === 'person' ? p : byId[it.id];
    const short = raleighRecordShort(dateEntries(rec));
    const html = raleighRecordHtml(dateEntries(rec));
    if (short) it.raleigh = short;
    if (html) it.raleighHtml = html;
    delete it.raleighOn;
  }
  const standbyNote = p.standby
    ? (fromStandby
      ? `No tier date gives a lifespan. The window is a standby placement at ${yearLabel(p.standby.year_bc_ad)} (${standbyPhrase(p)}). It is not a sort year. No reign length or age was added or subtracted.`
      : `Standby placement at ${yearLabel(p.standby.year_bc_ad)} (${standbyPhrase(p)}). It is not a sort year, and it does not change the tier dates. Turn on Standby (no tier date) to show standby records.`)
    : null;
  return {
    start, stop, birth, end: end || (textDeath ? { y: textDeath.year_bc_ad, yEnd: null, tier: 'none' } : null), endKind: endKind || (textDeath ? 'death' : null), life, items, notes, ownUndated, fromStandby, standbyNote, standbyOwn: !!p.standby,
    fromCalc,
    ownCount: items.filter((i) => i.own && !i.standby).length,
    ctxCount: items.filter((i) => !i.own && !i.standby).length,
    standbyCount: items.filter((i) => i.standby).length,
  };
}
const personTimelines = {};

function personTimelineSection(p) {
  const t = personTimelines[p.id] = personTimeline(p);
  const notes = t.notes.map((n) => `<p class="small muted">${shown(n)}</p>`).join('');
  const undated = t.ownUndated.length ? `<p class="small muted">Linked events with no sort year (not shown): ${t.ownUndated.map((e) => link(e.id)).join(', ')}</p>` : '';
  if (t.none) return `<section class="card" aria-labelledby="ptl-h"><h2 id="ptl-h">Timeline</h2>${notes}${undated}</section>`;
  const win = `${yearLabel(t.start)} – ${yearLabel(t.stop)}`;
  const winLead = t.fromStandby
    ? `Window: <strong>${esc(win)}</strong> (standby placement, not a sort year).`
    : t.fromCalc
      ? `Window: <strong>${esc(win)}</strong> (calculated from printed figures; a higher tier would replace it).`
      : `Window: <strong>${esc(win)}</strong> (birth to ${t.endKind || 'last linked event'}, using the four-tier sort rule).${t.life ? ` The lifespan is one bar, ${esc(t.life.label)}.` : ''}`;
  const li = (i) => {
    const tag = i.standby
      ? '<span class="tag tag-standby">standby</span>'
      : (i.own ? `<span class="tag tag-own">${shown(p.title)}’s life</span>` : '<span class="tag tag-ctx">context</span>');
    const aside = i.raleighHtml ? ` <span class="muted small raleigh-derived" title="${esc(RALEIGH_DERIVED_NOTE)}">${i.raleighHtml}</span>` : '';
    return `<li class="${i.own ? 'own' : 'ctx'}${i.standby ? ' standby' : ''}" data-placement="${i.standby ? 'standby' : 'tier'}" data-year="${i.y}"><span class="yr">${esc(i.label)}</span><a href="${esc(i.url)}">${shown(i.title)}</a> ${tag}${aside}</li>`;
  };
  return `<section class="card" aria-labelledby="ptl-h">
  <div class="section-head"><h2 id="ptl-h">Timeline of ${shown(p.title)}’s lifetime</h2>
    <div class="toolbar" role="group" aria-label="Timeline controls">
      <button type="button" data-tl="in" aria-label="Zoom in">+</button>
      <button type="button" data-tl="out" aria-label="Zoom out">−</button>
      <button type="button" data-tl="fit">Show lifetime</button>
    </div></div>
  <p class="small muted">${winLead} Select or Tab to an item and press Enter to open it.</p>
  ${notes}
  ${t.standbyNote ? `<p class="small muted" id="standby">${esc(t.standbyNote)}</p>` : ''}
  <div id="timeline" class="timeline person-timeline" aria-describedby="ptl-list-h"></div>
  ${t.standbyCount ? tierFilter(tierToggle('standby', 'Standby (no tier date)', false, 'standby'), 'tier-note', `Standby placement (${t.standbyCount}): dashed and grey, off until Standby (no tier date) is on. Not a sort year.`) : ''}
  <ul class="legend small" aria-label="Timeline legend"><li><span class="lg-own" aria-hidden="true"></span>${shown(p.title)}’s life (${t.ownCount}): solid</li><li><span class="lg-ctx" aria-hidden="true"></span>Other events in their lifetime (${t.ctxCount}): faded, dashed, marked “context”</li></ul>
  <h3 id="ptl-list-h">Records in order</h3>
  <ol class="chrono-list person-list">${t.items.map(li).join('')}</ol>
  ${undated}
  ${jsonScript('tl-data', { mode: 'person', person: displaySpelling(p.title), start: t.start, stop: t.stop, items: t.items })}
</section>`;
}

const SCRIPT_LABEL = { hebrew: 'Hebrew', aramaic: 'Aramaic', greek: 'Greek', latin: 'Latin letters' };
const ROLE_LABEL = { original: 'Original language', rendering: 'Later rendering', alternate: 'Alternate spelling' };
const WITNESS_LABEL = { bible: 'Bible', history: 'History', inscription: 'Inscription' };
const SCRIPT_LANG = { hebrew: 'he', aramaic: 'arc', greek: 'grc', latin: 'en' };
const foldName = (s) => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '');

function nameSection(p) {
  const forms = nameForms[p.id] || [];
  const covered = new Set(forms.map((f) => foldName(f.form)));
  const loose = (p.alt_names || []).filter((a) => a && !covered.has(foldName(a)));
  const notes = [];
  const noteKey = new Map();
  const noteFor = (f) => {
    const key = `${f.citation}\n${f.link}\n${f.source_text_id}\n${f.note || ''}`;
    if (!noteKey.has(key)) {
      noteKey.set(key, notes.length + 1);
      notes.push(f);
    }
    return noteKey.get(key);
  };
  const fn = (n) => `<a class="fn" href="#${p.id}-fn-${n}" id="${p.id}-fnref-${n}"><sup>${n}</sup><span class="visually-hidden"> Footnote</span></a>`;
  const formText = (f) => (f.script === 'latin' ? displayNameForm(f.form) : f.form);
  const formCell = (f) => `<bdi class="name-form" lang="${SCRIPT_LANG[f.script] || 'en'}" dir="${f.script === 'hebrew' || f.script === 'aramaic' ? 'rtl' : 'ltr'}">${esc(formText(f))}</bdi>`;
  // One row per spelling. Form + writing + kind. Pointing stays distinct. Witnesses share the row. Render only; source rows stay.
  const spellingKey = (form, writing, kind) => `${String(form).normalize('NFC')}\u001f${writing}\u001f${kind}`;
  const witnessCell = (items) => {
    const witnesses = [];
    const seen = new Map();
    for (const item of items) {
      const w = item.f.witness;
      if (!seen.has(w)) {
        seen.set(w, witnesses.length);
        witnesses.push({ w, ns: [] });
      }
      const group = witnesses[seen.get(w)];
      if (!group.ns.includes(item.n)) group.ns.push(item.n);
    }
    return witnesses.map((g) => `<span class="name-witness">${esc(WITNESS_LABEL[g.w] || g.w)} ${g.ns.map(fn).join(' ')}</span>`).join('<span class="name-witness-sep" aria-hidden="true"> · </span>');
  };
  const grouped = [];
  const groupAt = new Map();
  for (const f of forms) {
    const key = spellingKey(f.form, f.script, f.role);
    if (!groupAt.has(key)) {
      groupAt.set(key, grouped.length);
      grouped.push({ key, f, items: [] });
    }
    grouped[groupAt.get(key)].items.push({ f, n: noteFor(f) });
  }
  const looseGroups = [];
  const looseAt = new Map();
  for (const a of loose) {
    const key = spellingKey(a, 'latin', 'alternate');
    if (!looseAt.has(key)) {
      looseAt.set(key, looseGroups.length);
      looseGroups.push(a);
    }
  }
  // Top five: the page title first, then the forms with the most witnesses, then original before rendering before alternate, then the order in name-forms.json.
  const nameRows = [
    ...grouped.map((g, index) => {
      const writing = SCRIPT_LABEL[g.f.script] || g.f.script;
      const kind = ROLE_LABEL[g.f.role] || g.f.role;
      return { index, form: g.f.form, role: g.f.role, witnesses: g.items.length, html: `<tr data-spelling="${esc(spellingKey(g.f.form, writing, kind))}"><th scope="row">${formCell(g.f)}</th><td>${esc(writing)}</td><td>${esc(kind)}</td><td>${witnessCell(g.items)}</td></tr>` };
    }),
    ...looseGroups.map((a, index) => ({ index: grouped.length + index, form: a, role: 'alternate', witnesses: 0, html: `<tr data-spelling="${esc(spellingKey(a, 'Latin letters', 'Alternate spelling'))}"><th scope="row">${esc(displayNameForm(a))}</th><td>Latin letters</td><td>Alternate spelling</td><td><span class="muted">Written source not yet attached</span></td></tr>` })),
  ];
  const titleFolds = new Set([foldName(p.title), foldName(displaySpelling(p.title))]);
  const roleRank = { original: 0, rendering: 1, alternate: 2 };
  nameRows.sort((a, b) => {
    const pa = titleFolds.has(foldName(a.form)) ? 0 : 1;
    const pb = titleFolds.has(foldName(b.form)) ? 0 : 1;
    if (pa !== pb) return pa - pb;
    if (a.witnesses !== b.witnesses) return b.witnesses - a.witnesses;
    const ra = roleRank[a.role] ?? 9;
    const rb = roleRank[b.role] ?? 9;
    if (ra !== rb) return ra - rb;
    return a.index - b.index;
  });
  const nameTable = (list, caption) => `<div class="table-wrap"><table class="chron names"><caption>${esc(caption)}</caption><thead><tr><th scope="col">Form</th><th scope="col">Writing</th><th scope="col">Kind</th><th scope="col">Witness</th></tr></thead><tbody>${list.map((r) => r.html).join('')}</tbody></table></div>`;
  const nameCaption = 'Spellings and original-language writings. A number leads to the footnote that names the text.';
  const nameTables = !nameRows.length ? '' : nameRows.length <= 5
    ? nameTable(nameRows, nameCaption)
    : `${nameTable(nameRows.slice(0, 5), nameCaption)}<details class="see-more"><summary>See more (${nameRows.length - 5})</summary>${nameTable(nameRows.slice(5), 'Further spellings of this name.')}</details>`;
  const hasOriginal = forms.some((f) => f.role === 'original');
  const hasInscription = forms.some((f) => f.witness === 'inscription');
  const tipnr = forms.some((f) => f.source_text_id === 'stepbible-tipnr');
  const tipnrSrc = sourceById['stepbible-tipnr'];
  const footnotes = notes.map((f, i) => {
    const n = i + 1;
    const src = sourceById[f.source_text_id];
    const open = f.witness === 'bible' ? 'Berean Literal Bible' : 'Open the passage';
    const index = src && src.url !== f.link ? ` ${ext(src.url, esc(src.title))}.` : '';
    return `<li id="${p.id}-fn-${n}" role="listitem"><a class="fn" href="#${p.id}-fnref-${n}"><span class="visually-hidden">Back to footnote </span>${n}</a> <span data-pagefind-ignore="all">${esc(f.citation)}${f.note ? ` ${esc(f.note)}` : ''}</span> ${ext(f.link, open)}.${index}</li>`;
  }).join('');
  return `<section class="card" id="name" aria-labelledby="name-h">
  <h2 id="name-h">Name</h2>
  <p>The name on this page is <strong>${shown(p.title)}</strong>.</p>
  ${nameTables}
  ${hasOriginal ? '' : '<p class="small muted">No original-language writing of this name has been entered. A form is added only after it has been read in Scripture, a history, or an inscription.</p>'}
  ${hasInscription ? '' : '<p class="small muted">No inscription that writes this name has been entered.</p>'}
  ${notes.length ? `<details class="name-notes-twirl" id="${p.id}-name-notes"><summary>Footnotes</summary><ol class="name-notes" role="list">${footnotes}</ol></details>` : ''}
  ${tipnr && tipnrSrc ? `<p class="small muted">Hebrew, Aramaic and Greek letters are the forms printed in ${ext(tipnrSrc.url, 'STEPBible TIPNR')}, ${ext('https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0')}. The data file is not copied here.</p>` : ''}
</section>`;
}

// Family chart: recorded fathers, mothers, and named children. A spouse is named in the list, not drawn as a parent.
// A child's father field wins over a parent's children array. A mother is kept even when the father is someone else.
const fatherOf = {};
const motherOf = {};
const childSet = Object.fromEntries(people.map((p) => [p.id, new Set()]));
const motherIdOf = (p) => {
  const m = p?.mother;
  if (!m) return null;
  const id = typeof m === 'string' ? m : m.id;
  return byId[id]?.type === 'person' ? id : null;
};
for (const p of people) {
  if (p.father && byId[p.father]?.type === 'person') fatherOf[p.id] = p.father;
  const mid = motherIdOf(p);
  if (mid) motherOf[p.id] = mid;
  for (const c of p.children || []) if (byId[c]?.type === 'person') childSet[p.id].add(c);
}
for (const [child, father] of Object.entries(fatherOf)) childSet[father].add(child);
for (const p of people) for (const c of childSet[p.id]) if (!fatherOf[c]) fatherOf[c] = p.id;
for (const p of people) for (const c of [...childSet[p.id]]) if (fatherOf[c] !== p.id) childSet[p.id].delete(c);
for (const [child, mother] of Object.entries(motherOf)) childSet[mother].add(child);
const byBirth = (a, b) => (byId[a].sorting_year ?? Infinity) - (byId[b].sorting_year ?? Infinity) || displaySpelling(byId[a].title).localeCompare(displaySpelling(byId[b].title), 'en');
const ancestorIds = (id, depth) => {
  const out = [];
  let cur = id;
  for (let gen = 1; gen <= depth; gen++) {
    const f = fatherOf[cur];
    if (!f) break;
    out.push({ gen, id: f });
    cur = f;
  }
  return out;
};
const descendantLevels = (id, depth) => {
  const levels = [];
  let frontier = [id];
  const seen = new Set([id]);
  for (let gen = 1; gen <= depth; gen++) {
    const next = [];
    for (const pid of frontier) for (const c of [...childSet[pid]].sort(byBirth)) if (!seen.has(c)) { seen.add(c); next.push(c); }
    levels.push(next);
    frontier = next;
  }
  return levels;
};
const cardYears = (p) => {
  const birth = tierYear(p.dates?.birth);
  const end = tierYear(p.dates?.death) || tierYear(p.dates?.translated);
  if (birth && end) return yearLabel(birth.y, end.y);
  if (birth) return yearLabel(birth.y);
  if (end) return yearLabel(end.y);
  if (p.sorting_basis?.tier === 'calculated' && p.sorting_year != null) return `calc. ${yearLabel(p.sorting_year)}`;
  return null;
};
function familyData(id, depth) {
  const ids = new Set([id]);
  for (const a of ancestorIds(id, depth)) ids.add(a.id);
  for (const level of descendantLevels(id, depth)) for (const c of level) ids.add(c);
  // A named mother is drawn beside the father even when she is not in the father-line.
  for (const pid of [...ids]) if (motherOf[pid]) ids.add(motherOf[pid]);
  const rows = [];
  for (const pid of ids) {
    const p = byId[pid];
    const parents = [];
    if (fatherOf[pid] && ids.has(fatherOf[pid])) parents.push(fatherOf[pid]);
    if (motherOf[pid] && ids.has(motherOf[pid]) && !parents.includes(motherOf[pid])) parents.push(motherOf[pid]);
    const children = [...childSet[pid]].filter((c) => ids.has(c)).sort(byBirth);
    const years = cardYears(p);
    const row = { id: pid, data: { label: displaySpelling(p.title), url: urlOf(p), y: p.sorting_year }, rels: { parents, children, spouses: [] } };
    if ([...childSet[pid]].some((c) => fatherOf[c] === pid)) row.data.gender = 'M';
    else if ([...childSet[pid]].some((c) => motherOf[c] === pid)) row.data.gender = 'F';
    if (years) row.data.years = years;
    rows.push(row);
  }
  for (const row of rows) for (const c of row.rels.children) {
    const child = rows.find((r) => r.id === c);
    if (!child?.rels.parents.includes(row.id)) throw new Error(`Family chart: ${c} is a child of ${row.id} but does not list that parent`);
  }
  rows.sort((a, b) => (a.id === id ? -1 : b.id === id ? 1 : a.data.label.localeCompare(b.data.label, 'en')));
  return rows;
}
const relNames = (ids) => ids.length ? ids.map(link).join(', ') : '<span class="muted">None recorded</span>';
const ANC_LABELS = ['Father', "Father's father", "Father's father's father"];
const DESC_LABELS = ['Children', 'Grandchildren', 'Great-grandchildren'];
const familyHead = '<link rel="stylesheet" href="/assets/vendor/family-chart/family-chart.css">';
const familyScripts = '<script src="/assets/vendor/d3/d3.min.js" defer></script><script src="/assets/vendor/family-chart/family-chart.min.js" defer></script>';

function kinHtml(item) {
  if (!item) return '<span class="muted">Not recorded</span>';
  const id = typeof item === 'string' ? item : item.id;
  if (byId[id]?.type !== 'person') return '<span class="muted">Not recorded</span>';
  const uncertain = typeof item === 'object' && item.uncertain;
  const mark = uncertain ? `<abbr title="${esc(item.note || 'Uncertain in the cited source.')}">?</abbr>` : '';
  return `${link(id)}${mark}`;
}
const kinList = (list) => (list?.length ? list.map(kinHtml).join(', ') : '<span class="muted">Not recorded</span>');
function familySection(p) {
  const anc = ancestorIds(p.id, 3);
  const desc = descendantLevels(p.id, 3);
  const ancItems = ANC_LABELS.map((label, i) => `<li><span class="rel">${label}</span> ${anc.find((a) => a.gen === i + 1) ? link(anc.find((a) => a.gen === i + 1).id) : '<span class="muted">Not recorded</span>'}</li>`).join('');
  const descBlocks = DESC_LABELS.map((label, i) => `<h3>${label}</h3><p>${relNames(desc[i] || [])}</p>`).join('');
  return `<section class="card" id="family" aria-labelledby="family-h">
  <h2 id="family-h">Family</h2>
  <ul class="family-list" id="family-brief">
    <li><span class="rel">Father</span> ${anc[0] ? link(anc[0].id) : '<span class="muted">Not recorded</span>'}</li>
    <li><span class="rel">Mother</span> ${kinHtml(p.mother)}</li>
    <li><span class="rel">Spouse</span> ${kinList(p.spouse)}</li>
    <li><span class="rel">Children</span> ${relNames(desc[0] || [])}</li>
  </ul>
  <details class="family-twirl" id="family-chart-details">
    <summary>Family chart</summary>
    <div class="toolbar" role="group" aria-label="Family chart controls">
      <button type="button" data-family="in" aria-label="Zoom in">+</button>
      <button type="button" data-family="out" aria-label="Zoom out">−</button>
      <button type="button" data-family="fit">Fit</button>
      <label class="family-switch"><input type="checkbox" role="switch" id="family-wide" aria-controls="family-dialog"><span>Expand Family Chart</span></label>
    </div>
  <p id="family-note" class="small muted">The chart shows the parents and children recorded for ${shown(p.title)}. A father is drawn when the data names him. A mother is drawn when the data names her. If the mother is not stored, a dashed card says the other parent is not recorded. Named children are not marked as son, daughter or adopted. A name with a page is a link.</p>
  <div class="family-chart-slot" id="family-chart-slot"><div id="family-chart" class="f3 family-chart" role="group" aria-label="Family chart of ${shown(p.title)}"></div></div>
  <ul class="legend small" aria-label="Family chart legend"><li><span class="lg-father" aria-hidden="true"></span>Recorded as a father, solid bar</li><li><span class="lg-missing" aria-hidden="true"></span>Other parent, not recorded, dashed</li><li><span class="lg-person" aria-hidden="true"></span>Named person, role not recorded</li></ul>
  <noscript><p>The chart needs JavaScript. The names above list the same parents and children.</p></noscript>
  <dialog id="family-dialog" class="family-dialog" aria-labelledby="family-dialog-h">
    <div class="family-dialog-bar"><h2 id="family-dialog-h">Family of ${shown(p.title)}</h2>
      <div class="toolbar" role="group" aria-label="Wider family chart controls">
        <button type="button" data-family="in" aria-label="Zoom in">+</button>
        <button type="button" data-family="out" aria-label="Zoom out">−</button>
        <button type="button" data-family="fit">Fit</button>
        <button type="button" data-family-close>Close</button>
      </div></div>
    <p class="small muted">Three generations of recorded fathers, and three generations of recorded descendants.</p>
    <div class="family-dialog-chart"></div>
    <h3>Recorded ancestors</h3>
    <ul class="family-list">${ancItems}</ul>
    ${descBlocks}
  </dialog>
  </details>
  ${jsonScript('family-data', { id: p.id, near: familyData(p.id, 1), wide: familyData(p.id, 3) })}
</section>`;
}

// People
for (const p of people) {
  const d = p.dates || {};
  // Main date tables leave out the Conventional dating group; it is shown last, in its own block.
  const dm = Object.fromEntries(Object.entries(d).map(([k, v]) => [k, Array.isArray(v) ? notConv(v) : v]));
  const sf = p.scripture_facts;
  const facts = sf ? `<section class="card"><h2>Scripture facts</h2><dl class="facts">
${sf.age_at_named_son != null ? `<div><dt>Age at son's birth</dt><dd>${esc(sf.age_at_named_son)}${sf.named_son ? ` (${link(sf.named_son)})` : ''}</dd></div>` : ''}
${sf.lifespan_years != null ? `<div><dt>Lifespan</dt><dd>${esc(sf.lifespan_years)} years</dd></div>` : ''}
</dl>${scriptureList(sf.refs)}</section>` : '';
  const basisSlot = p.sorting_basis?.slot === 'reign_start' ? 'reign' : (p.sorting_basis?.slot || 'birth');
  const calcSlotKey = (slot) => (slot === 'reign_start' ? 'reign' : slot);
  const printedSlot = (k) => (dm[k] || []).some((e) => e.year_bc_ad != null);
  const calcLines = (k) => (p.calculated || []).filter((c) => calcSlotKey(c.slot) === k && !printedSlot(k)).map((c) => {
    const verb = c.slot === 'death' ? 'died' : c.slot === 'translated' ? 'translated' : c.slot === 'reign_start' ? 'reign start' : 'born';
    return `<p class="calc-line"><abbr title="${esc(c.arithmetic)}">calc.</abbr> ${esc(verb)} ${esc(yearLabel(c.year_bc_ad))}. <span class="small muted">${esc(c.arithmetic)}</span></p>`;
  }).join('');
  const tables = ['birth', 'death', 'translated', 'reign'].filter((k) => dm[k]?.length || calcLines(k)).map((k) => {
    const sortsHere = p.sorting_basis?.tier !== 'calculated' && k === basisSlot;
    const table = dm[k]?.length ? chronTable(dm[k], { sortYear: sortsHere ? p.sorting_year : null, basis: sortsHere ? p.sorting_basis : null, caption: `${k} of ${displaySpelling(p.title)}, CFAH first` }) : '';
    const flags = dm[k]?.length ? flagsSection({ sorting_year: null }, dm[k]).replace('id="flags-h"', `id="flags-${k}"`).replace('aria-labelledby="flags-h"', `aria-labelledby="flags-${k}"`).replace('<h2', '<h3').replace('</h2>', '</h3>').replace('class="card flags-card"', 'class="flags-inline"') : '';
    return `<section class="card" id="${k}"><h2>${k[0].toUpperCase() + k.slice(1)}</h2>${table}${calcLines(k)}${flags}</section>`;
  }).join('\n');
  const convDates = conventionalBlock(p.title, ['birth', 'death', 'translated', 'reign'].map((k) => ({ label: k[0].toUpperCase() + k.slice(1), entries: (d[k] || []).filter(isConv) })));
  const evs = [...new Set([...(p.events || []), ...eventsWith(p.id)])];
  const kls = kingListsOf(p.id);
  const kingCard = p.dynasty || kls.length ? `<section class="card" id="king-lists"><h2>Dynasty and king lists</h2>${p.dynasty ? `<p>Dynasty: ${esc(p.dynasty)}</p>` : ''}${kls.length ? `<p>Listed in: ${kls.map((l) => `<a href="/king-lists/#${esc(l.id)}">${esc(l.title)}</a>`).join('; ')}</p>` : ''}</section>` : '';
  const standbyLine = p.standby && p.sorting_year == null ? `<p class="small muted">Standby placement: <strong>${esc(yearLabel(p.standby.year_bc_ad))}</strong> (${shown(standbyPhrase(p))}). This is not a sort year.</p>` : '';
  const body = `${crumbs(p)}${articleOpen(p.id)}${recordTop(p.id, `${head(p, { hideAlt: true })}${sortBadge(p)}${standbyLine}`)}
${nameSection(p)}
${p.description ? `<section class="card"><h2>Description</h2><p>${shown(p.description)}</p></section>` : ''}${raleighAccount(p.id)}${kingCard}
${p.scripture_refs?.length ? `<section class="card"><h2>Scripture</h2>${scriptureList(p.scripture_refs)}</section>` : ''}
${familySection(p)}
${facts}
${personTimelineSection(p)}
${tables}
${convDates}
${(p.open_questions || []).length ? flagsSection({ open_questions: p.open_questions }, null) : ''}
${(showsItalicDerived(Object.values(d).flat()) || (personTimelines[p.id].items || []).some((it) => (it.raleighHtml || '').includes('<em>'))) ? italicsNote() : ''}
${linkList(evs, 'Events')}
${otherPeopleSection(p)}
${linkList(p.related, 'Related')}
${chartSection(p.id)}
${sourcesSection(p)}</article>`;
  const hasTl = !personTimelines[p.id].none;
  out(`people/${p.id}/index.html`, page({ title: p.title, desc: p.summary, body, path: urlOf(p), type: 'Person',
    extraHead: `${familyHead}${hasTl ? '<link rel="stylesheet" href="/assets/vendor/vis-timeline/vis-timeline-graph2d.min.css">' : ''}`,
    scripts: `${familyScripts}${hasTl ? '<script src="/assets/vendor/vis-timeline/vis-timeline-graph2d.min.js" defer></script>' : ''}<script src="/assets/app.js" defer></script>${doreScript(p.id)}` }));
}

const raleighFullCount = writeRaleighFullPages();

// The stored modern edition: one page listing every section of Raleigh's
// History of the World (1617) in modern spelling, with bulk and per-section
// downloads. The files are built by scripts/raleigh/build-downloads.mjs
// from data/raleigh-modern/ and served at /downloads/raleigh-modern/.
function writeRaleighModernPage() {
  const byFile = new Map();
  for (const [id, p] of Object.entries(raleighModernById)) {
    if (!byFile.has(p.file)) byFile.set(p.file, []);
    byFile.get(p.file).push({ ...p, id });
  }
  const files = [...byFile.keys()];
  const bulk = 'raleigh-history-of-the-world-modern';
  const formats = ['md', 'epub', 'docx', 'pdf', 'xml'];
  const fmtLabel = { md: 'Markdown', epub: 'EPUB', docx: 'Word', pdf: 'PDF', xml: 'XML' };
  const bulkLinks = formats.map((f) => `<a href="/downloads/raleigh-modern/${bulk}.${f}">${fmtLabel[f]}</a>`).join(' · ');
  // Group sections by book (the file stem starts book-<n>- or is preface/contents).
  const groups = new Map();
  for (const file of files) {
    const ps = byFile.get(file);
    const title = ps[0].section;
    const m = file.match(/^book-(\d+)-/);
    const book = m ? `Book ${['', 'I', 'II', 'III', 'IV', 'V'][Number(m[1])]}` : (file.startsWith('contents-') ? 'Contents' : 'Preface');
    if (!groups.has(book)) groups.set(book, []);
    groups.get(book).push({ file, title });
  }
  const groupHtml = [...groups.entries()].map(([book, secs]) => {
    const rows = secs.map(({ file, title }) => {
      const slug = file.replace(/\.md$/, '');
      const links = formats.map((f) => `<a href="/downloads/raleigh-modern/${slug}.${f}">${fmtLabel[f]}</a>`).join(' · ');
      return `<li>${esc(title)} — <a href="/library/raleigh-history-of-the-world/${slug}/">Read online</a> · ${links}</li>`;
    }).join('\n');
    return `<section class="card"><h2>${esc(book)}</h2><ul class="links">${rows}</ul></section>`;
  }).join('\n');
  const body = `<nav aria-label="Breadcrumb" class="crumbs"><ol><li><a href="/">Timeline</a></li><li aria-current="page">Raleigh, modern edition</li></ol></nav>
<article id="raleigh-modern">
<h1>Raleigh's <i>History of the World</i> — modern edition</h1>
<p class="lede">Sir Walter Raleigh, <i>The History of the World</i> (1617), in modern spelling. The whole work — Preface, contents, and Books I–V — stored as modern files, so the site serves them directly instead of transforming the original at build time.</p>
<section class="card"><p>Every word is Modern English. Proper names and place names use their modern form, and every name changed from the original carries the original form in italics after it. Foreign-language quotations are kept as quotations, with an English translation alongside. Dates, figures, and citations are never rewritten. The original text is untouched; the Modern toggle on each record page serves this edition, and the Original toggle serves the 1617 text.</p>
<p><strong>Read online:</strong> <a href="/library/raleigh-history-of-the-world/">the whole work in the Library reader</a>, with a table of contents, type size and font controls, and search.</p>
<p><strong>Download the whole work:</strong> ${bulkLinks}</p></section>
${groupHtml}
</article>`;
  out('raleigh-modern/index.html', page({
    title: "Raleigh's History of the World — modern edition",
    desc: 'Sir Walter Raleigh, The History of the World (1617), in modern spelling: the whole work, stored by section, downloadable in Markdown, EPUB, Word, PDF, and XML.',
    body,
    path: '/raleigh-modern/',
    pagefind: false,
  }));
  return files.length;
}

const raleighModernSectionCount = writeRaleighModernPage();

// ---------- Library: ebook reader ----------
// One reader per complete book held in the repo (see LIBRARY_BOOKS above).
// Static pages: the book landing page carries the full contents as static
// HTML; each unit (a Raleigh section, a Jordan essay or whole book, one
// newsletter issue) gets its own reader page, indexed by Pagefind with a
// book filter, so in-book search needs no shipped search index.
const slugify = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'section';
// Vollkorn is the reader's default face, loaded the same way the AIV reader
// loads it (Google Fonts); Georgia is the offline fallback. The view
// (paged by default) is applied pre-paint with the size and font, so the
// first paint is already the reader's own view.
const vollkornLinks = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Vollkorn:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet">`;
const readerHeadScript = `${vollkornLinks}<script>try{var s=JSON.parse(localStorage.getItem('chronos-reader')||'{}');if(s.size)document.documentElement.style.setProperty('--reader-size',s.size);if(s.font)document.documentElement.setAttribute('data-reader-font',s.font);document.documentElement.classList.toggle('reader-paged',(s.view||'paged')==='paged');}catch(e){}</script>`;

function raleighUnits() {
  const byFile = new Map();
  for (const [id, p] of Object.entries(raleighModernById)) {
    if (!byFile.has(p.file)) byFile.set(p.file, []);
    byFile.get(p.file).push({ ...p, id });
  }
  const units = [];
  for (const [file, ps] of byFile) {
    const slug = file.replace(/\.md$/, '');
    const m = file.match(/^book-(\d+)-/);
    const group = m ? `Book ${['', 'I', 'II', 'III', 'IV', 'V'][Number(m[1])]}` : (file.startsWith('contents-') ? 'Contents' : 'Preface');
    units.push({ slug, title: ps[0].section, group, passages: ps });
  }
  return units;
}
const raleighUnitHtml = (unit) => unit.passages.map((p) => {
  const notes = p.notes?.length ? `<ol class="raleigh-notes">${p.notes.map((n) => `<li><em>${esc(n.word)}</em> — ${esc(n.text)}</li>`).join('')}</ol>` : '';
  return `<h2 class="passage-head" id="${esc(p.id)}"><a href="#${esc(p.id)}">${esc(p.id)}</a> · ${esc(p.citation)}</h2>\n<p class="raleigh-text">${p.modern}</p>${notes}`;
}).join('\n');

function jordanUnits(book) {
  const src = readFileSync(join(root, 'sources', 'jordan', 'books', book.file), 'utf8');
  const { title, blocks } = mdParse(src);
  // The file header (author, publication, source, copyright note) ends at
  // the first rule; it is provenance, not book text, and stays out of the
  // reader. The book landing page carries the same facts from sources.json.
  const hr = blocks.findIndex((b) => b === '<hr>');
  const body = hr >= 0 ? blocks.slice(hr + 1) : blocks;
  const { units } = splitBlocksH2(body, title);
  return units.map((u) => ({ slug: units.length === 1 ? 'read' : slugify(u.title), title: u.title, group: null, html: u.html }));
}

function bcUnits() {
  const dir = join(root, 'sources', 'jordan');
  const files = readdirSync(dir).filter((f) => f.startsWith('bc-') && f.endsWith('.md')).sort();
  const units = files.map((f) => {
    const src = readFileSync(join(dir, f), 'utf8');
    const { title, blocks } = mdParse(src, { demoteH1: true });
    // The metadata table (author, date, original URL) sits first; its facts
    // are shown in the page header instead of rendered as a table.
    const tIdx = blocks.findIndex((b) => b.includes('<table'));
    const body = tIdx >= 0 && tIdx <= 2 ? [...blocks.slice(0, tIdx), ...blocks.slice(tIdx + 1)] : blocks;
    const m = f.match(/^bc-(\d+)-(\d+)/);
    const vol = Number(m[1]); const no = Number(m[2]);
    const date = (src.match(/\|\s*Date\s*\|\s*([^|]+?)\s*\|/) || [])[1]?.trim() || '';
    const orig = (src.match(/\|\s*Original URL\s*\|\s*<([^>]+)>\s*\|/) || [])[1]
      || (src.match(/\|\s*Mirror\s*\|\s*<([^>]+)>\s*\|/) || [])[1] || null;
    return { slug: `${vol}-${no}`, title: title || f, group: `Vol. ${vol}`, html: body.join('\n'), date, orig, file: f, vol, no };
  });
  units.sort((a, b) => a.vol - b.vol || a.no - b.no);
  return units;
}

function libraryUnits(book) {
  if (book.kind === 'raleigh') return raleighUnits();
  if (book.kind === 'jordan') return jordanUnits(book);
  return bcUnits();
}

function readerToolbar(book, unitSlug) {
  return `<div class="reader-toolbar" data-book="${esc(book.slug)}" data-unit="${esc(unitSlug)}">
  <button type="button" id="reader-toc-toggle" aria-expanded="false" aria-controls="reader-toc">Contents</button>
  <div class="reader-search-wrap"><label class="visually-hidden" for="reader-search">Search this book</label><input id="reader-search" type="search" placeholder="Search this book" autocomplete="off"><div id="reader-search-results" hidden></div></div>
  <div class="reader-view" role="group" aria-label="Reading view"><button type="button" id="reader-view-scroll" aria-pressed="false">Scroll</button><button type="button" id="reader-view-paged" aria-pressed="true">Pages</button></div>
  <label for="reader-size">Text size</label><input id="reader-size" type="range" min="14" max="24" step="1" value="18"><span id="reader-size-value" class="small muted" aria-hidden="true"></span>
  <label for="reader-font">Font</label><select id="reader-font"><option value="vollkorn" selected>Vollkorn</option><option value="georgia">Georgia</option><option value="palatino">Palatino</option><option value="sans">Sans</option></select>
  <button type="button" id="reader-fullscreen" aria-pressed="false">Full screen</button>
</div>`;
}

function unitFormats(book, unit) {
  if (book.kind === 'raleigh') {
    const formats = ['md', 'epub', 'docx', 'pdf', 'xml'];
    const fmtLabel = { md: 'Markdown', epub: 'EPUB', docx: 'Word', pdf: 'PDF', xml: 'XML' };
    const links = formats.map((f) => `<a href="/downloads/raleigh-modern/${unit.slug}.${f}">${fmtLabel[f]}</a>`).join(' · ');
    return `<section class="card"><h2>Download this section</h2><p class="raleigh-downloads">${links}</p><p class="small"><a href="/raleigh-modern/">All sections and bulk downloads</a></p></section>`;
  }
  if (book.kind === 'jordan') {
    const md = `<a href="/downloads/jordan-books/${book.file}">Markdown</a>`;
    const pdf = book.pdfUrl ? ` · ${ext(book.pdfUrl, 'PDF')}` : '';
    return `<section class="card"><h2>Other forms</h2><p>${md}${pdf}</p><p class="small muted">The PDF is the free copy the text was extracted from; it is authoritative where the extraction differs.</p></section>`;
  }
  const md = `<a href="/downloads/biblical-chronology/${unit.file}">Markdown</a>`;
  const orig = unit.orig ? ` · ${ext(unit.orig, 'Original page')}` : '';
  return `<section class="card"><h2>Other forms</h2><p>${md}${orig}</p></section>`;
}

function writeReaderPage(book, units, idx) {
  const unit = units[idx];
  const prev = idx > 0 ? units[idx - 1] : null;
  const next = idx < units.length - 1 ? units[idx + 1] : null;
  const bodyHtml = book.kind === 'raleigh' ? raleighUnitHtml(unit) : unit.html;
  const sub = book.kind === 'bc' && unit.date ? `<p class="muted">${esc(unit.date)}</p>` : '';
  const body = `<nav aria-label="Breadcrumb" class="crumbs"><ol><li><a href="/">Timeline</a></li><li><a href="/library/">Library</a></li><li><a href="/library/${esc(book.slug)}/">${shown(book.title)}</a></li><li aria-current="page">${esc(unit.title)}</li></ol></nav>
<p class="eyebrow">${esc(book.author)}${book.year ? ` · ${esc(book.year)}` : ''}</p>
<h1>${shown(unit.title)}</h1>
${sub}
${readerToolbar(book, unit.slug)}
<div class="reader-layout">
<aside id="reader-toc" class="reader-toc" aria-label="Table of contents"><p class="reader-toc-head">Contents</p><ul id="reader-toc-list" class="reader-toc-list"></ul><p class="small muted"><a href="../">All contents on the book page</a></p></aside>
<div class="reader-main">
<article class="reader-body">${bodyHtml}</article>
<div class="reader-pagebar" hidden><button type="button" id="reader-page-prev">&larr; Prev</button><span id="reader-page-label" aria-live="polite"></span><button type="button" id="reader-page-next">Next &rarr;</button></div>
<nav class="reader-pager" aria-label="Sections">${prev ? `<a data-unit-prev href="../${esc(prev.slug)}/">&larr; ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a data-unit-next href="../${esc(next.slug)}/">${esc(next.title)} &rarr;</a>` : ''}</nav>
${unitFormats(book, unit)}
</div>
</div>`;
  out(`library/${book.slug}/${unit.slug}/index.html`, page({
    title: `${unit.title} · ${book.title}`,
    desc: `${unit.title} — ${book.title} (${book.author}). Read online in the Library.`,
    body,
    path: `/library/${book.slug}/${unit.slug}/`,
    book: book.slug,
    type: 'Book',
    chrome: false,
    extraHead: readerHeadScript,
    scripts: '<script src="/assets/reader.js" defer></script>',
  }));
}

function writeBookLanding(book, units) {
  const groups = new Map();
  for (const u of units) {
    const g = u.group || 'Contents';
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(u);
  }
  const tocHtml = [...groups.entries()].map(([g, us]) => {
    const list = `<ul class="links">${us.map((u) => `<li><a href="./${esc(u.slug)}/">${esc(u.title)}</a></li>`).join('')}</ul>`;
    // The Raleigh books are long (644 sections); each book is a twirl-down,
    // closed by default, so the landing page is a shelf of five books rather
    // than a wall of sections. Short groups stay open as plain cards.
    if (/^Book [IVX]+$/.test(g)) {
      return `<details class="toc-group"><summary><span class="toc-group-title">${esc(g)}</span> <span class="muted">${us.length} sections</span></summary>${list}</details>`;
    }
    return `<section class="card"><h2>${esc(g)}</h2>${list}</section>`;
  }).join('\n');
  const count = book.kind === 'raleigh' ? `${units.length} sections` : book.kind === 'bc' ? `${units.length} issues` : units.length > 1 ? `${units.length} essays` : 'Complete text';
  const formats = book.kind === 'raleigh'
    ? 'Read online, or download the whole work or any section as Markdown, EPUB, Word, PDF, or XML (<a href="/raleigh-modern/">downloads</a>).'
    : book.kind === 'jordan'
      ? `Read online, or download as <a href="/downloads/jordan-books/${book.file}">Markdown</a>${book.pdfUrl ? ` or ${ext(book.pdfUrl, 'PDF')}` : ''}.`
      : 'Read online, or download any issue as Markdown.';
  const body = `<nav aria-label="Breadcrumb" class="crumbs"><ol><li><a href="/">Timeline</a></li><li><a href="/library/">Library</a></li><li aria-current="page">${shown(book.title)}</li></ol></nav>
<h1>${shown(book.title)}</h1>
<p class="lede">${esc(book.blurb)}</p>
<div class="book-hero">${bookCover(book, true)}
<section class="card"><dl class="facts"><div><dt>Author</dt><dd>${esc(book.author)}</dd></div><div><dt>Published</dt><dd>${esc(book.year)}</dd></div><div><dt>Contents</dt><dd>${esc(count)}</dd></div></dl>
<p class="small muted">${esc(book.licence)}</p>
<p id="continue-reading" data-book="${esc(book.slug)}" hidden>Continue reading: <a href="./${esc(units[0].slug)}/">where you left off</a></p>
<p><strong>Read online:</strong> <a href="./${esc(units[0].slug)}/">Start reading</a></p>
<p><strong>Formats:</strong> ${formats}</p></section></div>
${tocHtml}`;
  out(`library/${book.slug}/index.html`, page({
    title: book.title,
    desc: `${book.title} (${book.author}). ${book.blurb}`,
    body,
    path: `/library/${book.slug}/`,
    book: book.slug,
    type: 'Book',
    extraHead: vollkornLinks,
    scripts: '<script src="/assets/reader.js" defer></script>',
  }));
  // Table of contents as data, for the reader drawer and search titles.
  const toc = { book: book.slug, title: book.title, groups: [...groups.entries()].map(([g, us]) => ({ title: g, units: us.map((u) => ({ title: u.title, url: `/library/${book.slug}/${u.slug}/` })) })) };
  const tocPath = join(DIST, 'library', book.slug, 'toc.json');
  mkdirSync(dirname(tocPath), { recursive: true });
  writeFileSync(tocPath, `${JSON.stringify(toc)}\n`);
}

function writeLibraryPages() {
  // Markdown downloads: the source files as committed.
  mkdirSync(join(DIST, 'downloads', 'jordan-books'), { recursive: true });
  mkdirSync(join(DIST, 'downloads', 'biblical-chronology'), { recursive: true });
  const counts = {};
  for (const book of LIBRARY_BOOKS) {
    const units = libraryUnits(book);
    counts[book.slug] = units.length;
    if (book.kind === 'jordan') cpSync(join(root, 'sources', 'jordan', 'books', book.file), join(DIST, 'downloads', 'jordan-books', book.file));
    if (book.kind === 'bc') for (const u of units) cpSync(join(root, 'sources', 'jordan', u.file), join(DIST, 'downloads', 'biblical-chronology', u.file));
    writeBookLanding(book, units);
    units.forEach((_, i) => writeReaderPage(book, units, i));
  }
  const cards = LIBRARY_BOOKS.map((b) => {
    const n = counts[b.slug];
    const contents = b.kind === 'raleigh' ? `${n} sections` : b.kind === 'bc' ? `${n} issues` : n > 1 ? `${n} essays` : 'Complete text';
    const forms = b.kind === 'raleigh' ? 'Markdown, EPUB, Word, PDF, XML' : b.kind === 'jordan' ? 'Markdown, PDF' : 'Markdown, original pages';
    return `<article class="library-item"><a href="/library/${esc(b.slug)}/" aria-label="${esc(b.title)}">${bookCover(b)}</a><h2><a href="/library/${esc(b.slug)}/">${shown(b.title)}</a></h2><p class="muted">${esc(b.author)}${b.year ? ` · ${esc(b.year)}` : ''} · ${esc(contents)}</p><p class="library-blurb">${esc(b.blurb)}</p><p class="small"><a href="/library/${esc(b.slug)}/">Read online</a> · ${esc(forms)}</p></article>`;
  }).join('\n');
  const body = `<nav aria-label="Breadcrumb" class="crumbs"><ol><li><a href="/">Timeline</a></li><li aria-current="page">Library</li></ol></nav>
<h1>Library</h1>
<p class="lede">The complete books held on this site, to read online or download. Each reader has a table of contents, type size and font controls, and search within the book. Sources cited anywhere on the site link here with &ldquo;Read online&rdquo; where a complete text exists.</p>
<div class="library-grid">${cards}</div>`;
  out('library/index.html', page({
    title: 'Library',
    desc: 'The complete books held on the Chronos Timeline: Raleigh, History of the World (1617), James B. Jordan\u2019s books, and the Biblical Chronology newsletter. Read online or download.',
    body,
    path: '/library/',
    type: 'Book',
    extraHead: vollkornLinks,
  }));
  return counts;
}
const libraryCounts = writeLibraryPages();

// Locations
for (const l of locations) {
  const has = l.lat != null && l.lng != null;
  const c = l.certainty || {};
  const body = `${crumbs(l)}<article>${head(l)}
<section class="card"><h2>Location</h2>
<dl class="facts">
<div><dt>Type</dt><dd>${esc(l.location_type || '—')}</dd></div>
<div><dt>Coordinates</dt><dd>${has ? `${l.lat.toFixed(4)}, ${l.lng.toFixed(4)}` : '<span class="muted">Unknown (not mapped)</span>'}</dd></div>
<div><dt>Certainty</dt><dd><span class="dot c-${esc(c.level || 'unknown')}" aria-hidden="true"></span>${esc(c.level || 'unknown')}${c.percent != null ? ` (${c.percent}%)` : ''}</dd></div>
</dl>
${c.basis ? `<p class="small">${esc(c.basis)}</p>` : ''}
${l.coordinate_basis ? `<p class="small muted">${esc(l.coordinate_basis)}</p>` : ''}
${has ? `<div id="locmap" class="map map-small" role="region" aria-label="Map showing ${shown(l.title)}"></div>${jsonScript('map-data', [locPayload(l)])}` : ''}
<ul class="links">
${l.openbible_url ? `<li>${ext(l.openbible_url, 'OpenBible.info entry')} <span class="muted small">(CC BY 4.0, OpenBible.info)</span></li>` : ''}
${l.openbible_geojson ? `<li>${ext(l.openbible_geojson, 'OpenBible GeoJSON')}</li>` : ''}
${l.wikidata ? `<li>${ext(`https://www.wikidata.org/wiki/${l.wikidata}`, `Wikidata ${esc(l.wikidata)}`)}</li>` : ''}
</ul></section>
${l.scripture_refs?.length ? `<section class="card"><h2>Scripture</h2>${scriptureList(l.scripture_refs)}</section>` : ''}
${flagsSection(l, null)}
${linkList(eventsAt(l.id), 'Events here')}
${mapThumbs(l.maps)}
${linkList(l.related, 'Related')}
${chartSection(l.id)}
${sourcesSection(l)}</article>`;
  out(`locations/${l.id}/index.html`, page({ title: l.title, desc: l.summary, body, path: urlOf(l), type: 'Place',
    extraHead: has ? leafletHead : '', scripts: has ? `${leafletScript}<script src="/assets/app.js" defer></script>` : '' }));
}

// Maps
for (const m of maps) {
  const body = `${crumbs(m)}<article>${head(m)}
<section class="card">
${m.thumbnail ? `<figure class="mapfig"><a href="${esc(m.image_url || m.url)}" rel="noopener" target="_blank"><img src="${esc(m.thumbnail)}" alt="${esc(m.title)}${m.summary ? ` — ${esc(m.summary)}` : ''}" loading="lazy" referrerpolicy="no-referrer"></a><figcaption class="small muted">${esc(m.license_note || '')}</figcaption></figure>` : `<p class="small muted">${esc(m.license_note || '')}</p>`}
<dl class="facts">${m.date_of_map ? `<div><dt>Date of map</dt><dd>${esc(m.date_of_map)}</dd></div>` : ''}</dl>
<ul class="links">
${m.url ? `<li>${ext(m.url, 'Catalogue / viewer page')}</li>` : ''}
${m.image_url ? `<li>${ext(m.image_url, 'Full image')}</li>` : ''}
${m.iiif_manifest ? `<li>${ext(m.iiif_manifest, 'IIIF manifest')}</li>` : ''}
${m.api_link ? `<li>${ext(m.api_link, m.iiif_manifest ? 'IIIF Image API (info.json)' : 'Data (API / KML)')}</li>` : ''}
</ul>
${m.description ? `<p class="small muted">${shown(m.description)}</p>` : ''}</section>
${flagsSection(m, null)}
${linkList(m.locations, 'Places shown')}
${linkList([...new Set([...(m.related || []), ...recordsUsingMap(m.id)])], 'Used by')}
${sourcesSection(m)}</article>`;
  out(`maps/${m.id}/index.html`, page({ title: m.title, desc: m.summary, body, path: urlOf(m), type: 'Map' }));
}

// Browse
{
  const yearBit = (r) => {
    const bits = [];
    if (r.sorting_year !== undefined) {
      if (r.sorting_year != null) bits.push(`<span class="muted small">${esc(yearLabel(r.sorting_year))}</span>`);
      else if (r.standby) bits.push(`<span class="muted small">${esc(yearLabel(r.standby.year_bc_ad))} <span class="tag tag-standby">standby</span></span>`);
      else bits.push('<span class="muted small">undated</span>');
    }
    const aside = raleighAside(r);
    if (aside) bits.push(aside.trim());
    return bits.length ? ` ${bits.join(' ')}` : '';
  };
  const sec = (key, title, list) => `<section class="card" id="${key}"><h2>${title}</h2><ul class="browse">${[...list].sort(sortKey).map((r) => `<li><a href="${urlOf(r)}">${shown(r.title)}</a>${yearBit(r)}</li>`).join('')}</ul></section>`;
  const browseDerived = [...events, ...people].some((r) => showsItalicDerived(dateEntries(r)));
  const body = `<h1>Browse</h1>${sec('events', 'Events', events)}${sec('people', 'People', people)}${sec('locations', 'Places', locations.map((l) => ({ ...l, sorting_year: undefined })))}${sec('maps', 'Maps', maps.map((m) => ({ ...m, sorting_year: undefined })))}${browseDerived ? italicsNote() : ''}`;
  out('browse/index.html', page({ title: 'Browse', body, path: '/browse/', pagefind: false }));
}

// Chronologies + sources
{
  const rule = chronFile.sorting_rule;
  let cfahPlaced = false;
  const freeSourceItems = sources.map((s) => {
    if (onCfahList(s)) {
      if (cfahPlaced) return '';
      cfahPlaced = true;
      return `<li id="cfah-sources-list">${cfahPlatformListHtml('cfah-platforms-sources')}</li>`;
    }
    if (s.series_parent) return '';
    const linkHtml = s.superseded_for_links_by
      ? `${esc(s.title)} <span class="tag">provenance only; links use ${esc(sourceById[s.superseded_for_links_by]?.title || s.superseded_for_links_by)}</span>`
      : ext(s.url, esc(s.title));
    const who = s.authors?.length ? ` <span class="muted">— ${esc(s.authors.join(', '))}${s.year ? `, ${esc(s.year)}` : ''}</span>` : '';
    const read = readerLinkForSource(s.id);
    const note = s.license_note ? `<div class="small muted">${esc(s.license_note)}</div>` : '';
    const dosLink = (chronById['dynasty-of-slaves']?.references || []).includes(s.id) ? ` <span class="conv-link small"><a href="${DOS_TIMELINE}">Dynasty of Slaves timeline</a></span>` : '';
    return `<li id="source-${esc(s.id)}">${linkHtml}${who} <span class="tag">${esc(s.access)}</span>${dosLink}${read}${note}</li>`;
  }).join('');
  const body = `<h1>Chronologies &amp; sorting</h1>
<section class="card"><h2>How the timeline is sorted</h2><p>${esc(rule.description)}</p>
<ol class="tiers inset-list">${rule.tiers.map((t) => { const cls = ['t1', 't2', 't3', 't4'][t.rank - 1]; return `<li><span class="swatch tier-${cls}" aria-hidden="true"></span><span class="inset-copy"><span class="tier tier-${cls}">${esc(TIERS[t.tier]?.label || t.tier)}</span><span class="muted small">${esc(t.select)}</span></span></li>`; }).join('')}</ol>
<p class="small muted">${esc(rule.fallbacks)}</p>${kingDoc.lists.length ? `<p><a href="/king-lists/">CFAH king lists and dynasty tables</a></p>` : ''}</section>
${[...chronologies].sort((a, b) => a.sort_priority - b.sort_priority).map((c) => `<section class="card${convIds.has(c.id) ? ' conv-dating' : ''}" id="${esc(c.id)}"${convIds.has(c.id) ? ' data-group="conventional"' : ''}><h2>${esc(c.name)}${c.primary ? ' <span class="tag tag-t1">primary</span>' : ''}</h2>
${convIds.has(c.id) ? `<p><span class="conv-label">${esc(convGroup.name)}</span></p><p class="conv-note">${esc(convGroup.note)}</p>` : ''}
${c.id === 'dynasty-of-slaves' ? `<p class="conv-link"><a href="${DOS_TIMELINE}">Dynasty of Slaves timeline</a></p>` : ''}
${c.id === 'raleigh-history-of-the-world' ? '<p><a href="/chronologies/raleigh-chronological-table/">A Chronological Table</a></p>' : ''}
${c.authors?.length ? `<p class="muted">${esc(c.authors.join(', '))}</p>` : ''}<p>${shown(c.description)}</p>
${c.year_conventions ? `<p class="small muted">${esc(c.year_conventions)}</p>` : ''}
${c.id === 'cfah' ? cfahPlatformListHtml('cfah-platforms') : (c.references?.length ? `<ul class="links">${uniqSrc(c.references).map((s) => `<li>${ext(s.url, esc(s.title))} <span class="tag">${esc(s.access)}</span>${readerLinkForSource(s.id)}</li>`).join('')}</ul>` : '')}
${c.open_questions?.length ? `<ul class="flag-list">${c.open_questions.map((q) => `<li><span class="flag flag-oq">Open question</span> ${esc(q)}</li>`).join('')}</ul>` : ''}${c.id === 'cfah' ? `<div class="cfah-supplementary"><p class="cfah-supplementary-label">Supplementary Material:</p><p>${ext('https://assets.answersresearchjournal.org/doc/articles/arj/v16/cfah4data.xlsx', 'CFAH Data Spreadsheet with listed Anchor Points')}.</p></div>` : ''}</section>`).join('')}
<section class="card" id="sources"><h2>All free sources</h2><ul class="links">${freeSourceItems}</ul></section>`;
  out('chronologies/index.html', page({ title: 'Chronologies', desc: 'Chronologies used and the CFAH-weighted sorting rule.', body, path: '/chronologies/', type: 'Chronology' }));
}

// Raleigh's 1617 chronological table. Printed years stay the Julian Period and the yeere of the World.
// A parenthetical beside a confirmed World year is display text only.
{
  const table = loadChronologicalTable();
  const base = '/chronologies/raleigh-chronological-table';
  const files = {
    modern: { csv: 'a-chronological-table.csv', md: 'a-chronological-table.md', xls: 'a-chronological-table.xls' },
    original: { csv: 'a-chronological-table-original-spelling.csv', md: 'a-chronological-table-original-spelling.md', xls: 'a-chronological-table-original-spelling.xls' },
  };
  const dir = join(DIST, 'chronologies/raleigh-chronological-table');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, files.modern.csv), `\uFEFF${toCsv(table, 'modern')}`);
  writeFileSync(join(dir, files.original.csv), `\uFEFF${toCsv(table, 'original')}`);
  writeFileSync(join(dir, files.modern.md), toMarkdown(table, 'modern'));
  writeFileSync(join(dir, files.original.md), toMarkdown(table, 'original'));
  writeFileSync(join(dir, files.modern.xls), toXls(table, 'modern'));
  writeFileSync(join(dir, files.original.xls), toXls(table, 'original'));

  const spell = (original, modern) => (original === modern
    ? esc(modern)
    : `<span class="spell-modern">${esc(modern)}</span><span class="spell-original" data-pagefind-ignore="all">${esc(original)}</span>`);
  const spellHtml = (originalHtml, modernHtml) => (originalHtml === modernHtml
    ? modernHtml
    : `<span class="spell-modern">${modernHtml}</span><span class="spell-original" data-pagefind-ignore="all">${originalHtml}</span>`);
  const spellLinked = (original, modern, unitId) => {
    const originalHtml = tableLinker.linkText(original, `${unitId}:original`);
    const modernHtml = tableLinker.linkText(modern, `${unitId}:modern`);
    return spellHtml(originalHtml, modernHtml);
  };
  let tableHasItalic = false;
  const chipLabel = (text) => {
    const t = String(text || '').replace(/^(Iulian|Julian)\.?,?\s*/i, '').replace(/\s+/g, ' ').trim();
    return (t.length > 32 ? `${t.slice(0, 30).trim()}…` : t) || 'Columns';
  };
  const cellTag = (row, inner, { span = 1, down = 1, long = false, cls = '', flag = null } = {}) => {
    const tag = row.header ? 'th' : 'td';
    const classes = [long ? 'prose' : '', cls].filter(Boolean).join(' ');
    const attrs = `${row.header ? ' scope="col"' : ''}${span > 1 ? ` colspan="${span}"` : ''}${down > 1 ? ` rowspan="${down}"` : ''}${classes ? ` class="${classes}"` : ''}`;
    const flagHtml = flag ? `<div class="note raleigh-flag"><span class="flag flag-oq">${esc(flag.badge || 'Not derived')}</span> ${esc(flag.flag || '')}</div>` : '';
    return `<${tag}${attrs}>${inner}${flagHtml}</${tag}>`;
  };
  const rowHtml = (row, width, yearIdx, sectionIndex) => {
    const parts = [row.header
      ? '<th scope="col" title="1617 sheet signature. This column is not in the printed table.">Sig.</th>'
      : `<th scope="row">${esc(row.sig)}</th>`];
    for (let i = 0; i < width; i++) {
      const cell = row.cells[i];
      if (cell?.covered) continue;
      const span = Math.min(cell?.colSpan || 1, Math.max(1, width - i));
      const down = cell?.rowSpan || 1;
      const original = cell?.original || '';
      const modern = cell?.modern || '';
      const long = original.length > 48 || modern.length > 48;
      const unit = `table:${row.sig}:${sectionIndex}:${i}`;
      if (i === yearIdx) {
        if (row.header) {
          const h0 = splitJulianHeading(original);
          const h1 = splitJulianHeading(modern);
          parts.push(cellTag(row, spell(h0.julian, h1.julian), { down, cls: 'raleigh-julian' }));
          parts.push(cellTag(row, spellLinked(h0.rest, h1.rest, `${unit}:world`), { down, long: (h0.rest.length > 48 || h1.rest.length > 48), cls: 'raleigh-world' }));
        } else if (original || modern) {
          const a0 = annotateSplitYear(original);
          const a1 = annotateSplitYear(modern);
          if (a0.worldHtml.includes('<em>') || a1.worldHtml.includes('<em>')) tableHasItalic = true;
          const restOf = (worldRaw) => {
            const m = String(worldRaw || '').match(/^[0-9●◊〈〉]+([\s\S]*)$/);
            return m ? m[1] : worldRaw || '';
          };
          const withLinkedRest = (html, rest, restUnit) => {
            if (!rest) return html;
            const encoded = esc(rest);
            if (html.endsWith(encoded)) return html.slice(0, html.length - encoded.length) + tableLinker.linkText(rest, restUnit);
            return html;
          };
          const world0 = withLinkedRest(a0.worldHtml, restOf(a0.worldRaw), `${unit}:world:original`);
          const world1 = withLinkedRest(a1.worldHtml, restOf(a1.worldRaw), `${unit}:world:modern`);
          parts.push(cellTag(row, spell(a0.julian, a1.julian), { down, cls: 'raleigh-julian' }));
          parts.push(cellTag(row, spellHtml(world0, world1), { down, long, cls: 'raleigh-world', flag: a0.annotation.badge || a0.annotation.flag ? a0.annotation : null }));
        } else {
          parts.push(cellTag(row, '', { down, cls: 'raleigh-julian' }));
          parts.push(cellTag(row, '', { down, cls: 'raleigh-world' }));
        }
      } else if (original || modern) {
        parts.push(cellTag(row, spellLinked(original, modern, unit), { span, down, long }));
      } else {
        parts.push(cellTag(row, '', { span, down }));
      }
      i += span - 1;
    }
    return `<tr>${parts.join('')}</tr>`;
  };
  const downloadLinks = (mode) => ['csv', 'md', 'xls'].map((extName) => {
    const label = { csv: 'CSV', md: 'Markdown', xls: 'Excel' }[extName];
    const name = files[mode][extName];
    return `<a download="${name}" href="${base}/${name}">${label}</a>`;
  }).join('');
  const src = sourceById['raleigh-history-of-the-world-1617'];
  const sectionsHtml = table.sections.map((section, i) => {
    const id = `raleigh-s-${i}`;
    const headRow = section.rows[0];
    const bodyRows = section.rows.slice(1);
    const yearIdx = yearColumnIndex(section);
    return `<section class="card" id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h">${spell(section.heading.original, section.heading.modern)}</h2>
<div class="table-wrap raleigh-wrap"><table class="chron raleigh"><caption class="visually-hidden">Sheet ${esc(section.sig)}</caption>
<thead>${rowHtml(headRow, section.width, yearIdx, i)}</thead>
<tbody>${bodyRows.map((row) => rowHtml(row, section.width, yearIdx, i)).join('')}</tbody></table></div></section>`;
  }).join('\n');
  const body = `<nav aria-label="Breadcrumb" class="crumbs"><ol><li><a href="/">Timeline</a></li><li><a href="/chronologies/">Chronologies</a></li><li aria-current="page">A Chronological Table</li></ol></nav>
<article id="raleigh-table" data-spelling="modern">
<h1>A Chronological Table</h1>
<p class="lede">${spell(table.heading.original, table.heading.modern)}</p>
<section class="card"><p>Sir Walter Raleigh, <i>The History of the World</i> (1617), sheets ${esc(table.signatures[0])}–${esc(table.signatures[1])}. ${src ? ext(src.url, esc(src.title)) : ''}</p>
<p>The Julian Period year is its own column. The World column holds the yeere of the World as printed, shown as AM n with an italic year, for example AM 1656 (<em>2377 BC</em>). ${esc(RALEIGH_DERIVED_NOTE)} His first yeere of the World is taken as 4032 BC: a year before Christ is 4033 minus that yeere, and a year of our Lord, once the count passes 4032, is the yeere of the World minus 4032. There is no year 0. Each end of a printed range is converted on its own. A figure that is illegible, a pair of numbers that do not differ by 682, or a yeere that is not one legible figure, stays as printed and is marked not derived. Two legible figures joined by “or” are each derived and marked. A person or event named in a cell links to its page when exactly one record matches; an ambiguous or unmatched name stays plain text. Modern spelling is the same word-by-word modernization used in Raleigh's account. The figures stay as printed, including illegible marks.</p>
<p>The Sig. column is the 1617 sheet. It is not a column of his table. <a href="/chronologies/#raleigh-history-of-the-world">Raleigh, The History of the World (1614/1617)</a></p>
<div class="raleigh-toolbar">
<div class="segmented" role="group" aria-label="Spelling">
<button type="button" data-set-spelling="modern" aria-pressed="true">Modern spelling</button>
<button type="button" data-set-spelling="original" aria-pressed="false">Original spelling</button>
</div>
<p class="raleigh-downloads"><span data-for="modern">${downloadLinks('modern')}</span><span data-for="original">${downloadLinks('original')}</span></p>
</div>
<noscript><p class="small">Original spelling files: ${downloadLinks('original')}</p></noscript>
<nav aria-label="Sections of the table"><ul class="chip-list">${table.sections.map((section, i) => `<li><a href="#raleigh-s-${i}">${esc(section.sig)} ${spell(chipLabel(section.heading.original), chipLabel(section.heading.modern))}</a></li>`).join('')}</ul></nav>
</section>
${sectionsHtml}
${tableHasItalic ? italicsNote() : ''}
</article>`;
  out('chronologies/raleigh-chronological-table/index.html', page({
    title: 'A Chronological Table',
    desc: "Raleigh's 1617 chronological table: years of the Julian Period and the yeere of the World.",
    body,
    path: '/chronologies/raleigh-chronological-table/',
    type: 'Chronology',
    scripts: `<script>
document.getElementById('raleigh-table')?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-set-spelling]');
  if (!button) return;
  const root = document.getElementById('raleigh-table');
  const mode = button.getAttribute('data-set-spelling');
  if (mode !== 'modern' && mode !== 'original') return;
  root.dataset.spelling = mode;
  for (const el of root.querySelectorAll('[data-set-spelling]')) el.setAttribute('aria-pressed', el === button ? 'true' : 'false');
});
</script>`,
  }));
  const nRows = table.sections.reduce((n, s) => n + s.rows.length, 0);
  const tableLinks = tableLinker.report();
  console.log(`Raleigh chronological table: ${table.sections.length} sections, ${nRows} rows (${table.dataRows} under the headings), ${table.signatures[0]}–${table.signatures[1]}; links ${tableLinks.linked}, unmatched names ${tableLinks.unmatched.length}, ambiguous ${tableLinks.ambiguous.length}`);
}

// Dynasty of Slaves timeline (Kevin, 2026-11-12). Display only: his printed years, in his order.
// It reads the dynasty-of-slaves entries already stored on records. It never writes sorting_year.
const DOS_PAGE = DOS_TIMELINE;
{
  const DOS = 'dynasty-of-slaves';
  const chron = chronById[DOS];
  const src = sourceById[(chron?.references || [])[0]];
  const slotWord = { birth: 'Birth', death: 'Death', reign: 'Reign', translated: 'Translation', lifespan: 'Lifespan' };
  const cite = (e) => String(e.citation || '').replace(/^BLK SHP Scott, Dynasty of Slaves, /, '');
  const hisYear = (y, end) => (end != null && end !== y && y < 0 && end < 0 ? `${-y}–${-end} BC` : yearLabel(y, end));
  const recs = [];
  for (const r of [...events, ...people]) {
    const ents = [
      ...(r.chronologies || []).map((e) => ({ e, slot: null })),
      ...Object.entries(r.dates || {}).flatMap(([k, v]) => (Array.isArray(v) ? v.map((e) => ({ e, slot: k })) : [])),
    ].filter((x) => x.e.source === DOS);
    if (ents.length) recs.push({ r, ents });
  }
  const tierShort = (r) => (TIERS[r.sorting_basis?.tier]?.label || r.sorting_basis?.tier || '');
  const sortLine = (r, y) => {
    if (r.sorting_year == null) return '<span class="muted">No site sort year.</span>';
    const slot = r.type === 'person' ? (r.sorting_basis?.slot === 'reign_start' ? ' (reign start)' : r.sorting_basis?.tier === 'calculated' ? ` (calc. ${esc(r.sorting_basis?.slot || 'birth')})` : ' (birth)') : '';
    if (r.sorting_year === y) return `<span class="muted">Same year as the site sort year${slot}.</span>`;
    return `<span class="dos-sort">Site sort year${slot}: <strong>${esc(yearLabel(r.sorting_year))}</strong></span> <span class="small muted">${esc(tierShort(r))}</span>`;
  };
  const dynTag = (r) => (r.dynasty ? ` <span class="tag dos-dyn">${esc(r.dynasty)}</span>` : '');
  // One item per record and printed year. Several statements of one year share an item.
  const items = new Map();
  for (const { r, ents } of recs) {
    for (const { e, slot } of ents) {
      if (e.year_bc_ad == null) continue;
      const key = `${r.id}|${e.year_bc_ad}|${e.year_bc_ad_end ?? ''}|${slot || ''}`;
      if (!items.has(key)) items.set(key, { r, y: e.year_bc_ad, end: e.year_bc_ad_end ?? null, slot, ents: [] });
      items.get(key).ents.push(e);
    }
  }
  const list = [...items.values()].sort((a, b) => a.y - b.y || (a.end ?? a.y) - (b.end ?? b.y) || (a.r.type === b.r.type ? 0 : a.r.type === 'event' ? -1 : 1) || displaySpelling(a.r.title).localeCompare(displaySpelling(b.r.title), 'en'));
  const byYear = [];
  for (const it of list) {
    const label = hisYear(it.y, it.end);
    if (!byYear.length || byYear[byYear.length - 1].label !== label) byYear.push({ label, y: it.y, items: [] });
    byYear[byYear.length - 1].items.push(it);
  }
  const itemHtml = (it) => {
    const phrases = [...new Set(it.ents.map((e) => e.date))];
    const cites = [...new Set(it.ents.map(cite))];
    return `<li class="dos-item" data-record="${esc(it.r.id)}" data-year="${it.y}">
<div class="dos-head"><a href="${urlOf(it.r)}">${shown(it.r.title)}</a> <span class="tag">${it.r.type === 'event' ? 'event' : 'person'}</span>${it.slot ? ` <span class="tag">${esc(slotWord[it.slot] || it.slot)}</span>` : ''}${dynTag(it.r)}</div>
<div class="small">As printed: ${phrases.map((p) => `<span class="dos-phrase">${esc(p)}</span>`).join('; ')}</div>
<div class="small muted">${cites.map(esc).join('; ')}</div>
<div class="small">${sortLine(it.r, it.y)}</div></li>`;
  };
  const datedRecs = new Set(list.map((it) => it.r.id));
  const undated = recs.filter(({ r }) => !datedRecs.has(r.id)).sort((a, b) => (a.r.type === b.r.type ? 0 : a.r.type === 'event' ? -1 : 1) || displaySpelling(a.r.title).localeCompare(displaySpelling(b.r.title), 'en'));
  const undatedHtml = undated.map(({ r, ents }) => {
    const phrases = [...new Set(ents.map((x) => x.e.date).filter((d) => d && d !== 'no year printed'))];
    return `<li data-record="${esc(r.id)}"><a href="${urlOf(r)}">${shown(r.title)}</a> <span class="tag">${r.type === 'event' ? 'event' : 'person'}</span>${dynTag(r)}${phrases.length ? ` <span class="small muted">— as printed: ${phrases.map(esc).join('; ')}</span>` : ''}</li>`;
  }).join('');
  // Dynasties: the site's dynasty field (from the CFAH king lists). The book's own dynasty phrases are listed as printed.
  const dyn = new Map();
  for (const { r, ents } of recs) {
    if (r.type !== 'person' || !r.dynasty) continue;
    if (!dyn.has(r.dynasty)) dyn.set(r.dynasty, []);
    const ys = ents.map((x) => x.e).filter((e) => e.year_bc_ad != null);
    dyn.get(r.dynasty).push({ r, ys });
  }
  const dynOrder = [...dyn.keys()].sort((a, b) => { const n = (s) => +((/Dynasty (\d+)/.exec(s) || [])[1] || 999); return n(a) - n(b) || a.localeCompare(b); });
  const listsFor = (members) => kingDoc.lists.filter((l) => l.entries.some((x) => members.some((m) => m.r.id === x.person)));
  const dynHtml = dynOrder.map((name) => {
    const members = dyn.get(name).sort((a, b) => (a.ys[0]?.year_bc_ad ?? 1e9) - (b.ys[0]?.year_bc_ad ?? 1e9) || displaySpelling(a.r.title).localeCompare(displaySpelling(b.r.title), 'en'));
    const kls = listsFor(members);
    return `<section class="dos-dynasty" aria-labelledby="dyn-${esc(name.replace(/\W+/g, '-').toLowerCase())}"><h3 id="dyn-${esc(name.replace(/\W+/g, '-').toLowerCase())}">${esc(name)}</h3>
<ul class="dos-members">${members.map((m) => `<li><a href="${urlOf(m.r)}">${shown(m.r.title)}</a> <span class="small muted">${m.ys.length ? `his year${new Set(m.ys.map((e) => e.year_bc_ad)).size > 1 ? 's' : ''}: ${[...new Set(m.ys.map((e) => hisYear(e.year_bc_ad, e.year_bc_ad_end)))].map(esc).join(', ')}` : 'no year printed'}</span></li>`).join('')}</ul>
${kls.length ? `<p class="small">King lists: ${kls.map((l) => `<a href="/king-lists/#${esc(l.id)}">${esc(l.title)}</a>`).join('; ')}</p>` : ''}</section>`;
  }).join('');
  const dynPhrases = [];
  for (const { r, ents } of recs) for (const { e } of ents) if (/dynast/i.test(e.date || '')) dynPhrases.push({ r, e });
  const dynPhraseHtml = dynPhrases.length ? `<p class="small">Dynasty phrases he prints with no BC year: ${dynPhrases.map(({ r, e }) => `“${esc(e.date)}” (${link(r.id)}; ${esc(cite(e))})`).join('; ')}. They are not converted to years.</p>` : '';
  const counts = {
    datedRecords: datedRecs.size,
    datedEvents: [...datedRecs].filter((id) => byId[id]?.type === 'event').length,
    datedPeople: [...datedRecs].filter((id) => byId[id]?.type === 'person').length,
    items: list.length,
    undated: undated.length,
    dynasties: dynOrder.length,
  };
  dosPageCounts = counts;
  const body = `<nav aria-label="Breadcrumb" class="crumbs"><ol><li><a href="/">Timeline</a></li><li><a href="/chronologies/">Chronologies</a></li><li aria-current="page">Dynasty of Slaves</li></ol></nav>
<article id="dos-page">
<h1>Dynasty of Slaves</h1>
<section class="card conv-dating" data-group="conventional" aria-labelledby="dos-intro-h">
<h2 id="dos-intro-h">${esc(convGroup?.name || 'Conventional dating')} <span class="conv-label">display only</span></h2>
<p class="conv-note">${esc(convGroup?.note || '')}</p>
<p>The people, events, and dynasties named in BLK SHP Scott, <i>${esc(src?.title || 'Dynasty of Slaves')}</i> (BLK SHP Publishing, 2026), in the order of the years he prints. BLK SHP Scott is the pen name of Scott Magdalein. ${src?.url ? ext(src.url, 'Public listing') : ''}</p>
<p class="small">This page shows his order only. Each record keeps its place on the main timeline. Where his year differs from the site's sort year, both are shown. Citations are chapter and section; the edition has no page numbers. <a href="/chronologies/#${DOS}">About this chronology</a></p>
<p class="small muted">${counts.datedEvents} events and ${counts.datedPeople} people with a year he prints (${counts.items} dated entries), ${counts.undated} named with no year printed, ${counts.dynasties} dynasties.</p>
<p class="small"><a href="${DOS_WINDOW}">Full-window timeline of the dates he prints</a></p>
<nav aria-label="On this page"><ul class="chip-list"><li><a href="#dos-timeline">Timeline</a></li><li><a href="#dos-dynasties">Dynasties</a></li><li><a href="#dos-undated">Named, no year printed</a></li></ul></nav>
</section>
<section class="card" id="dos-timeline" aria-labelledby="dos-timeline-h"><h2 id="dos-timeline-h">His years, earliest first</h2>
<ol class="dos-tl">${byYear.map((g) => `<li class="dos-year" data-year="${g.y}"><h3 class="dos-year-label">${esc(g.label)}</h3><ul class="dos-items">${g.items.map(itemHtml).join('')}</ul></li>`).join('')}</ol>
</section>
<section class="card" id="dos-dynasties" aria-labelledby="dos-dyn-h"><h2 id="dos-dyn-h">Dynasties</h2>
<p class="small muted">Grouped by the dynasty the site already records for each person (from the CFAH king lists). No dynasty is given a year here.</p>
${dynHtml}${dynPhraseHtml}</section>
<section class="card" id="dos-undated" aria-labelledby="dos-undated-h"><h2 id="dos-undated-h">Named, no year printed</h2>
<p class="small muted">Named in the book with no BC year. A century or a span he gives is shown as printed and is not converted.</p>
<ul class="dos-undated">${undatedHtml}</ul></section>
</article>`;
  out('chronologies/dynasty-of-slaves/index.html', page({ title: 'Dynasty of Slaves', desc: "BLK SHP Scott's Dynasty of Slaves (2026): people, events, and dynasties in the order of his printed years. Conventional dating, display only.", body, path: DOS_PAGE, type: 'Chronology' }));
}

// Full-window Dynasty of Slaves timeline. His printed dates only. No site header.
// Display only: it reads rows and the records, and writes nothing.
{
  const model = dosWindowModel();
  const dosRef = (target) => {
    const id = String(target).replace(/:(birth|reign|death|translated|lifespan)$/, '');
    const r = byId[id];
    if (!r) throw new Error(`Dynasty of Slaves window: no record ${id}`);
    return { id, name: displaySpelling(r.title), type: r.type === 'event' ? 'event' : 'person', href: urlOf(r) };
  };
  const marks = model.marks.map((m) => ({ ...dosRef(m.target), kind: m.kind, year: m.year, start: m.start, end: m.end, phrases: m.phrases, cites: m.cites, reported: !!m.reported, note: m.note || '' }));
  const off = model.off.map((o) => ({ who: o.targets.map(dosRef), phrases: o.phrases, cites: o.cites, why: o.why }));
  const kindWord = (t) => (t === 'event' ? 'event' : 'person');
  const axisItems = marks.map((m) => `<li><a href="${esc(m.href)}">${esc(m.name)}</a> <span class="ph">${kindWord(m.type)}</span> <span class="ph">${esc(m.phrases.join(' · '))}</span>${m.kind === 'century' ? ' <span class="ph">century</span>' : ''}${m.reported ? ' <span class="ph">reported, not his date</span>' : ''}<span class="cite">${esc(m.cites.join('; '))}</span>${m.note ? `<span class="why">${esc(m.note)}</span>` : ''}</li>`).join('');
  const offItems = off.map((o) => `<li>${o.who.map((w) => `<a href="${esc(w.href)}">${esc(w.name)}</a> <span class="ph">${kindWord(w.type)}</span>`).join('; ')} <span class="ph">${esc(o.phrases.join(' · '))}</span><span class="cite">${esc(o.cites.join('; '))}</span><span class="why">${esc(o.why)}</span></li>`).join('');
  const payload = { marks, off };
  const body = `<a class="skip" href="#stage">Skip to the timeline</a>
<header class="topbar">
  <a class="back" href="${DOS_TIMELINE}"><span class="material-icons" aria-hidden="true">chevron_left</span><span>Back to site</span></a>
  <div class="title">
    <h1>Dynasty of Slaves</h1>
    <p class="sub">Dates as printed by BLK SHP Scott</p>
    <p class="readout" id="readout" aria-live="polite"></p>
  </div>
  <div class="controls">
    <div class="sizes" role="group" aria-label="Text and line size">
      <span class="size-label" aria-hidden="true">Size</span>
      <button type="button" id="size-down" aria-label="Smaller text and thinner lines"><span class="material-icons" aria-hidden="true">text_decrease</span></button>
      <button type="button" id="size-up" aria-label="Larger text and thicker lines"><span class="material-icons" aria-hidden="true">text_increase</span></button>
    </div>
    <div class="zooms" role="group" aria-label="Zoom">
      <button type="button" id="zoom-out" aria-label="Zoom out"><span class="material-icons" aria-hidden="true">zoom_out</span></button>
      <button type="button" id="zoom-in" aria-label="Zoom in"><span class="material-icons" aria-hidden="true">zoom_in</span></button>
      <button type="button" id="zoom-fit" aria-label="Fit all dates" title="Fit all dates"><span class="material-icons" aria-hidden="true">fit_screen</span></button>
    </div>
  </div>
</header>
<p class="visually-hidden">The dates are the years, ranges, and centuries printed in the book. Scroll or drag to move along the axis. Pinch, or use the zoom buttons, to zoom. Arrow keys pan when focus is not on a link. A dashed mark is a date he reports and does not adopt.</p>
<div class="stage" id="stage" tabindex="0" aria-label="Timeline of dates printed in Dynasty of Slaves">
  <div class="world" id="world">
    <svg id="svg" aria-hidden="true"></svg>
    <div class="tags" id="tags"></div>
  </div>
</div>
<div class="dock">
  <details id="off-panel">
    <summary>Dates printed without a BC year</summary>
    <ul>${offItems}</ul>
  </details>
  <p class="legend"><i class="person" aria-hidden="true"></i>person <i class="event" aria-hidden="true"></i>event <i class="reported" aria-hidden="true"></i>reported, not his date</p>
  <details id="list-panel">
    <summary>Dates on the axis, earliest first</summary>
    <ol>${axisItems}</ol>
  </details>
</div>
${jsonScript('dos-data', payload)}
<noscript><p>The movable timeline needs JavaScript. The date lists above are the same dates.</p></noscript>`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Dynasty of Slaves · Ancient History Timeline</title>
<meta name="description" content="Every date printed in BLK SHP Scott, Dynasty of Slaves (2026), on one movable timeline. Conventional dating, display only.">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#14120f">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons&display=block">
<link rel="stylesheet" href="/assets/dos-window.css">
</head>
<body data-pagefind-ignore>
${body}
<script src="/assets/dos-window.js" defer></script>
</body>
</html>`;
  out('chronologies/dynasty-of-slaves/timeline/index.html', html);
}

// Gallery
{
  const groups = [...new Set(charts.map((c) => c.paper))];
  const nThumb = charts.filter((c) => c.thumbnail).length;
  const body = `<h1>CFAH charts and figures</h1>
<section class="card"><p>${charts.length} figures from the <i>Chronological Framework of Ancient History</i> papers by Griffith &amp; White. ${nThumb} are published in <i>Answers Research Journal</i> and shown as lazy-loaded thumbnails served by ARJ. The other ${charts.length - nThumb} are files in the CFAH OSF project. OSF serves them only as downloads, so they appear as text cards. No image is copied to this site; every card links to the original image and to its paper. The figures remain © their authors and publishers.</p>
<p>Bible illustrations: <a href="/illustrations/dore/">Gustave Doré, 1866</a> (${doreDoc.illustrations.length} plates, linked on the records they depict).</p>
<nav aria-label="Papers"><ul class="chip-list">${groups.map((g) => `<li><a href="#paper-${esc(g.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}">${esc(g)}</a></li>`).join('')}</ul></nav></section>
${groups.map((g) => `<section aria-labelledby="paper-${esc(g.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}"><h2 id="paper-${esc(g.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}">${esc(g)} <span class="muted small">(${charts.filter((c) => c.paper === g).length})</span></h2>
<ul class="chart-grid">${charts.filter((c) => c.paper === g).map((c) => chartCard(c, 'h3')).join('')}</ul></section>`).join('\n')}`;
  out('gallery/index.html', page({ title: 'CFAH charts', desc: `Gallery of ${charts.length} CFAH charts and figures, linked to their papers.`, body, path: '/gallery/', type: 'Chart' }));
}

// Gustave Doré, 1866: every canonical plate, in file order. Apocrypha (x suffix) are not listed.
{
  const plates = [...doreDoc.illustrations].sort((a, b) => a.number - b.number);
  const item = (il) => {
    const urls = doreUrls(il.file);
    const ref = il.scripture_ref ? osis(il.scripture_ref) : null;
    const ids = doreIds(il).filter((r) => byId[r]);
    const fileNo = `${String(il.number).padStart(3, '0')}${il.suffix || ''}`;
    return `<li class="dore-index-item" id="dore-${fileNo}">
<a class="dore-index-thumb" href="${esc(il.details_url)}" rel="noopener" target="_blank">${hasThumb(il)
  ? `<img class="dore-index-img" src="${doreThumbPublicPath(il.number)}" width="${il.thumb_width}" height="${il.thumb_height}" style="aspect-ratio: ${il.thumb_width} / ${il.thumb_height}" loading="lazy" decoding="async" alt="Gustave Doré, ${esc(il.title)} (wood engraving, 1866)">`
  : `<span class="dore-frame dore-index-remote" style="aspect-ratio: ${il.original_width} / ${il.original_height}" aria-busy="true"><span class="dore-loading" role="status"><span class="dore-spinner" aria-hidden="true"></span><span class="visually-hidden">Loading illustration</span></span><img class="dore-img" src="${esc(urls.thumb)}" width="${THUMB_W}" height="${Math.round(THUMB_W * il.original_height / il.original_width)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fallback-src="${esc(urls.thumb_v3)}" alt="Gustave Doré, ${esc(il.title)} (wood engraving, 1866)"><span class="dore-index-fallback small" aria-hidden="true">${fileNo}<br>Archive.org</span></span>`}<span class="visually-hidden"> (opens on Archive.org in a new tab)</span></a>
<div class="dore-index-body"><h2><span class="muted">${fileNo}</span> ${esc(il.title)}</h2>
<p class="small">${ref ? `Scene: ${ext(ref.href, esc(ref.text))}` : '<span class="muted">—</span>'}</p>
<p class="small">${ids.length ? `Records: ${ids.map(link).join(', ')}` : '<span class="muted">No matching record</span>'}</p>
</div></li>`;
  };
  const body = `<h1>Gustave Doré, 1866</h1>
<section class="card"><p>${plates.length} Bible illustrations from the Internet Archive item <a href="https://archive.org/details/gustavedore" rel="noopener">gustavedore</a>. The 21 Apocrypha files, whose number has an x after it, are not listed. Titles and numbers are the Archive.org file names, not Doré's 1866 plate numbers. A Scripture link is given only where the title names one passage. It is identified from the title, not printed on the plate. A person is linked only when that plate draws the person. An event is linked when the plate draws that event, or when the file title names that event. Most small images on this page are thumbnails stored on this site, derived from the Archive.org item gustavedore (Gustave Doré, 1866), public domain; the rest load from the Archive.org IIIF Image API until their thumbnails are made. Each links to the full image on Archive.org.</p></section>
<ol class="dore-index">${plates.map(item).join('\n')}</ol>`;
  out('illustrations/dore/index.html', page({
    title: 'Gustave Doré, 1866',
    desc: `${plates.length} Gustave Doré Bible illustrations (1866), with the records they depict.`,
    body,
    path: '/illustrations/dore/',
    // dore.js only for the IIIF fallback images of plates still waiting for a local thumbnail.
    scripts: plates.some((il) => !hasThumb(il)) ? '<script src="/assets/dore.js" defer></script>' : '',
  }));
}

// King lists (CFAH pass, phase 3)
if (kingDoc.lists.length) {
  const rowCell = (e) => [e.person ? link(e.person) : '', e.event ? link(e.event) : ''].filter(Boolean).join(' · ') || `<span class="muted">No record${e.note ? `: ${esc(e.note)}` : ''}</span>`;
  const chips = (ls) => `<ul class="chip-list">${ls.map((l) => `<li><a href="#${esc(l.id)}">${esc(l.title)}</a></li>`).join('')}</ul>`;
  const arjLists = kingDoc.lists.filter((l) => !l.preprint); const osfLists = kingDoc.lists.filter((l) => l.preprint);
  const isLen = (l) => l.entries.some((e) => e.lengths) && !l.entries.some((e) => e.dates);
  const body = `<h1>King lists and dynasty tables (CFAH)</h1>
<section class="card"><p>${esc(kingDoc.note || '')}</p><nav aria-label="King lists"><h2 class="h3">From the published papers (Answers Research Journal)</h2>${chips(arjLists)}${osfLists.length ? `<h2 class="h3">From the OSF preprints (per-king tables)</h2><p class="small muted">These tables come from preprints in the CFAH OSF project that are not peer reviewed in Answers Research Journal. Rows with BC dates printed in the table link to person records, where the dates are shown for display only (they never change the sort order). Rows giving only regnal lengths are listed here without person records; no BC year is computed from a length.</p>${chips(osfLists)}` : ''}</nav></section>
${kingDoc.lists.map((l) => `<section class="card" id="${esc(l.id)}" aria-labelledby="${esc(l.id)}-h"><h2 id="${esc(l.id)}-h">${esc(l.title)}${l.preprint ? ' <span class="tag tag-preprint" title="OSF preprint: not peer-reviewed in Answers Research Journal">OSF preprint</span>' : ''}</h2><p class="small muted">${esc(l.region)} · ${esc(l.citation_short)}${sourceById[l.source] ? ` · ${ext(sourceById[l.source].url, esc(sourceById[l.source].title))}` : ''}</p>
<div class="table-wrap"><table class="chron"><caption class="visually-hidden">${esc(l.title)}</caption><thead><tr><th scope="col">Ruler or dynasty</th><th scope="col">${isLen(l) ? 'Regnal lengths as printed' : 'Dates as printed'}</th><th scope="col">Records</th></tr></thead><tbody>${l.entries.map((e) => `<tr><th scope="row">${esc(e.name)}</th><td>${e.dates ? esc(e.dates) : e.lengths ? esc(e.lengths) : e.details ? `<span class="muted">No BC date.</span> ${esc(e.details)}` : '<span class="muted">No BC date</span>'}${e.ap ? ` <span class="tag tag-ap">${esc(e.ap)}</span>` : ''}</td><td>${rowCell(e)}</td></tr>`).join('')}</tbody></table></div>
${l.unrecorded_reason ? `<p class="small muted">${esc(l.unrecorded_reason)}</p>` : ''}</section>`).join('\n')}
${kingDoc.not_recorded?.length ? `<section class="card"><h2>Lists not stored</h2><ul>${kingDoc.not_recorded.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}`;
  out('king-lists/index.html', page({ title: 'King lists', desc: 'CFAH king lists and dynasty tables, linked to rulers and events.', body, path: '/king-lists/', type: 'Chronology' }));
}

// About
out('about/index.html', page({ title: 'About', path: '/about/', pagefind: false, body: `<h1>About this portal</h1>
<section class="card"><p class="bu-ignore">This portal presents ancient history within a Young-Earth Creation framework, with the Bible as the infallible standard (Masoretic Text, no gaps in Genesis 5 and 11). The master timeline is weighted and sorted by the <i>Chronological Framework of Ancient History</i> (CFAH) by Kenneth C. Griffith and Darrell K. White, published in <i>Answers Research Journal</i>. Other chronologies are displayed alongside without changing the sort order.</p>
<p>Every date is entered only from a source that was read, with a citation. Where a chronology has not yet been checked the record says so instead of guessing.</p>
<p>A reference written in the page, such as John 3:16, opens the Berean Standard Bible beside the sentence. Scripture links still open the Berean Literal Bible on BibleHub.</p></section>
<section class="card"><h2>Credits &amp; licences</h2><ul class="links">
<li>Place identifications and coordinates: ${ext('https://www.openbible.info/geo/', 'OpenBible.info')}, licensed ${ext('https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0')}.</li>
<li>Base map tiles: © ${ext('https://www.openstreetmap.org/copyright', 'OpenStreetMap')} contributors (ODbL), served under the OSM tile usage policy.</li>
<li>Historic maps: ${ext('https://www.loc.gov/maps/', 'Library of Congress Geography and Map Division')}; thumbnails are loaded from tile.loc.gov.</li>
<li>CFAH papers (© Answers in Genesis) and Floyd Nolen Jones materials are copyrighted: they are cited and linked, never reproduced.</li>
<li>Software: vis-timeline (Apache-2.0/MIT), ${ext('https://github.com/donatso/family-chart', 'family-chart')} (MIT) with D3 (ISC), Leaflet (BSD-2-Clause), Pagefind (MIT), ${ext('https://github.com/bibleup/bibleup', 'BibleUp')} (MIT).</li>
<li>Scripture links open the Berean Literal Bible on BibleHub (chapter page, at the first verse of the reference).</li>
<li>Reference popovers show the Berean Standard Bible from the ${ext('https://bible.helloao.org/', 'Free Use Bible API')}, under the terms at ${ext('https://berean.bible/', 'berean.bible')}. The Amundson Interpretive Version is requested from ${ext('https://aivbible.kevinamundson.me', 'aivbible.kevinamundson.me')} and is not the standard text.</li>
<li>Hebrew, Aramaic and Greek spellings of biblical names: ${ext('https://github.com/STEPBible/STEPBible-Data', 'STEPBible TIPNR')}, ${ext('https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0')}. The name file itself is not copied here.</li></ul></section>` }));

// Search
out('search/index.html', page({ title: 'Search', path: '/search/', pagefind: false,
  extraHead: '<link rel="stylesheet" href="/pagefind/pagefind-ui.css">',
  body: `<h1>Search</h1><div id="search" class="card"></div><noscript><p>Search needs JavaScript.</p></noscript>`,
  scripts: '<script src="/pagefind/pagefind-ui.js" defer></script><script src="/assets/search.js" defer></script>' }));

// 404 + Cloudflare Pages headers
out('404.html', page({ title: 'Not found', path: '', pagefind: false, body: '<h1>Page not found</h1><p><a href="/">Back to the timeline</a></p>' }));
// Cache-busting: every /assets/... URL in the HTML gets ?v=<content hash>, so a browser can never pair new HTML
// with an old cached app.js/styles.css (Cloudflare served them with a 4-hour browser TTL). Versioned assets are then
// safe to cache for a year; HTML stays max-age=0 (Pages default); Pagefind entry files are revalidated.
{
  const { createHash } = await import('node:crypto');
  const hashes = new Map();
  const ver = (rel) => {
    if (!hashes.has(rel)) { const f = join(DIST, rel); hashes.set(rel, existsSync(f) ? createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 10) : null); }
    return hashes.get(rel);
  };
  const walkHtml = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkHtml(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []));
  for (const f of walkHtml(DIST)) {
    const html = readFileSync(f, 'utf8');
    const outHtml = html.replace(/(href|src)="\/(assets\/[^"?#]+)"/g, (m, attr, rel) => { const h = ver(rel); return h ? `${attr}="/${rel}?v=${h}"` : m; });
    if (outHtml !== html) writeFileSync(f, outHtml);
  }
}
writeFileSync(join(DIST, '_headers'), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/pagefind/*\n  Cache-Control: public, max-age=0, must-revalidate\n/img/dore/thumbs/*\n  Cache-Control: public, max-age=604800\n/chronologies/raleigh-chronological-table/*.csv\n  Content-Type: text/csv; charset=utf-8\n/chronologies/raleigh-chronological-table/*.md\n  Content-Type: text/markdown; charset=utf-8\n/chronologies/raleigh-chronological-table/*.xls\n  Content-Type: application/vnd.ms-excel\n/downloads/raleigh-modern/*.md\n  Content-Type: text/markdown; charset=utf-8\n/downloads/raleigh-modern/*.epub\n  Content-Type: application/epub+zip\n/downloads/raleigh-modern/*.docx\n  Content-Type: application/vnd.openxmlformats-officedocument.wordprocessingml.document\n/downloads/raleigh-modern/*.pdf\n  Content-Type: application/pdf\n/downloads/raleigh-modern/*.xml\n  Content-Type: application/xml; charset=utf-8\n/downloads/jordan-books/*.md\n  Content-Type: text/markdown; charset=utf-8\n/downloads/biblical-chronology/*.md\n  Content-Type: text/markdown; charset=utf-8\n`);
const redirectBody = `${redirectLines(events).join('\n')}\n`;
if (!redirectsFileHasSennacherib(redirectBody)) {
  console.error('build: _redirects is missing the Sennacherib 301');
  process.exit(1);
}
writeFileSync(join(DIST, '_redirects'), redirectBody);

mkdirSync(join(DIST, 'data'), { recursive: true });
writeFileSync(join(DIST, 'data', 'person-timelines.json'), JSON.stringify(Object.fromEntries(Object.entries(personTimelines).map(([k, t]) => [k, t.none ? { none: true, notes: t.notes, standby: 0, standbyOwn: false } : { window: [t.start, t.stop], birthTier: t.birth?.tier || null, endTier: t.end?.tier || null, endKind: t.endKind, life: t.life ? { start: t.life.y, end: t.life.yEnd, label: t.life.label } : null, own: t.ownCount, context: t.ctxCount, standby: t.standbyCount, standbyOwn: !!t.standbyOwn, notes: t.notes, ownUndated: t.ownUndated.map((e) => e.id) }])), null, 1));
const n = events.length + people.length + locations.length + maps.length;
console.log(`Built ${n} record pages (${events.length} events, ${people.length} people, ${locations.length} places, ${maps.length} maps), ${raleighFullCount} Raleigh full-text pages + home, browse, chronologies, Raleigh chronological table, gallery (${charts.length} CFAH charts), about, search, 404 → ${DIST}`);
