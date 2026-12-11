// Full-window timeline for Dynasty of Slaves. Display only.
// Dates are the printed phrases in rows.mjs, plus printed dates the book has
// that rows.mjs does not store. Nothing here is converted into a BC year.
// Regnal years, intervals, dynasty spans, and durations stay off the axis.
import { rows } from './rows.mjs';

const WORD_CENTURY = {
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10,
  eleventh: 11, twelfth: 12, thirteenth: 13, fourteenth: 14, fifteenth: 15, sixteenth: 16, seventeenth: 17,
  eighteenth: 18, nineteenth: 19, twentieth: 20,
};

export function isCenturyPhrase(date) {
  return /\d+(?:st|nd|rd|th)[\s-]*century|\b(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth)\s+century|\b300s\b/i.test(date);
}

// The century the phrase names. 13th century BC is 1300–1201 BC.
// "in the 300s BC" is the years numbered in the 300s, 399–300 BC, not a single year.
export function centuryBounds(date) {
  const num = date.match(/(\d+)(?:st|nd|rd|th)[\s-]*century/i);
  if (num) {
    const n = Number(num[1]);
    return { start: n * 100, end: (n - 1) * 100 + 1 };
  }
  const word = date.match(/\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth)\s+century/i);
  if (word) {
    const n = WORD_CENTURY[word[1].toLowerCase()];
    return { start: n * 100, end: (n - 1) * 100 + 1 };
  }
  if (/\b300s\b/i.test(date)) return { start: 399, end: 300 };
  return null;
}

function cite(ch, sec) {
  return `${ch}, ${sec}`;
}

function recordId(target) {
  return String(target).replace(/:(birth|reign|death|translated|lifespan)$/, '');
}

function bcPair(y, yEnd) {
  let start = -y;
  let end = -yEnd;
  if (start < end) [start, end] = [end, start];
  return { start, end };
}

const REPORTED_NOTE = {
  'around 1250 BC': 'A late-date Exodus he reports and does not adopt.',
  'around 1210 BC': 'Where he says Joshua would arrive if the Exodus were 1250 BC. He reports this and does not adopt it.',
  '13th century BC': 'The century of the late-date theory he reports and does not adopt.',
};

function reportedFor(date) {
  return date === 'around 1250 BC' || date === 'around 1210 BC' || date === '13th century BC';
}

function groupKey(atom) {
  if (atom.kind === 'point') return `${atom.target}|point|${atom.year}|${atom.reported ? 1 : 0}`;
  const phrase = atom.phrase === '13th-century date' || atom.phrase === '13th century' ? '13th century BC' : atom.phrase;
  return `${atom.target}|${atom.kind}|${atom.start}|${atom.end}|${phrase}|${atom.reported ? 1 : 0}`;
}

function pushUnique(list, value) {
  if (!list.includes(value)) list.push(value);
}

// Off-axis statements. Rows with no BC year and no century span, then printed
// intervals and durations the book has that rows.mjs does not store.
function offStatements() {
  const fromRows = [];
  for (const row of rows) {
    if (row.kind !== 'dated' || row.y != null || isCenturyPhrase(row.date)) continue;
    fromRows.push(row);
  }
  const byPhrase = new Map();
  for (const row of fromRows) {
    const key = row.date;
    if (!byPhrase.has(key)) byPhrase.set(key, { phrases: [row.date], targets: [], cites: [], why: offWhy(row), inRows: true });
    const g = byPhrase.get(key);
    for (const t of row.targets) pushUnique(g.targets, t);
    pushUnique(g.cites, cite(row.ch, row.sec));
  }
  const year9 = byPhrase.get('Year 9');
  if (year9) pushUnique(year9.cites, cite('Epilogue', 'The Year 9 Foreclosure'));
  const fourHundred = byPhrase.get('four hundred years');
  if (fourHundred) pushUnique(fourHundred.cites, cite('Chapter 6', 'They became the “Keeper Class.”'));
  const y215 = byPhrase.get('roughly 215 years');
  if (y215) {
    pushUnique(y215.phrases, '215 years');
    pushUnique(y215.cites, cite('Chapter 8', 'The Blackout: Ra and the Death of the Firstborn'));
    pushUnique(y215.cites, cite('Chapter 8', 'The Spoiling: The Great Transfer of Wealth'));
    pushUnique(y215.cites, cite('Epilogue', 'The Argument from Silence'));
    pushUnique(y215.cites, cite('Epilogue', 'Final Word: The God of the Fire'));
  }
  const y480 = byPhrase.get('480 years');
  if (y480) {
    pushUnique(y480.phrases, '480-year interval');
    pushUnique(y480.cites, cite('Appendix', 'The Biblical Record'));
  }

  const extra = [
    {
      phrases: ['two hundred years'],
      targets: ['exodus'],
      cites: [cite('Introduction', 'Establishing the Anchor Date')],
      why: 'The jump he counts from the 13th-century late date back to 1446 BC. Not a BC year. rows.mjs notes it and does not store it.',
      inRows: false,
    },
    {
      phrases: ['four centuries'],
      targets: ['exodus', 'abraham-enters-canaan'],
      cites: [cite('Introduction', 'Establishing the Anchor Date')],
      why: 'Counted back from 1446 BC to the arrival. Not converted. He prints 1876 BC. Not in rows.mjs.',
      inRows: false,
    },
    {
      phrases: ['forty years'],
      targets: ['moses-flees-to-midian', 'exodus'],
      cites: [cite('Chapter 5', 'The “Great Overseer of Soldiers.”')],
      why: 'He says 1486 BC is exactly forty years before the Exodus. The interval is not placed on the axis. rows.mjs notes it and does not store it.',
      inRows: false,
    },
    {
      phrases: ['four or five years'],
      targets: ['amenmose:reign'],
      cites: [cite('Chapter 5', 'When the Prince Disappears')],
      why: 'He places the disappearance four or five years before the father’s death. Not a BC year. rows.mjs notes it and does not store it.',
      inRows: false,
    },
    {
      phrases: ['roughly half a century'],
      targets: ['amenhotep-iii:reign', 'exodus'],
      cites: [cite('Chapter 6', 'They became the “Keeper Class.”')],
      why: 'He says the Soleb temple falls about this long after the Exodus. Not a BC year. The year around 1400 BC is on the axis. rows.mjs notes it and does not store it.',
      inRows: false,
    },
    {
      phrases: ['two hundred years'],
      targets: ['exodus'],
      cites: [cite('Chapter 7', 'A Great Slumber Interrupted'), cite('Epilogue', 'The Breath of God')],
      why: 'A round figure for the sojourn and the silence, beside roughly 215 years. Not a separate BC year. Not in rows.mjs.',
      inRows: false,
    },
    {
      phrases: ['first-century'],
      targets: ['josephus:reign'],
      cites: [cite('Chapter 5', 'Moses in History’s Eyes')],
      why: 'He calls Josephus a first-century historian. That is not a BC year, so it is not placed on the axis. rows.mjs records Josephus with no year.',
      inRows: false,
    },
    {
      phrases: ['for over a century'],
      targets: ['hyksos-rule-in-egypt'],
      cites: [cite('Chapter 2', 'What Happened After Joseph?')],
      why: 'A duration of the cold peace he describes between north and south. Not a BC year. Not in rows.mjs.',
      inRows: false,
    },
    {
      phrases: ['for a century'],
      targets: ['hyksos-rule-in-egypt'],
      cites: [cite('Chapter 3', 'War for the Nile')],
      why: 'He says the Theban princes had waited this long. A duration, distinct from the century he gives Bnon, and not a BC year. Not in rows.mjs.',
      inRows: false,
    },
    {
      phrases: ['for a hundred years'],
      targets: ['ahmose-i:reign', 'hyksos-rule-in-egypt'],
      cites: [cite('Chapter 3', 'Closing Off Any Hope of Escape')],
      why: 'He says Avaris had stood against that family this long. Not a BC year. Not in rows.mjs.',
      inRows: false,
    },
    {
      phrases: ['the next century'],
      targets: ['ahmose-i:reign'],
      cites: [cite('Chapter 3', 'Closing Off Any Hope of Escape')],
      why: 'He says the decree defined the next century of the story. Not a numbered century and not a BC year. Not in rows.mjs.',
      inRows: false,
    },
    {
      phrases: ['a century of humiliation'],
      targets: ['hyksos-rule-in-egypt'],
      cites: [cite('Chapter 4', 'Rescued from the Nile')],
      why: 'A duration he gives for the memory of Hyksos rule. Not a BC year. Not in rows.mjs.',
      inRows: false,
    },
  ];
  return [...byPhrase.values(), ...extra];
}

function offWhy(row) {
  if (/^Year \d+$/i.test(row.date)) return 'A regnal year. He does not print a BC year for it.';
  if (/dynast/i.test(row.date)) return 'A dynasty span, not a BC year.';
  if (/century/i.test(row.date)) return 'A duration, not a numbered century and not a BC year.';
  return 'An interval or duration he prints. Not placed on the axis, and not converted to a BC year.';
}

export function dosWindowModel() {
  const atoms = [];
  for (const row of rows) {
    if (row.kind !== 'dated') continue;
    const c = cite(row.ch, row.sec);
    if (isCenturyPhrase(row.date)) {
      const b = centuryBounds(row.date);
      if (!b) throw new Error(`No century span for ${row.date}`);
      for (const target of row.targets) {
        atoms.push({
          target, kind: 'century', start: b.start, end: b.end, phrase: row.date, cite: c,
          reported: reportedFor(row.date), note: REPORTED_NOTE[row.date] || '',
        });
      }
      continue;
    }
    if (row.y != null && row.yEnd != null) {
      const { start, end } = bcPair(row.y, row.yEnd);
      for (const target of row.targets) {
        atoms.push({
          target, kind: 'range', start, end, phrase: row.date, cite: c, reported: false, note: '',
        });
      }
      continue;
    }
    if (row.y != null) {
      for (const target of row.targets) {
        atoms.push({
          target, kind: 'point', year: -row.y, phrase: row.date, cite: c,
          reported: reportedFor(row.date), note: REPORTED_NOTE[row.date] || '',
        });
      }
    }
  }

  // Printed wordings and sections rows.mjs folds into one stored phrase.
  const thirteenth = (phrase, ch, sec) => {
    atoms.push({
      target: 'exodus', kind: 'century', start: 1300, end: 1201, phrase, cite: cite(ch, sec),
      reported: true, note: REPORTED_NOTE['13th century BC'],
    });
  };
  thirteenth('13th century', 'Introduction', 'Their Timeline Was Broken');
  thirteenth('13th century BC', 'Introduction', 'Establishing the Anchor Date');
  thirteenth('13th-century date', 'Appendix', 'Egyptian Inscriptions & Papyri');

  // The Nile stopping, printed in From Slave to King. rows.mjs stores the later
  // phrase "mid-17th century BC" and does not list this wording.
  for (const target of ['hyksos-rule-in-egypt', 'joseph:reign']) {
    atoms.push({
      target, kind: 'century', start: 1700, end: 1601, phrase: 'in the 17th century BC',
      cite: cite('Chapter 2', 'From Slave to King'), reported: false,
      note: 'He says the Nile stopped in this century. A century span, not a single year.',
    });
  }
  // He says the Merneptah stele shows Israel already established by then.
  atoms.push({
    target: 'merneptah:reign', kind: 'century', start: 1300, end: 1201, phrase: 'late 13th century',
    cite: cite('Appendix', 'Egyptian Inscriptions & Papyri'), reported: false,
    note: 'He says the Merneptah stele shows Israel already established in Canaan by then. A century span, not a single year.',
  });

  const grouped = new Map();
  for (const atom of atoms) {
    const key = groupKey(atom);
    if (!grouped.has(key)) {
      grouped.set(key, {
        target: atom.target,
        recordId: recordId(atom.target),
        kind: atom.kind,
        year: atom.year ?? null,
        start: atom.kind === 'point' ? atom.year : atom.start,
        end: atom.kind === 'point' ? atom.year : atom.end,
        phrases: [],
        cites: [],
        reported: atom.reported,
        note: atom.note || '',
      });
    }
    const g = grouped.get(key);
    pushUnique(g.phrases, atom.phrase);
    pushUnique(g.cites, atom.cite);
    if (!g.note && atom.note) g.note = atom.note;
  }

  const marks = [...grouped.values()].sort((a, b) => b.start - a.start || a.end - b.end || a.recordId.localeCompare(b.recordId) || a.phrases[0].localeCompare(b.phrases[0]));
  const off = offStatements();
  return { marks, off };
}
