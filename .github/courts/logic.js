/* Reads the public pages of the Delhi district courts. The same code as in the Trust's Google script. */
/* ---------- the court list that corrects itself ----------
 * A video link belongs to a court, not to a judge. So when judges are transferred, the link stays
 * and only the name (and sometimes the room) changes. Every Delhi court shows its judges in a table
 * on its own website, and that table is read here every morning.
 *
 * Nothing is guessed. A change goes on the website only when the court is recognised for certain.
 * Everything else is left as it was and listed in an email for you to look at.
 */
var DISTRICTS = {
  'central': [ 'Central', 'https://centraldelhi.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec014110a1994471c595f7583ef1b74b/uploads/2026/12/2026120265.pdf' ],
  'west': [ 'West', 'https://westdelhi.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec01a2186aa7c086b46ad4e8bf81e2a3/uploads/2026/12/2026120130.pdf' ],
  'rouse': [ 'Rouse Avenue', 'https://centraldelhi.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec014110a1994471c595f7583ef1b74b/uploads/2026/12/2026120189.pdf' ],
  'newdelhi': [ 'New Delhi', 'https://newdelhi.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec0238ed162a0dbef7b3fe0f628aa08b/uploads/2026/12/2026122222.pdf' ],
  'north': [ 'North', 'https://northdelhi.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec0232b3ee0272954b956a7d1f86f76a/uploads/2026/10/2026102348.pdf' ],
  'northwest': [ 'North West', 'https://rohini.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec0277ee3bc58ce560b86c2b59363281/uploads/2026/11/2026112673.pdf' ],
  'southwest': [ 'South West', 'https://southwestdelhi.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec0298c39996bf1543e974747a2549b3/uploads/2026/12/2026122976.pdf' ],
  'south': [ 'South', 'https://southdelhi.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec02bd85282513da4089c441926e1975/uploads/2026/12/2026121621.pdf' ],
  'southeast': [ 'South East', 'https://southeastdelhi.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec0292a08bf918f44ccd961477be3002/uploads/2026/12/2026121649.pdf' ],
  'east': [ 'East', 'https://eastdelhi.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec020afa92fc0f8a9cf051bf2961b06a/uploads/2026/12/2026120717.pdf' ],
  'northeast': [ 'North East', 'https://northeast.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec021160453108d3e537255e9f7b931f/uploads/2026/10/2026100612.pdf' ],
  'shahdara': [ 'Shahdara', 'https://shahdara.dcourts.gov.in/list-of-judges/', 'https://cdnbbsr.s3waas.gov.in/s3ec02a41b3bb3e6b050b6c9067c67f663/uploads/2026/12/2026120269.pdf' ]
};
var LISTS = {
  central: 'https://centraldelhi.dcourts.gov.in/document-category/central-district-vc-links/', rouse: 'https://centraldelhi.dcourts.gov.in/document-category/rouse-avenue-district-court-vc-links/',
  west: 'https://westdelhi.dcourts.gov.in/document-category/vc-links/', newdelhi: 'https://newdelhi.dcourts.gov.in/document-category/vc-links/', north: 'https://northdelhi.dcourts.gov.in/document-category/vc-links/',
  northwest: 'https://rohini.dcourts.gov.in/document-category/vc-links/', southwest: 'https://southwestdelhi.dcourts.gov.in/document-category/vc-links/', south: 'https://southdelhi.dcourts.gov.in/document-category/vc-links/',
  southeast: 'https://southeastdelhi.dcourts.gov.in/document-category/vc-links/', east: 'https://eastdelhi.dcourts.gov.in/document-category/vc-links/', northeast: 'https://northeast.dcourts.gov.in/document-category/vc-links/', shahdara: 'https://shahdara.dcourts.gov.in/document-category/vc-links/'
};
var ROOT = { '': 'districtcourtdelhi.webex.com/meet/', j: 'districtcourtdelhi.webex.com/join/', r: 'districtcourtrohini.webex.com/meet/', rj: 'districtcourtrohini.webex.com/join/', w: 'districtcourtdwarka.webex.com/meet/' };
/* column numbers in the Court list tab */
var SHOW = 0, DIST = 1, COURT = 2, JUDGE = 3, ROOM = 4, LINK = 5, AS = 6, WHEN = 7, LINKWHEN = 8, MISS = 9, TYPE = 10;

/* You can also run this yourself at any time: choose "everyMorning" in the menu above and press Run. */
function everyMorning() {
  var lock = LockService.getScriptLock(); if (!lock.tryLock(1000)) return;
  try {
    var t = tab_('Court list'), all = t.getDataRange().getValues().slice(1).map(function (r) { return r.map(function (c) { return c instanceof Date ? iso_(c) : String(c); }); });
    var log = { changed: [], check: [], failed: [], links: [], matched: 0, first: !prop_('checked') }, before = JSON.stringify(all), pages = {};
    Object.keys(DISTRICTS).forEach(function (id) { var u = DISTRICTS[id][1]; (pages[u] = pages[u] || []).push(id); });
    Object.keys(pages).forEach(function (u) { judges_(u, pages[u], all, log); });
    Object.keys(LISTS).forEach(function (id) { links_(id, all, log); });
    onLeave_(); rosters_();
    if (JSON.stringify(all) !== before) t.getRange(2, 1, all.length, all[0].length).setNumberFormat('@').setValues(all);
    clear_(); report_(log, all.length); monday_(log);
  } finally { lock.releaseLock(); }
}

/* 1. judges and rooms */
function judges_(url, ids, all, log) {
  var live = readJudges_(url), names = ids.map(function (i) { return DISTRICTS[i][0]; }), was = +(prop_('rows ' + url) || 0), P = PropertiesService.getScriptProperties();
  /* a half-loaded page must never empty the list */
  if (live.length < 15 || live.length < was * 0.7) { var f = +(prop_('failed ' + url) || 0) + 1; P.setProperty('failed ' + url, String(f)); if (f === 1 && log.first || f === 3) log.failed.push(names.join(' and ')); return; }
  P.setProperty('failed ' + url, '0'); P.setProperty('rows ' + url, String(live.length));
  var known = all.filter(function (r) { return names.indexOf(r[DIST]) >= 0; });
  var res = pair_(known, live), today = today_(), first = !prop_('seen ' + url);
  known.forEach(function (r, i) {
    var L = res.pairs[i], label = r[DIST] + ', ' + r[COURT];
    if (!L) {
      if (!r[AS] || res.unsure[i]) return;               /* never matched, or two rows fit: leave alone */
      if (+r[MISS] >= 3) return; r[MISS] = String(+r[MISS] + 1);
      if (+r[MISS] === 3) log.changed.push(label + ': no longer on the court\'s list, so it is now hidden');
      return;
    }
    log.matched++; if (+r[MISS] >= 3) log.changed.push(label + ': back on the court\'s list'); r[MISS] = '0'; r[AS] = L.as; r[TYPE] = L.type;
    var a = r[JUDGE], b = L.judge, moved = L.room && roomKey_(L.room) && roomKey_(L.room) !== roomKey_(r[ROOM]);
    if (nameKey_(a) !== nameKey_(b) || moved) {
      var bits = [];
      if (nameKey_(a) !== nameKey_(b)) { bits.push((a || 'vacant') + ' to ' + (b || 'vacant')); r[JUDGE] = b; }
      if (moved) { bits.push('room ' + (r[ROOM] || 'not known') + ' to ' + L.room); r[ROOM] = L.room; }
      r[WHEN] = today; log.changed.push(label + ': ' + bits.join(', '));
    }
  });
  res.unsure.forEach(function (x, i) { if (x) log.check.push(known[i][DIST] + ', ' + known[i][COURT] + ': the court\'s page has two entries for it (' + x + ')'); });
  /* courts that were not there before */
  var seen = JSON.parse(prop_('seen ' + url) || '[]'), left = res.left.filter(function (L) { return !/reliev|reliving|secretary|mediation|attached|\bdjs\b|chairman|deputation|legal aid/i.test(L.as) && L.type; });
  if (!first) left.forEach(function (L) {
    if (seen.indexOf(L.as) >= 0) return;
    /* a second entry for a court we already have, often a new judge added before the old one is removed */
    var twin = known.filter(function (r) { return r[TYPE] === L.type; }); if (twin.length) { log.check.push(twin[0][DIST] + ', ' + twin[0][COURT] + ': the court\'s page also names ' + (L.judge || 'a vacant court') + (L.room ? ', room ' + L.room : '')); return; }
    var d = ids.length === 1 ? names[0] : /cbi|acb|coal|sec|labour|\bit\b/.test(L.type) ? DISTRICTS.rouse[0] : DISTRICTS.central[0];
    all.push(['Yes', d, tidy_(L.as), L.judge, L.room, '', L.as, today, '', '0', L.type]);
    log.changed.push(d + ', ' + tidy_(L.as) + ': new court, ' + (L.judge || 'vacant') + '. Its video link will follow when the court publishes it');
  });
  P.setProperty('seen ' + url, JSON.stringify(seen.concat(left.filter(function (L) { return first || !known.some(function (r) { return r[TYPE] === L.type; }); }).map(function (L) { return L.as; })).filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(-60)));
  var c = JSON.parse(prop_('checked') || '{}'); ids.forEach(function (i) { c[i] = today; }); P.setProperty('checked', JSON.stringify(c));
}
function readJudges_(url) {
  var out = [], seen = {}, pages = 1;
  for (var n = 1; n <= Math.min(Math.max(pages, 2), 8); n++) {
    var h = get_(n === 1 ? url : url + 'page/' + n + '/'); if (!h) break;
    var m = /Page\s*-?\s*\d+\s*of\s*(\d+)/i.exec(text_(h)); if (m) pages = +m[1];
    var fresh = 0;
    (h.match(/<table[\s\S]*?<\/table>/gi) || []).forEach(function (t) {
      var head = (t.match(/<th\b[\s\S]*?<\/th>/gi) || []).map(function (x) { return text_(x).toLowerCase(); });
      var at = function (w, d) { for (var i = 0; i < head.length; i++) if (head[i].indexOf(w) >= 0) return i; return d; }, N = at('name', 1), D = at('designation', 2), R = at('room', 3);
      (t.match(/<tr\b[\s\S]*?<\/tr>/gi) || []).forEach(function (row) {
        var c = (row.match(/<td\b[\s\S]*?(?=<td\b|<\/tr>)/gi) || []).map(text_); if (c.length <= D) return;
        var clean = function (i, w) { return latin_(c[i] || '').replace(new RegExp('^' + w + '\\s*:\\s*', 'i'), '').trim(); };
        var name = clean(N, 'Name'), as = clean(D, 'Designation'), room = clean(R, 'Room Number'), k = name + '|' + as + '|' + room;
        if (!name || !as || seen[k]) return; seen[k] = 1; fresh++;
        out.push({ judge: who_(name), as: as, room: room_(room), type: type_(as) });
      });
    });
    if (!fresh) break;
  }
  return out;
}
/* Which row on the court's page is which court on the website? */
function pair_(known, live) {
  var pairs = known.map(function () { return null; }), unsure = known.map(function () { return ''; }), used = live.map(function () { return false; });
  var types = {}; known.forEach(function (r, i) { var k = r[TYPE] || type_(r[COURT]); (types[k] = types[k] || []).push(i); });
  var take = function (i, j) { pairs[i] = live[j]; used[j] = true; };
  Object.keys(types).forEach(function (k) {
    if (!k) return;
    var K = types[k], L = live.map(function (x, j) { return j; }).filter(function (j) { return live[j].type === k; });
    var free = function () { return L.filter(function (j) { return !used[j]; }); }, rest = function () { return K.filter(function (i) { return !pairs[i]; }); };
    var by = function (f) { rest().forEach(function (i) { var m = free().filter(function (j) { return f(known[i], live[j]); }), back = m.length === 1 ? rest().filter(function (q) { return f(known[q], live[m[0]]); }) : []; if (m.length === 1 && back.length === 1) take(i, m[0]); }); };
    var name = function (r, l) { return r[JUDGE] && nameKey_(r[JUDGE]) === nameKey_(l.judge); }, room = function (r, l) { return roomKey_(r[ROOM]) && roomKey_(r[ROOM]) === roomKey_(l.room); };
    by(function (r, l) { return name(r, l) && room(r, l); }); by(room); by(name);
    if (rest().length === 1 && free().length === 1) take(rest()[0], free()[0]);
    rest().forEach(function (i) { if (free().length > 1) unsure[i] = free().map(function (j) { return (live[j].judge || 'vacant') + ', room ' + (live[j].room || 'not given'); }).join('; '); });
  });
  /* the court is there but its title was reworded: same judge in the same room */
  known.forEach(function (r, i) {
    if (pairs[i]) return;
    var m = live.map(function (x, j) { return j; }).filter(function (j) { return !used[j] && r[JUDGE] && nameKey_(r[JUDGE]) === nameKey_(live[j].judge) && roomKey_(r[ROOM]) && roomKey_(r[ROOM]) === roomKey_(live[j].room); });
    if (m.length === 1) { take(i, m[0]); unsure[i] = ''; }
  });
  return { pairs: pairs, unsure: unsure, left: live.filter(function (x, j) { return !used[j]; }) };
}

/* 3. judges on leave. Only the name and the dates are kept, never the reason. */
function site_(id) { return DISTRICTS[id][1].replace(/list-of-judges\/$/, ''); }
function day_(s) { var m = /(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{4})/.exec(latin_(s || '')); if (!m || +m[2] > 12 || +m[1] > 31) return ''; return m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2); }
function cells_(h) { return (h.match(/<tr\b[\s\S]*?<\/tr>/gi) || []).map(function (r) { return (r.match(/<td\b[\s\S]*?(?=<td\b|<\/tr>)/gi) || []); }); }
function pagesOf_(u, most, each) {
  var pages = 1, any = false;
  for (var n = 1; n <= Math.min(pages, most); n++) {
    var h = get_(n === 1 ? u : u + 'page/' + n + '/'); if (!h) break; any = true;
    var m = /Page\s*-?\s*\d+\s*of\s*(\d+)/i.exec(text_(h)); if (m) pages = +m[1];
    each(h);
  }
  return any;
}
function readLeave_(id) {
  var out = [], seen = {}, t = today_(), good = false;
  pagesOf_(site_(id) + 'judges-on-leave/', 4, function (h) {
    if (/judges on leave/i.test(text_(h))) good = true;
    (h.match(/<table[\s\S]*?<\/table>/gi) || []).forEach(function (tb) {
      var head = (tb.match(/<th\b[\s\S]*?<\/th>/gi) || []).map(function (x) { return text_(x).toLowerCase(); });
      var at = function (w, d) { for (var i = 0; i < head.length; i++) if (w.test(head[i])) return i; return d; }, N = at(/name|officer/, 1), A = at(/from/, 2), B = at(/till|upto|up to|\bto\b/, 3);
      cells_(tb).forEach(function (c) {
        if (c.length <= B) return; var a = day_(text_(c[A])), b = day_(text_(c[B])) || a, name = who_(text_(c[N]).replace(/^[a-z .]{3,40}:\s*/i, '')), k = name + a + b;
        if (!name || !a || b < a || b < t || seen[k]) return; seen[k] = 1; out.push([name, a, b]);
      });
    });
  });
  out.sort(function (x, y) { return x[1] < y[1] ? -1 : x[1] > y[1] ? 1 : 0; });
  /* two entries for one judge that meet or overlap become one */
  var one = [];
  out.forEach(function (x) { var y = one.filter(function (o) { return o[0] === x[0] && Date.parse(x[1]) <= Date.parse(o[2]) + 864e5; })[0]; if (!y) one.push(x); else if (x[2] > y[2]) y[2] = x[2]; });
  return good ? one.slice(0, 80) : null;
}
/* 4. the newest rosters: bail, duty, traffic, evening and vacation courts */
var ROSTER = /roster|bail|duty|vacation|evening court|link (judge|magistrate|court)|traffic court/i, NOT = /oath|staff|steno|driver|security|peon|reader|ahlmad|nazir|naib|holiday|tender|leave travel|parking|marathon|quotation|recruit|canteen|summer camp|yoga|training|children.?s? room|clearance certificate|occupancy|booking|duty roster of official|official deputed|notifications? regarding (summer|winter)/i, BAIL = /bail\s*(duty\s*)?roster|link\s*(bail\s*)?roster/i;
var MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
/* the last month a title speaks of, as 2027-01, so that a finished month can be left out */
function lastMonth_(title, d) {
  var last = '', re = /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[\s,\-.]*(?:of\s*)?(20\d\d)?/gi, m;
  while ((m = re.exec(title))) { var n = MONTHS.indexOf(m[1].toLowerCase()) + 1, y = +d.slice(0, 4), pub = +d.slice(5, 7); if (m[2] && Math.abs(+m[2] - y) <= 1) y = +m[2]; if (n < pub - 6) y = Math.max(y, +d.slice(0, 4) + 1); var k = y + '-' + ('0' + n).slice(-2); if (k > last) last = k; }
  return last;
}
function readRosters_(id) {
  var out = [], seen = {}, any = false, t = today_(), back = function (n) { return Utilities.formatDate(new Date(new Date().getTime() - n * 864e5), 'Asia/Kolkata', 'yyyy-MM-dd'); }, f = back(45), fb = back(150);
  [['duty-magistrate/', 1], ['document-category/bail-roster-link-roster/', 1], ['document-category/link-roster/', 1], ['document-category/circular-notices/', 5]].filter(function (p) { return !/link-roster/.test(p[0]) || (/bail/.test(p[0]) ? id === 'north' || id === 'northwest' : id === 'southwest'); }).forEach(function (p) {
    any = pagesOf_(site_(id) + p[0], p[1], function (h) {
      cells_(h).forEach(function (c) {
        var row = c.join(' '), l = /href=["'](https:\/\/cdnbbsr\.s3waas\.gov\.in\/[^"'\s<>]+\.pdf)["']/i.exec(row); if (!l || seen[l[1]]) return;
        var title = latin_(text_(c[0])).replace(/^title\s*:\s*/i, '').replace(/\s*\(?\s*PDF[\s\-]*[\d.]+\s*[KM]B\s*\)?/gi, '').replace(/\s*-?\s*opens in a new window/gi, '').replace(/\s+/g, ' ').replace(/\s*\(\s*PDF\s*$/i, '').replace(/[\s.,]+$/, '').trim();
        if (/^\d+$/.test(title) && c[1]) title = latin_(text_(c[1])).replace(/\s*\(?\s*PDF[\s\-]*[\d.]+\s*[KM]B\s*\)?/gi, '').replace(/\s*-?\s*opens in a new window/gi, '').trim();
        var d = day_(text_(c.slice(1).join(' '))); if (!d) { var m = /\/uploads\/\d{4}\/\d\d\/(\d{4})(\d\d)(\d\d)/.exec(l[1]); d = m ? m[1] + '-' + m[2] + '-' + m[3] : ''; }
        var bail = BAIL.test(title), end = lastMonth_(title, d); if (!title || !d || d < (bail ? fb : f) || d > t || !ROSTER.test(title) || NOT.test(title) || (!bail && end && end < t.slice(0, 7))) return;
        seen[l[1]] = 1; out.push([title.length > 150 ? title.slice(0, 147).replace(/\s+\S*$/, '') + '...' : title, d, l[1], bail ? 1 : 0]);
      });
    }) || any;
  });
  out.sort(function (x, y) { return x[1] > y[1] ? -1 : x[1] < y[1] ? 1 : 0; });
  /* the two newest bail or link rosters always stay; then the newest of the rest */
  var n = 0, keep = out.filter(function (x) { return x[3] && n++ < 2; }), rest = out.filter(function (x) { return !x[3]; }).slice(0, 8 - keep.length);
  return any ? keep.concat(rest).map(function (x) { return x.slice(0, 3); }) : null;
}
/* one Google property holds at most 9 KB, so each district has its own */
function onLeave_() { Object.keys(DISTRICTS).forEach(function (id) { if (id === 'rouse') return; var r = readLeave_(id); if (r) PropertiesService.getScriptProperties().setProperty('leave ' + id, JSON.stringify(r)); }); }
function rosters_() { Object.keys(DISTRICTS).forEach(function (id) { if (id === 'rouse') return; var r = readRosters_(id); if (r) PropertiesService.getScriptProperties().setProperty('rosters ' + id, JSON.stringify(r)); }); }
function many_(k) { var o = {}; Object.keys(DISTRICTS).forEach(function (id) { var v = prop_(k + ' ' + (id === 'rouse' ? 'central' : id)); if (v) o[id] = JSON.parse(v); }); return o; }

/* 2. new lists of video links */
function links_(id, all, log) {
  var P = PropertiesService.getScriptProperties(), lists = JSON.parse(prop_('lists') || '{}'), now = lists[id] || DISTRICTS[id][2], h = get_(LISTS[id]);
  var m = h && /https:\/\/cdnbbsr\.s3waas\.gov\.in\/[^"'\s<>]+\.pdf/.exec(h); if (!m || m[0] === now) return;
  lists[id] = m[0]; P.setProperty('lists', JSON.stringify(lists));
  var name = DISTRICTS[id][0], doc = null; try { doc = readPdf_(m[0]); } catch (e) {}
  var mine = all.filter(function (r) { return r[DIST] === name; }), res = doc && applyLinks_(mine, doc);
  if (!res || !res.sure) { log.links.push(name + ': a new list is out and needs your eye. ' + m[0]); return; }
  log.links.push(name + ': a new list is out. ' + res.same + ' links are the same, ' + res.changed.length + ' changed' + (res.changed.length ? ' (' + res.changed.join('; ') + ')' : '') + (res.check.length ? '. Please check: ' + res.check.join('; ') : '') + '. ' + m[0]);
}
/* Google turns the PDF into a document, the tables are read, and the document is deleted. Needs the "Drive API" service. */
function readPdf_(url) {
  if (typeof Drive === 'undefined') return null;
  var b = UrlFetchApp.fetch(url).getBlob().setContentType('application/pdf'), f = Drive.Files.create({ name: 'Court list, temporary', mimeType: 'application/vnd.google-apps.document' }, b);
  try {
    var body = DocumentApp.openById(f.id).getBody(), rows = [];
    body.getTables().forEach(function (t) { for (var i = 0; i < t.getNumRows(); i++) { var r = t.getRow(i), c = []; for (var j = 0; j < r.getNumCells(); j++) c.push(r.getCell(j).getText()); rows.push(c); } });
    return { rows: rows, text: body.getText() };
  } finally { Drive.Files.remove(f.id); }
}
function applyLinks_(mine, doc) {
  var U = /https?:\/\/[a-z0-9]+\.webex\.com\/(?:meet|join)\/[a-z0-9._\-]+/gi, low = function (u) { return u.toLowerCase().replace(/^https?:\/\//, ''); }, found = {};
  var rows = doc.rows.map(function (c) { return c.map(function (x) { return { t: x, u: (String(x).replace(/\s+/g, '').match(U) || []) }; }); });
  (doc.text.match(U) || []).forEach(function (u) { found[low(u)] = 1; }); rows.forEach(function (c) { c.forEach(function (x) { x.u.forEach(function (u) { found[low(u)] = 1; }); }); });
  var have = mine.filter(function (r) { return r[LINK]; }), same = have.filter(function (r) { return found[low(r[LINK])]; }), out = { sure: have.length > 0 && same.length >= have.length * 0.6, same: same.length, changed: [], check: [] };
  if (!out.sure) return out;                              /* badly read, or a different kind of notice */
  var done = {};
  rows.forEach(function (c) {
    var u = []; c.forEach(function (x) { u = u.concat(x.u); }); if (u.length !== 1) return;
    var t = nameKey_(c.map(function (x) { return x.u.length ? '' : x.t; }).join(' ')), types = c.map(function (x) { return x.u.length ? '' : type_(latin_(x.t)); }).filter(String);
    var N = mine.filter(function (r) { var k = nameKey_(r[JUDGE]); return k.length > 6 && t.indexOf(k) >= 0; }), T = mine.filter(function (r) { return types.indexOf(r[TYPE] || type_(r[COURT])) >= 0; });
    var hit = N.length === 1 && T.indexOf(N[0]) >= 0 ? N[0] : T.length === 1 && !N.length ? T[0] : null; if (!hit) return;
    if (low(hit[LINK] || '') === low(u[0])) { done[hit[COURT]] = 1; return; }
    if (done[hit[COURT]]) return; done[hit[COURT]] = 1;
    hit[LINK] = u[0].replace(/^http:/i, 'https:'); hit[LINKWHEN] = today_(); out.changed.push(hit[COURT]);
  });
  have.forEach(function (r) { if (!done[r[COURT]] && !found[low(r[LINK])]) out.check.push(r[COURT]); });
  return out;
}

/* what the website is told: only the courts that differ from the list it was built with */
function courtChanges_() {
  var team = {}; rows_('Courts').forEach(function (r) { team[(r['District'] + '|' + r['Court']).toLowerCase()] = r; });
  var out = [], v = tab_('Court list').getDataRange().getValues().slice(1);
  v.forEach(function (r) {
    r = r.map(function (c) { return c instanceof Date ? iso_(c) : String(c); });
    var k = (r[DIST] + '|' + r[COURT]).toLowerCase(), m = team[k], gone = r[SHOW].toLowerCase() === 'no' || +r[MISS] >= 3; delete team[k];
    if (!m && !gone && !r[WHEN] && !r[LINKWHEN]) return;
    var o = { district: r[DIST], court: r[COURT], judge: r[JUDGE], room: r[ROOM], link: http_(r[LINK]), on: r[WHEN] > r[LINKWHEN] ? r[WHEN] : r[LINKWHEN] };
    if (m) { var at = iso_(m['Added']); if (!(r[WHEN] > at)) { if (m['Judge']) o.judge = String(m['Judge']); if (m['Room']) o.room = String(m['Room']); } if (!(r[LINKWHEN] > at) && http_(m['Link'])) o.link = http_(m['Link']); if (at > o.on) o.on = at; }
    if (gone) o = { district: o.district, court: o.court, gone: 1 };
    out.push(o);
  });
  Object.keys(team).forEach(function (k) { var r = team[k]; out.push({ district: r['District'], court: r['Court'], judge: r['Judge'], room: String(r['Room']), link: http_(r['Link']), on: iso_(r['Added']) }); });
  return out;
}
/* Every Monday: proof that the checks ran, and what is waiting. If this email stops coming, run everyMorning once by hand. */
function monday_(log) {
  var P = PropertiesService.getScriptProperties(), w = JSON.parse(prop_('week') || '{"runs":0,"changes":0,"links":0}');
  w.runs++; w.changes += log.changed.length; w.links += log.links.length;
  if (new Date(new Date().getTime() + 19800000).getUTCDay() !== 1 || log.first) { P.setProperty('week', JSON.stringify(w)); return; }
  P.setProperty('week', '{"runs":0,"changes":0,"links":0}');
  var c = JSON.parse(prop_('checked') || '{}'), t = today_(), late = Object.keys(DISTRICTS).filter(function (i) { return c[i] !== t; }).map(function (i) { return DISTRICTS[i][0]; });
  var count = function (n, col, v) { return tab_(n).getDataRange().getValues().slice(1).filter(function (r) { return r.join('') && String(r[col]).toLowerCase() === v; }).length; };
  mail_('Your website this week', 'Court list\nThe check ran on ' + w.runs + (w.runs === 1 ? ' morning' : ' mornings') + '. ' + w.changes + (w.changes === 1 ? ' correction was' : ' corrections were') + ' made' + (w.links ? ', and ' + w.links + ' new lists of video links came out' : '') + '.\n' +
    (late.length ? 'Not read today: ' + late.join(', ') + '.' : 'All 12 districts were read today.') +
    '\n\nWaiting for you\nLegal help requests marked New: ' + count('Legal help', 0, 'new') + '\nOther requests marked New: ' + count('Requests', 0, 'new') + '\nArticles not yet approved: ' + count('Articles', 0, '') + '\nUpdates not yet approved: ' + count('Updates', 0, '') + '\n\n' + sheet_().getUrl());
}
function report_(log, total) {
  var s = [];
  if (log.first) s.push('The first check is done. ' + log.matched + ' of ' + total + ' courts were recognised on the courts\' own lists of judges and will correct themselves every morning. The rest are not on those lists, so they stay as they are until a new video list appears.');
  if (log.changed.length) s.push('Corrected on the website:\n' + log.changed.join('\n'));
  if (log.links.length) s.push('New lists of video links:\n' + log.links.join('\n'));
  if (log.failed.length) s.push('These court websites could not be read: ' + log.failed.join(', ') + '. The website still shows the last good list.');
  var told = (prop_('told') || '').split('\n'), fresh = log.check.filter(function (c) { return told.indexOf(c) < 0; });
  if (fresh.length) s.push('Not certain, so left as they were:\n' + fresh.join('\n'));
  if (fresh.length) PropertiesService.getScriptProperties().setProperty('told', told.concat(fresh).join('\n').slice(-3000));
  if (s.length) mail_('Court list: ' + (log.first ? 'first check' : (log.changed.length ? log.changed.length + (log.changed.length === 1 ? ' change' : ' changes') : 'please look')), s.join('\n\n') + '\n\nTo correct anything, use the "Add or correct a court link" form or the Court list tab: ' + sheet_().getUrl());
}

/* reading the untidy way courts write names, rooms and titles */
function get_(u) { try { var r = UrlFetchApp.fetch(u, { muteHttpExceptions: true, followRedirects: true }); return r.getResponseCode() === 200 ? r.getContentText() : ''; } catch (e) { return ''; } }
function text_(h) { return String(h).replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&#0*(\d+);/g, function (m, n) { return String.fromCharCode(+n); }).replace(/&[nm]dash;/gi, '-').replace(/&(lt|gt|quot|rsquo|lsquo);/gi, ' ').replace(/&amp;/gi, '&').replace(/\s+/g, ' ').trim(); }
/* some pages use Russian letters that look like English ones */
function latin_(s) { var a = 'АВЕЕКМНОРСТХаеорсх', b = 'ABEEKMHOPCTXaeopcx'; return String(s).replace(/[\u0400-\u04ff]/g, function (c) { var i = a.indexOf(c); return i < 0 ? c : b[i]; }).replace(/[\u00ad\u200b-\u200f\ufeff]/g, '').replace(/[\u2010-\u2015\u2212]/g, '-').replace(/\u00a0/g, ' '); }
function who_(n) {
  n = latin_(n).replace(/^\s*(ld\.?\s*)?(shri|smt|sh|mrs|ms|mr|dr|km)\b[\s.,]*/i, '').replace(/\s*-\s*([ivx]+)\s*$/i, function (m, r) { return '-' + r.toUpperCase(); }).replace(/\s+/g, ' ').replace(/[\s.,]+$/, '').trim();
  if (!n || /vacant/i.test(n)) return '';
  var caps = n === n.toUpperCase();
  return n.split(' ').map(function (w) { return /^[a-z]/.test(w) || caps ? w.charAt(0).toUpperCase() + (caps ? w.slice(1).toLowerCase().replace(/-([ivx]+)$/, function (m) { return m.toUpperCase(); }) : w.slice(1)) : w; }).join(' ');
}
function nameKey_(n) { return String(n || '').toLowerCase().replace(/\bkr\b\.?/g, 'kumar').replace(/[^a-z]/g, ''); }
function room_(r) { return String(r || '').replace(/[-\s,.]*\bext?n?\b[\s.]*(bl(ock|o)?|b)?\b\.?/i, ' Ext').replace(/^(\d+)([A-Z])$/, '$1 $2').replace(/\s+/g, ' ').replace(/^[\s,]+|[\s,]+$/g, ''); }
function roomKey_(r) { r = String(r || '').toLowerCase(); var m = /\d+/.exec(r); if (!m) return ''; var z = /^\s*-?\s*([a-h])(?![a-z])/.exec(r.slice(m.index + m[0].length)); return +m[0] + (z ? z[1] : '') + (/(^|[^a-z])ext?n?\b/.test(r) ? 'x' : '') + (/ncb/.test(r) ? 'n' : '') + (/cba/.test(r) ? 'c' : ''); }
function tidy_(d) { return d.replace(/\s*-\s*(\d)/g, '-$1').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').replace(/\s+,/g, ',').replace(/[\s,]+$/, '').replace(/\s+/g, ' '); }
/* one short code for every way of writing the same court, for example "JMFC (Mahila Court -02)" = "jmfc mahila 2" */
function type_(d) {
  d = ' ' + latin_(d).toLowerCase().replace(/!\s*1/g, '11').replace(/\b(19|20)\d\d\b/g, ' ').replace(/[^a-z0-9]+/g, ' ') + ' ';
  var has = function (r) { return r.test(d); }, n = / o?0*(\d{1,2}) /.exec(d.replace(/([a-z])(\d)/g, '$1 $2').replace(/ o (\d)/g, ' $1')), num = n ? ' ' + +n[1] : '', t = '';
  if (has(/ reliev| reliving| secretary | mediation /)) return '';
  if (has(/ jjb | juvenile justice/)) { var j = / (i{1,3}|iv|v|vi|vii|111) /.exec(d); return 'jjb ' + (j ? { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, '111': 3 }[j[1]] : num.trim()); }
  if (has(/ principal dist| pdsj /)) return has(/ cbi /) ? 'pdsj cbi' : 'pdsj';
  if (has(/ exc\w*sive court| sec /)) return 'sec' + num;
  if (has(/ coal /)) return 'coal' + num;
  if (has(/ cb[il] /)) return 'cbi' + num;
  if (has(/ acb /)) return 'acb' + num;
  if (has(/ family | fam /)) return (has(/ add\w* principal /) ? 'apj' : has(/ principal /) ? 'pj' : 'fam') + num;
  if (has(/ labour | polc /)) return 'labour' + num;
  if (has(/ industrial tribunal | po it /)) return 'it' + num;
  if (has(/ digital traff?i?c| dtc /)) return 'dtc' + num;
  if (has(/ municipal magistrate/)) return 'mcd' + num;
  if (has(/ acjm | add\w* chief judicial| additonal chief/)) return 'acjm' + (has(/ special acts /) ? ' acts' : '') + num;
  if (has(/ cjm | chief judicial/)) return 'cjm';
  if (has(/ jmfc | judicial magistrate/)) return 'jmfc' + (has(/ mahil/) ? ' mahila' : has(/ ni act | ni /) ? ' ni' : '') + num;
  if (has(/ jscc | small causes/)) return 'jscc' + num;
  if (has(/ scj | senior civil/)) return 'scj';
  if (has(/ acj | administrative civil/)) return 'acj';
  if (has(/ ccj | commercial civil/)) return 'ccj';
  if (has(/ arc | rent controller/)) return 'arc' + num;
  if (has(/ civil judge| cj /)) return 'cj' + num;
  if (has(/ asj | sess\w* judge/) || has(/ (special|spl) judge /)) {
    if (has(/ ndps /)) return 'ndps' + num; if (has(/ electricity /) && !has(/ cum /)) return 'elec' + num;
    var f = (has(/ sc /) ? ' sc' : '') + (has(/ ftsc /) ? ' ftsc' : '') + (has(/ sftc | (spl|special)( judge)? ftc | (spl|special) fast track/) ? ' sftc' : has(/ ftc | fast track/) ? ' ftc' : '') + (has(/ rc /) ? ' rc' : '') + (has(/ po[cs]\w*o /) ? ' pocso' : '');
    return 'asj' + f + num;
  }
  if (has(/ dist\w* judge| dj /)) return (has(/ commercial /) ? 'djc' : 'dj') + num;
  if (has(/ mact | motor accident/)) return 'mact' + num;
  return '';
}
function baseRows_() {
  var d = '', out = [];
  BASE.split('\n').forEach(function (l) {
    if (l.charAt(0) === '@') { d = l.slice(1); return; } var c = l.split('|'); if (c.length < 4) return;
    var s = c[3].split(':'); out.push(['Yes', DISTRICTS[d][0], c[0], c[1], c[2], c[3] === '!' ? '' : 'https://' + (s.length > 1 ? ROOT[s[0]] + s[1] : ROOT[''] + s[0]), '', '', '', '0', '']);
  });
  return out;
}

/* ---------- small helpers ---------- */
function sheet_() { return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('sheet')); }
function tab_(n) { return sheet_().getSheetByName(n); }
function inTeam_(m) { if (!m) return false; return tab_('Team').getDataRange().getValues().some(function (r) { return String(r[0]).trim().toLowerCase() === m.trim().toLowerCase(); }); }
function safe_(s) { s = String(s == null ? '' : s).trim(); return /^[=+\-@\t]/.test(s) ? "'" + s : s; }
function blank_(v) { return v == null ? '' : v; }
function http_(u) { u = String(u || '').trim(); return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u : ''; }
function photo_(p) { p = String(p || '').trim(); var m = /[-\w]{25,}/.exec(p); return /drive\.google|docs\.google/.test(p) || !/^https?:/.test(p) ? (m ? m[0] : '') : http_(p); }
function now_() { return new Date(); }
function today_() { return Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd'); }
function iso_(d) { if (d instanceof Date) return Utilities.formatDate(d, 'Asia/Kolkata', 'yyyy-MM-dd'); var m = /^\d{4}-\d\d-\d\d/.exec(String(d || '')); return m ? m[0] : ''; }
function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k); }
function clear_() { CacheService.getScriptCache().remove('site'); }
function mail_(s, b, reply) { try { var o = { name: 'Nyayshakti website' }; if (reply && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reply)) o.replyTo = reply; MailApp.sendEmail(OWNER, s, b, o); } catch (e) {} }
function out_(j) { return ContentService.createTextOutput(j).setMimeType(ContentService.MimeType.JSON); }

/* ---------- the Delhi courts as published on 29 December 2026: court | judge | room | link ---------- */
var BASE = `@central
Principal District and Sessions Judge (HQs)|Anju Bajaj Chandna|301|ddc.central.ts1
District Judge (Commercial Court)-01|Rajesh Kumar Goel|306 Ext|djcomm01-central
District Judge (Commercial Court)-02|Lokesh Kumar Sharma|304|djcomm02-central
District Judge (Commercial Court)-03|Anil Kumar Sisodia|109 Ext|djcomm03-central
District Judge (Commercial Court)-04|Sunil Chaudhary|410 Ext|djcomm04-central
District Judge (Commercial Court)-05|Rekha|302 Ext|djcomm05-central
District Judge (Commercial Court)-06|Savitri|308 Ext|djcomm06-central
District Judge (Commercial Court)-07|Ashutosh Kumar|301 Ext|djcomm07-central
District Judge (Commercial Court)-08|Pooran Chand|309 Ext|djcomm08-central
District Judge (Commercial Court)-09|Lal Singh|401 Ext|djcomm09-central
District Judge (Commercial Court)-10|Naresh Kumar Malhotra|402 Ext|djcomm10-central
District Judge-01|Ajay Nagar|123|adj01central
District Judge-02|Mahima Rai Singh|104 Ext|readeradjcentral
District Judge-03|Ajay Singh Shekhawat|337|centraladj03
District Judge-04|Shefali Barnala Tandon|510 Ext|adj04.central
District Judge-05|Virender Negi|317|readeradj05.central
District Judge-06 (probate)|Shivali Sharma|509 Ext|readeradj06central
District Judge-07|Priyanka Bhagat|308|readeradj07central
District Judge-08|Rakesh Kumar Sharma|310 Ext|centraladj08
District Judge-09|Chander Jit Singh|108 Ext|centraladj09
District Judge-10|Mayuri Singh|106 Ext|adjcentral10
District Judge-11|Sumeet Anand|110|readeradj11central
District Judge-12|Shagun Sharma|105 Ext|adj12-central
District Judge-13|Tarun Yogesh|336|dj13-central
District Judge-14 (land acquisition)|Chander Mohan|503 Ext|dj14laccentral
District Judge-15|Anil Kumar Paswan|501 Ext|dj15central
District Judge-16|Pankaj Arora|502 Ext|dj16central
Motor Accident Claims Tribunal-01|Ruchika Singla|404 Ext|ddcvccentral07
Motor Accident Claims Tribunal-02|Pooja Aggarwal|405 Ext|pomact02-central
Additional Sessions Judge-01 (POCSO)|Prayank Nayak|116|asj01central
Additional Sessions Judge-02|Shilpi Jain|350|readerasj02central
Additional Sessions Judge-03|Ankit Mehta|143|asj03central
Additional Sessions Judge-04|Ankur Jain-I|119|readerasj04.central
Additional Sessions Judge-05|Vikas Garg|154|asjcentral05
Additional Sessions Judge-06|Nishant Garg|11|!
Special Judge, Electricity Court-01|Rakesh Kumar-IV|409 Ext|ddcvccentral09
Special Judge, Electricity Court-02|Sachin Gupta|408 Ext|spljudgeelectricity02
Special Judge (NDPS)|Kuldeep Narayan|222|ndpscourt222
Additional Sessions Judge (FTSC) (POCSO)-01|Sonam Gupta|27|asjftsc01
Additional Sessions Judge (FTSC) (POCSO)-02|Rana Deepak Singh|142|asjftsc02
Additional Sessions Judge (FTSC) (RC)|Harjeet Singh Jaspal|115|asjftscrc
Additional Sessions Judge (FTSC)-02|||ddcvccentral11
Additional Sessions Judge (FTC)-01|Abhishek Goyal|230|asjftc01-central
Additional Sessions Judge (FTC)-02|Manisha Khurana Kakkar|266|asjftc02-central
Additional Sessions Judge (SC-POCSO)|Surender Mohit Singh|126|asjscpocso-ct
Additional Sessions Judge (SC-RC)|Deepanker Mohan|221|asjscrc-central
Chief Judicial Magistrate|Harshita Mishra|38|cmmcentraldistrict.tishazari
Additional Chief Judicial Magistrate-01|Ajeet Narayan|366|acmm1centraldistrict.tishazari
Additional Chief Judicial Magistrate-02|Arjinder Kaur|296 A|acmm2centraldistrict.tishazari
Additional Chief Judicial Magistrate (Special Acts)|Renu Chaudhary|136|acmmspcentraldistrict.tishazari
Judicial Magistrate First Class-01|Nishat Bangarh|180|mm01centraldistrict.tishazari
Judicial Magistrate First Class-02|Karanbir Singh|26|mm02centraldistrict.tishazari
Judicial Magistrate First Class-03|Preeti|205 Ext|mm03centraldistrict.tishazari
Judicial Magistrate First Class-04|Ankit Solanki|37|mm04centraldistrict.tishazari
Judicial Magistrate First Class-05|Nidhi Bala|241|mm05centraldistrict.tishazari
Judicial Magistrate First Class-06|Kartik Taparia|247|mm06centraldistrict.tishazari
Judicial Magistrate First Class-07|Preeti Rajoria|32|mm70centraldistrict.tishazari
Judicial Magistrate First Class-08|Sayesha Chadha|272|mm08centraldistrict.tishazari
Judicial Magistrate First Class-09|Payal Singal Dhall|286|mm09centraldistrict.tishazari
Judicial Magistrate First Class-10|Gowri Reghunath|101 Annexe II|jmfc10-central
Judicial Magistrate First Class-11|Vaibhav Garg|138|jmfc11-central
Judicial Magistrate First Class-12|Aakash Mohan Singh|264|jmfc12central
Judicial Magistrate First Class-13|Rashi Raheja|33|jmfc13central
Judicial Magistrate First Class (Mahila Court)-01|Shaina Goyal|343|mahila1central.tishazari
Judicial Magistrate First Class (Mahila Court)-02|Manya|273|mahila2central.tishazari
Judicial Magistrate First Class (Mahila Court)-03|Pooja Yadav|149|mm03mahilacourtcentral.thc
Judicial Magistrate First Class (Mahila Court)-04|Kahkashan Jabin|288|mahilacourt4central.tishazari
Judicial Magistrate First Class (NI Act)-01|Urvi Gupta|201 CBA-II|mm01niactcentral
Judicial Magistrate First Class (NI Act)-02|Navdeep Gupta|203 Annexe II|mmniact2centraldistrict.thc
Judicial Magistrate First Class (NI Act)-03|Pranjal Gangwar|202 CBA-II|mmniact03centraldistrict.thc
Judicial Magistrate First Class (NI Act)-04|Danveer||mmniact4central.tishazari
Judicial Magistrate First Class (NI Act)-05|Arjun Kirar||mmniact5central.tishazari
Judicial Magistrate First Class (NI Act)-06|Ravisha Sidana||mmniact6central.tishazari
Judicial Magistrate First Class (NI Act)-07|Arvind Tomar||jmfcniact07-ct
Judicial Magistrate First Class (NI Act)-08|Garima Garg|207 Ext|nicentral2
Judicial Magistrate First Class (NI Act)-09|Aradhana||jmfcniactdc04-ct
Digital Traffic Court|Deepika|101 Ext|dtc-central
Senior Civil Judge and Rent Controller|Dhanashree Deka|231|readerscjrccentral
Judge, Small Causes Court, and Guardian Judge-01|Gopal Krishan|12|readerascjcentral
Judge, Small Causes Court, and Guardian Judge-02|Ajay Singh Parihar|28|jsccascjgj02-ct
Additional Rent Controller-01|Gaurav Goyal|42|arc1.central4220
Additional Rent Controller-02|Divya Gupta|36|readerarc02centralthc
Administrative Civil Judge and Additional Rent Controller|Umesh Kumar|113|readeracjarccentral
Commercial Civil Judge and Additional Rent Controller|Devanshu Sajlan|277|rcourt27thc
Civil Judge-01|Hala Quamar|41|civiljudge01thc
Civil Judge-02|Himanshu Sehloth|354 A|civiljudge02thc
Civil Judge-03|Aayushi Saxena|279|civiljudge03.dgupta
Civil Judge-04|Akshay Prakash|137 A|readertociviljudge04central
Civil Judge-05|Ayush Sharma|125|reader.cj05central
Civil Judge-06|Gaurav Dahiya|217|readertocj06centralthc
Civil Judge-07|Raghav Sharma|347|civiljudge07.thc
Civil Judge-08|Milan Goel|283|thcc231
Civil Judge-09|Arvind Dev|218|cj09-central
Juvenile Justice Board-I, Kingsway Camp|Rahul Verma||jjb1delhi
Juvenile Justice Board-II, Delhi Gate|Kratika Chaturvedi||delhigatejuvenilejusticeboard
Juvenile Justice Board-III, Delhi Gate|Visvesh||jjb3delhi
Principal Judge, Family Court|Mukesh Kumar Gupta|101|ddc.pjfc.central
Family Court-01|Tyagita Singh|109|familycourt.central.109thc
Family Court-02|Satish Kumar Arora|102|jfc02central
@west
Principal District and Sessions Judge|Pitamber Dutt|201|readerdjwest
District Judge (Commercial Court)-01|Manjusha Wadhwa|201 Ext|readerdjcomm01west
District Judge (Commercial Court)-02|Raj Rani|209 Ext|readerdjcomm02west
District Judge (Commercial Court)-03|Raghubir Singh|203 Ext|djcomm03-west
District Judge (Commercial Court)-04|Harish Kumar|202 Ext|djcomm04-west
District Judge (Commercial Court)-05|Raj Kumar Tripathi|210 Ext|djcomm05-west
District Judge (Commercial Court)-06|Neelofer Abida Perveen|403 Ext|djcomm06-west
District Judge-01|Sunil Choudhary|215|readeradj01west
District Judge-02|Riya Guha|127|readeradj02west
District Judge-03|Rakesh Kumar Singh|314|readeradj03westdistrict
District Judge-04|Sugandha Aggarwal|131|adj04west
District Judge-05|Arvind Bansal|103 Ext|readeradj05
District Judge-06|Goma Dabas Gupta|110 Ext|adj06wd
District Judge-07|Santosh Kumar Singh|346|adj08west
District Judge-08|Jitendra Pratap Singh|204 Ext|dj08west
District Judge-09|Naveen Gupta|504 Ext|dj09west
District Judge-10|Chander Kirti Negi|505 Ext|dj10westthc
Motor Accident Claims Tribunal-01|Gunjan Gupta|406 Ext|readermact01west
Motor Accident Claims Tribunal-02|Anurag Dass|407 Ext|mact2westthc
Additional Sessions Judge-01 (POCSO)|Chhavi Kapoor|16|asjpocso01-west
Additional Sessions Judge-02|Gajender Singh Nagar|132|readerasj02west
Additional Sessions Judge-03|Rajinder Kumar|35|asj03west
Additional Sessions Judge-04|Dheeraj Mittal|216|readerasj04west
Additional Sessions Judge-05|Yadvender Singh|17|asj05west
Additional Sessions Judge-06 (POCSO)|Shivaji Anand|22|readerasj06west
Additional Sessions Judge-07 (POCSO)|Sunil Kumar|216|ddcvcwest07
Additional Sessions Judge-08|Atul Krishna Agrawal|323|readerasj08west
Additional Sessions Judge-09|Priya Mahendra|307|asj9west
Special Judge (NDPS)|Shailender Malik|209|staffndpscourtwest
Additional Sessions Judge (FTC)-01|Pooja Talwar|313|asjftc01-west
Additional Sessions Judge (FTC)-02|Shiv Kumar|324|asjftc02-west
Additional Sessions Judge (FTSC) (RC)-01|Deepak Kumar-II|318|asjftscrc01
Additional Sessions Judge (FTSC) (RC)-02|Sunil Gupta|178|readerasjftscrc02
Additional Sessions Judge (FTSC) (POCSO)-01|Rohit Gulia|21|asjreaderwest01
Additional Sessions Judge (FTSC) (POCSO)-02|Purshotam Pathak|122|asjftscpocso02
Additional Sessions Judge (SC-RC)-01|Arun Kumar Garg|09|asjscrc01-west
Additional Sessions Judge (SC-RC)-02|Archana Bhalla|120|asjscrc02-west
Additional Sessions Judge (SC-POCSO)-01|Sushil Kumar|139|asjscpocso01-wt
Additional Sessions Judge (SC-POCSO)-02|Puneet Nagpal|229|asjscpocso02-wt
Chief Judicial Magistrate||146|cmmcourtwest.reader
Additional Chief Judicial Magistrate|Shruti Chaudhary|145|readeracmmwest
Judicial Magistrate First Class-01|Shazadi Halima Sadiya|341|readermm1west
Judicial Magistrate First Class-02|Shashank Nandan Bhatt|356|judicialmm02west
Judicial Magistrate First Class-03||292|mm03west
Judicial Magistrate First Class-04|Anshul Singhal|268|readermm04west
Judicial Magistrate First Class-05|Ankur Panghal|336 A|mm05west
Judicial Magistrate First Class-06|Nandini Sharma|355|court355thc
Judicial Magistrate First Class-07|Vikas Madaan|289|readermm07west
Judicial Magistrate First Class-08|Ankit Karan Singh|30|kkjudicialofficer2020
Judicial Magistrate First Class-09|Shraddha Srivastava|02 Annexe II|jmfc09-west
Judicial Magistrate First Class-10|Renu|345|jmfc10west
Judicial Magistrate First Class-11|Moksha Bains|206 Ext|jmfc11west
Judicial Magistrate First Class-12|Sheetal Rani|152|jmfc09west
Judicial Magistrate First Class (Mahila Court)-01|Jyoti Nain|358|readermahilacourt01west
Judicial Magistrate First Class (Mahila Court)-02|Shruti Sharma-II|158|readermm02west
Judicial Magistrate First Class (Mahila Court)-03|Deepika Goyal Shokeen|245|mmmahilacourt03west
Judicial Magistrate First Class (Mahila Court)-04|Chhavi Bansal|252|mmmahilacourt04west
Judicial Magistrate First Class (Mahila Court)-05|Deeksha Madaan|353|readermm05mcwest
Judicial Magistrate First Class (Mahila Court)-06|Anamika|349|jmfcmahila06-wt
Judicial Magistrate First Class (NI Act)-01|Gaurav Ujjwal|3 CBA-I|mmniact01west
Judicial Magistrate First Class (NI Act)-02|Deshna Golechha|102 CBA-II|niact.03west
Judicial Magistrate First Class (NI Act)-03|Tanmay Batham|103 CBA-II|readermmniact04west
Judicial Magistrate First Class (NI Act)-04|Gaurav Singal|04 Annexe|readermm05west
Judicial Magistrate First Class (NI Act)-05|Shivangi Mangla|508 Ext|niwest0002
Digital Traffic Court|Atisha Jain|102 Ext|dtc-west
Senior Civil Judge and Rent Controller|Richa Sharma|369|readerscjwest
Judge, Small Causes Court, and Guardian Judge-01|Neha Pandey|296 B|ascjwest2
Judge, Small Causes Court, and Guardian Judge-02|Vivek Kumar Agarwal|137|jsccascjgj02west
Administrative Civil Judge and Additional Rent Controller|Anshul Mehta|112|cjccjarc-west
Commercial Civil Judge and Additional Rent Controller|Alka Singh|255|readerccjarc474west
Civil Judge-01|Ishita Bhardwaj|118|readercj01west
Civil Judge-02|Lalit Kumar|361|readercj02west
Civil Judge-03|Sahil Monga|181|ahlmadcj03
Civil Judge-04|Helly Fur Kaur|156|cj04west
Principal Judge, Family Court|Rajesh Kumar Singh|01|ddc.pjfc.west
Family Court-01|Jitendra Singh|02|reader02apjfamilycourt
Family Court-02|Lovleen|8|readerjfcwest
@rouse
Principal District and Sessions Judge-cum-Special Judge (PC Act) (CBI)|Nikhil Chopra|101|ddc.vc.radc01
Special Judge (PC Act) (CBI)-01|Shivali Bansal|407|readercbi22radc
Special Judge (PC Act) (CBI)-02|Murari Prasad Singh|606|j:readercbi02radc
Special Judge (PC Act) (CBI)-03|Vishal Pahuja|603|j:readercbi03radc
Special Judge (PC Act) (CBI)-04|Sudhir Kumar Sirohi|604|readercbi04radc
Special Judge (PC Act) (CBI)-05|Puneet Pahwa|605|j:ddc.vc.radc10
Special Judge (PC Act) (CBI)-06|Satyabrata Panda|501|ddc.vc.radc15
Special Judge (PC Act) (CBI)-07|Divyang Thakur|607|readercbi07radc
Special Judge (PC Act) (CBI)-08|Sanjeev Kumar Malhotra|511|ddc.vc.radc08
Special Judge (PC Act) (CBI)-09 (MPs and MLAs)|Dig Vinay Singh|512|j:ddc.vc.radc06
Special Judge (PC Act) (CBI)-10|Sanjay Jindal|510|j:ddc.vc.radc11
Special Judge (PC Act) (CBI)-11|Dinesh Kumar|504|courtcbi11radc
Special Judge (PC Act) (CBI)-12|Neha Paliwal Sharma|505|courtcbi12radc
Special Judge (PC Act) (CBI)-13|Smita Garg|506|j:readercbi13radc
Special Judge (PC Act) (CBI)-14|Rajesh Malik|507|j:ddc.vc.radc02
Special Judge (PC Act) (CBI)-15|Ajay Gulati-II|408|ddc.vc.radc13
Special Judge (PC Act) (CBI)-16|Shelly Arora|303|j:readercbi16radc
Special Judge (PC Act) (CBI)-17|Vijeta Singh Rawat|402|j:ddc.vc.radc07
Special Judge (PC Act) (CBI)-18|Manisha Tripathy|508|j:ddc.vc.radc12
Special Judge (PC Act) (CBI)-19|Ravindra Kumar Pandey|602|courtcbi19radc
Special Judge (PC Act) (CBI)-20|Arun Sukhija|412|courtcbi20radc
Special Judge (PC Act) (CBI)-21|Munish Markan|611|j:readercbi21radc
Special Judge (PC Act) (CBI)-25 (listed as 22 in the video list)|Ajay Gupta|509|sjpccbi25-racc
Special Judge (PC Act) (CBI)-23|Ruby Neeraj Kumar|612|j:readercbi23radc
Special Judge (PC Act) (CBI)-24 (MPs and MLAs)|Naveen Kumar Kashyap|410|readercbi24radc
Special Judge (PC Act) (ACB)-01|Gagandeep Jindal|411|readeracb01radc
Special Judge (PC Act) (ACB)-02|Ruchi Aggarwal Asrani|608|readeracb02radc
Special Judge (PC Act) (CBI), coal block cases-01|Ajay Garg|610|ddc.vc.radc09
Special Judge (PC Act) (CBI), coal block cases-02|Virender Kumar Kharta|609|ddcvc001
Special Exclusive Court (NIA Act)-01|Vikas Dhull|703|secnia01-racc
Special Exclusive Court (NIA Act)-02|Pulastya Pramachala|711|secnia02-racc
Special Exclusive Court (NIA Act)-03|Prashant Sharma|709|secnia03-racc
Special Exclusive Court (NIA Act and UAPA)-04|Anu Grover Baliga|704|secnia04-racc
Special Exclusive Court (NIA Act and UAPA)-05|Kiran Bansal|707|secnia05-racc
Special Exclusive Court (NIA Act)-06|Amit Bansal|705|secnia06-racc
Special Exclusive Court (MCOCA)-11|Gagandeep Singh|404|secmcoca11-racc
Special Exclusive Court (MCOCA)-12|Surabhi Sharma Vats|403|secmcoca12-racc
Special Exclusive Court (MCOCA)-13|Gaurav Rao|405|secmcoca13-racc
Industrial Tribunal-01|Navita Kumari Bagha|305|j:ddc.vc.radc03
Industrial Tribunal-02|Geetanjali|209|j:ddc.vc.radc04
Labour Court-01|Neeraj Gaur|206|j:readerpolccourtroomno.308radc
Labour Court-02|Devender Nain|304|ddc.vc.radc14
Labour Court-03|Satish Kumar|409|readerpolccourtroomno.303radc
Labour Court-04|Sudhanshu Kaushik|306|readerpolccourtroomno.306radc
Labour Court-05|Satvir Singh Lamba|307|j:readerpolccourtroomno.307radc
Labour Court-06|Sumit Dass|301|courtpolcroomno305
Labour Court-07|Harun Pratap|308|readerpolc07radc
Labour Court-08|Harjyot Singh Bhalla|204|readerpolc08radc
Labour Court-09|Sheetal Chaudhary Pradhan|302|readerpolc09radc
Labour Court-10|Rakesh Kumar Rampuri|202|readerpolc10radc
Chief Judicial Magistrate|T. Priyadarshini|201|readercmmradc
Additional Chief Judicial Magistrate-01|Vinod Joshi|203|readeracmm01radc
Additional Chief Judicial Magistrate-02|Amardeep Kaur|205|readeracmm02radc
Additional Chief Judicial Magistrate-03|Neha Mittal|502|readeracmm03radc
Additional Chief Judicial Magistrate-04|Ashwani Panwar|503|j:readeracmm04radc
Additional Chief Judicial Magistrate-05|Jyoti Maheshwari|401|acjm05-racc
Additional Chief Judicial Magistrate-06|Robinjeet Singh|406|acjm06-racc
@newdelhi
Principal District and Sessions Judge|Vijay Kumar Dahiya|05|readerdjphc
District Judge (Commercial Court)-01|Anil Antil|01|readerdjcomm01
District Judge (Commercial Court)-02|Manoj Kumar-I|25|readerdjcc02phc
District Judge (Commercial Court)-03|Deepali Sharma|20|readerdjcc03phc
District Judge-01|Dharmender Rana|39|readeradj01phc
District Judge-02 and Wakf Tribunal|Pankaj Sharma|22|readeradj02phc
District Judge-03|Meenu Kaushik|09|readeradj03phc
District Judge-04|Aparna Swami|15|readeradj4phc
District Judge-05|Sakshi Sejwal|10|dj05-nd
Additional Sessions Judge-01 (POCSO)|Shankar Narayanan|30|readerasj01phc
Additional Sessions Judge-02|Syed Zishan Ali Warsi|36|readerasj04phc
Additional Sessions Judge-03|Saurabh Partap Singh Laler|27|readerasj5phc
Additional Sessions Judge-04|Gomati Manocha|24|readerasj6phc
Additional Sessions Judge-05|Dhirender Rana|34|readerasj7phc
Additional Sessions Judge-06 (POCSO)|Prabh Deep Kaur|14|asjpocso02nd
Additional Sessions Judge-07 (POCSO)|Sonam Singh-I|31|asjpocso03nd
Additional Sessions Judge (SFTC)|Deepti Devesh|35|readerasjsftcphc
Motor Accident Claims Tribunal-01|Shirish Aggarwal|04|readerpomactphc
Motor Accident Claims Tribunal-02|Abhilash Malhotra|33|pomact02-nd
Special Exclusive Court (NDPS)-07|Sandeep Yadav|708, Rouse Avenue|secsjndps07-nd
Special Exclusive Court (NDPS)-08|Devender Kumar Sharma|701, Rouse Avenue|secsjndps08-nd
Special Exclusive Court (NDPS)-09|Anuradha Shukla|706, Rouse Avenue|secsjndps09-nd
Special Exclusive Court (NDPS)-10|Bhupinder Singh|702, Rouse Avenue|secsjndps10-nd
Chief Judicial Magistrate||26|readercmmphc
Additional Chief Judicial Magistrate-01|Animesh Bhaskar Mani Tripathi|02|readeracmm01phc
Additional Chief Judicial Magistrate-02|Siddhant Sihag|07|readeracmm02phc
Judicial Magistrate First Class-01|Charan Salwan|21|readermm01phc
Judicial Magistrate First Class-02|Animesh Kumar|32|reeadermm02phc
Judicial Magistrate First Class-03|Aridaman Singh Cheema|28|readersmm03phc
Judicial Magistrate First Class-04|Twinkle Chawla|18|readermm04phc
Judicial Magistrate First Class-05|Vijayshree Rathore|13|readermm05phc
Judicial Magistrate First Class-06|Kautuk Bhardwaj|23|readermm06phc
Judicial Magistrate First Class-07|Bhavaya Karhail|06|readermm07phc
Judicial Magistrate First Class-08|Ankit Mittal|12|readermm8phc
Judicial Magistrate First Class (Mahila Court)-01|Kavita Bist|11|mmmc1readerphcnd
Judicial Magistrate First Class (Mahila Court)-02|Tabassum Khan|19|ddc.vc.newdelhi10
Judicial Magistrate First Class (NI Act)-01|Snehil Sharma|43|readermmniact01phc
Judicial Magistrate First Class (NI Act)-02|Akanksha Singh|41|readermmni02phc
Judicial Magistrate First Class (NI Act)-03|Anjali Singh|42|readermmni03phc
Judicial Magistrate First Class (NI Act)-04|Vanshika Mehta|44|readermm04niphc
Judicial Magistrate First Class (NI Act)-05|Siddhant Kumar|29|readermm05phcni
Digital Traffic Court-01|Isha Thakur||dtc-nd
Digital Traffic Court-02|Nishi Jindal||dtc02-nd
Senior Civil Judge and Rent Controller|Mayank Goel|08|readerscjphc
Judge, Small Causes Court, and Guardian Judge|Medha Arya|17|readerjsccascjgjphc
Administrative Civil Judge and Additional Rent Controller|Rupinder Singh Dhiman|03|ddc.vc.newdelhi09
Civil Judge-01|Vaibhav Pratap Singh|16|readercj01phc
Principal Judge, Family Court|Anurag Sain|37|pjfc.phc
Family Court|Devender Kumar Garg|38|dfcphc02
@north
Principal District and Sessions Judge|Umed Singh|404|r:ddc.vc.north01
District Judge (Commercial Court)-01|Jagdish Kumar|307|r:ddc.vc.north02
District Judge (Commercial Court)-02|Mohd. Farrukh|303|djcomm02-north
District Judge-01|Sidharth Mathur|305|r:ddc.vc.north07
District Judge-02|Preeti Parewa|314|r:ddc.vc.north11
District Judge-03|Aanchal|301|r:ddc.vc.north06
District Judge-04|Akbar Siddique|407|r:ddc.vc.north16
Motor Accident Claims Tribunal-01|Manish Khurana|12|r:ddc.vc.north10
Motor Accident Claims Tribunal-02|Viplav Dabass|13|r:ddc.vc.north04
Additional Sessions Judge-01 (POCSO)|Neeraj Sharma|306|r:ddc.vc.north03
Additional Sessions Judge-02|Vandana|202|r:ddc.vc.north15
Additional Sessions Judge-03|Jagmohan Singh|312|r:ddc.vc.north13
Additional Sessions Judge-04|Richa Manchanda|206|r:ddc.vc.north09
Additional Sessions Judge-05 (POCSO)|Shama Gupta|302|r:ddc.vc.north08
Additional Sessions Judge (FTSC) (POCSO)|Manu Goel Kharb|308|r:ddc.vc.north17
Additional Sessions Judge (SFTC)|Rajesh Kumar|204|r:ddc.vc.north14
Special Judge (NDPS)|Sushil Anuj Tyagi|207|r:ddc.vc.north12
Chief Judicial Magistrate||115|r:reader.cmmnorth
Additional Chief Judicial Magistrate|Tapasya Agarwal|117|r:reader.acmmnorth
Judicial Magistrate First Class-01|Rishabh Kapoor|116|r:reader.mm01north
Judicial Magistrate First Class-02|Neha Kheria|319|r:reader.mm02north
Judicial Magistrate First Class-03|Aakash Sharma|213|r:reader.mm03.north
Judicial Magistrate First Class-04|Richika Tyagi|14|r:readermm04north
Judicial Magistrate First Class-05|Bharti Beniwal|114|r:reader.mm05north
Judicial Magistrate First Class-06|Garima Jindal|320|r:reader.mm06north
Judicial Magistrate First Class-07|Sahil Gupta|6|r:reader.mm7north
Judicial Magistrate First Class (Mahila Court)-01|Sanya Dalal|103|r:readermmmahilacourtnorthrohini
Judicial Magistrate First Class (Mahila Court)-02|Disha Singh|104|r:reader.mm2north
Judicial Magistrate First Class (NI Act)|Sunil Khatri|118|r:ninorth01
Digital Traffic Court|Shreejee Abbot||jmfcdtcnorth
Senior Civil Judge and Rent Controller|Akriti Mahendru|214|r:readerscjcumrcnorth
Judge, Small Causes Court, and Guardian Judge|Bharat Aggarwal|111|r:reader.ascjnorth111
Administrative Civil Judge and Additional Rent Controller|Vipul Sandwar|215|r:reader.acjnorth
Civil Judge|Sakshi Jaiswal|218|r:reader.cj.north
Principal Judge, Family Court|Deepak Garg|8|pjfc.north.rohini.courtno-8
Family Court|Deepak Dabas|3|jfc.north.rohini.courtno-3
@northwest
Principal District and Sessions Judge|Prem Kumar Barthwal|401|r:ddc.vc.northwest01
District Judge (Commercial Court)-01|Devender Kumar Jangala|406|r:ddc.vc.northwest02
District Judge (Commercial Court)-02|Manish Gupta|205|ddc.vc.northwest20
District Judge-01 and Motor Accident Claims Tribunal|Vikram|211|r:ddc.vc.northwest10
District Judge-02|Kiran Gupta|317|r:ddc.vc.northwest11
District Judge-03|Ashish Aggarwal|311|r:ddc.vc.northwest12
District Judge-04|Anuj Kumar Singh|212|r:ddc.vc.northwest13
Motor Accident Claims Tribunal and Zonal Vending Committee|Deepika Singh|19|r:ddc.vc.northwest14
Additional Sessions Judge-01 (POCSO)|Rajani Ranga|210|r:ddc.vc.northwest05
Additional Sessions Judge-02|Muneesh Garg|304|r:ddc.vc.northwest07
Additional Sessions Judge-03|Sachin Mittal|217|r:ddc.vc.northwest16
Additional Sessions Judge-04 (POCSO)|Jasjeet Kaur|203|rj:ddc.vc.northwest08
Additional Sessions Judge (SFTC)|Kapil Kumar|201|r:ddc.vc.northwest03
Additional Sessions Judge (FTSC) (POCSO)|Neeti Suri Mishra|318|r:ddc.vc.northwest17
Additional Sessions Judge (Electricity)|Kuljeevan Sidharth|316|r:ddc.vc.northwest04
Special Judge (NDPS)|Sanjay Sharma-II|409|rj:ddc.vc.northwest06
Chief Judicial Magistrate||108|r:readercmmnorthwest
Additional Chief Judicial Magistrate|Anuradha Prasad|101|r:reader.acmmnorthwest
Judicial Magistrate First Class-01|Abhinav Singh|102|r:readermm01northwestrohini
Judicial Magistrate First Class-02|Apoorv Bhardwaj|113|r:reader.mm02northwest
Judicial Magistrate First Class-03|Aakanksha|107|r:reader.mm03.northwest
Judicial Magistrate First Class-04|Sanyam Jain|112|r:reader.mm04northwest
Judicial Magistrate First Class-05|Reetika Jain|105|r:reader.mm05northwest
Judicial Magistrate First Class-06|Divyashree Raina|109|r:reader.mm06northwest
Judicial Magistrate First Class-07|Jitender|208|r:reader.mm07northwest
Judicial Magistrate First Class (Mahila Court)-01|Divya Singh|106|r:reader.mmmahilacourt106nw
Judicial Magistrate First Class (Mahila Court)-02|Neha Goel|18|r:reader.mmmahilacourtno2nw
Judicial Magistrate First Class (NI Act)|Nitika|110|r:reader.mmniactnorthwest
Digital Traffic Court|Yashu Khurana||jmfcdtc-nw
Senior Civil Judge and Rent Controller|Mayank Mittal|410|r:ddc.vc.northwest15
Judge, Small Causes Court, and Guardian Judge|Mansi Malik|309|r:readerjsccascjgjnorthwest
Administrative Civil Judge and Additional Rent Controller|Gita|216|r:reader.acj.nw
Civil Judge|Vaibhav Kumar|310 A|r:reader.civiljudgenorthwest
Principal Judge, Family Court|Bhupesh Kumar|4|pjfc.northwest.rohini.courtno-4
Family Court|Hem Raj|7|jfc.northwest.rohini.courtno-7
@southwest
Principal District and Sessions Judge|Pankaj Gupta|611|w:PDSJRoom611
District Judge (Commercial Court)-01|Raj Kumar|603|w:DJ01CommercialRoom603
District Judge (Commercial Court)-02|Vinod Yadav|613|w:DJ02CommercialRoom613
District Judge (Commercial Court)-03|Rajeev Bansal|614|w:DJ03CommercialRoom614
District Judge (Commercial Court)-04|Ajay Gulati|509|DJ04CommercialRoom509
Mediation Centre, judge in charge|Hardeep Kaur|3rd floor, Admin Block|w:JudgeInchargeMediationCentre
District Judge-01|Manoj Kumar-II|615|w:ADJ01Room615
District Judge-02|Tavleen Kaur Mohi|605|w:ADJ02Room605
District Judge-03|Sanjay Khanagwal|602|w:ADJ03Room602
District Judge-04|Sumit Dalal|606|w:ADJ04Room606
District Judge-05|Abhitosh Pratap Singh Rathore|604|w:ADJ05Room604
Motor Accident Claims Tribunal-01|Dharmender Singh|3|w:POMACT01Room03
Motor Accident Claims Tribunal-02|Sudeep Raj Saini|2|w:POMACT02Room02
Additional Sessions Judge-01 (POCSO)|Rajat Goyal|503|w:ASJ01POCSORoom503
Additional Sessions Judge-02|Sushant Changotra|4|w:ASJ02Room510
Additional Sessions Judge-03|Jyoti Kler|616|w:ASJ03Room616
Additional Sessions Judge-04|Siddhartha Malik|515|w:ASJ04Room515
Additional Sessions Judge-05||511|w:ASJ05Room511
Additional Sessions Judge-06|Shilpi M. Jain|507|w:ASJ06Room507
Additional Sessions Judge (FTSC) (POCSO)-01|Vaibhav Mehta|504|w:ASJFTSCPOCSO01Room504
Additional Sessions Judge (FTSC) (POCSO)-02|Pawan Singh Rajawat|510|w:ASJFTSCPOCSO02Room04
Additional Sessions Judge (FTSC) (POCSO)-03|Shriya Agrawal|502|w:ASJFTSCPOCSO03Room502
Additional Sessions Judge (SFTC)|Rashmi Gupta|607|w:ASJSFTCRoom607
Additional Sessions Judge (FTSC) (RC)|Manoj Kumar Sharma|501|w:ASJFTSCRCRoom501
Additional Sessions Judge (FTC)|Swati Gupta-I|601|w:ASJFTCRoom601
Additional Sessions Judge (Electricity)|Rakesh Kumar-V|609|w:ASJElectricityRoom609
Special Judge (NDPS)-01|Deepak Wason|610|w:SpecialJudgeNDPSRoom610
Special Judge (NDPS)-02|Vijay Shankar|301|SplJudgeNDPS02Room301
Chief Judicial Magistrate||8|w:CMMRoom08
Additional Chief Judicial Magistrate|Paras Dalal|210|w:ACMMRoom210
Judicial Magistrate First Class-01|Saurabh Goyal|513|w:MM01Room513
Judicial Magistrate First Class-02|Deepika Yadav|10|w:MM02Room10
Judicial Magistrate First Class-03|Kritika Jain|11|w:MM03Room11
Judicial Magistrate First Class-04|Ajay Narwal|512|w:MM04Room12
Judicial Magistrate First Class-05|Vinod Kumar|9|w:MM05Room09
Judicial Magistrate First Class-06|Rahul Katare|514|w:MM06Room514
Judicial Magistrate First Class-07|Apoorv Gupta|6|w:MM07Room06
Judicial Magistrate First Class-08|Deeksha Sethi|309|w:MM08Room309
Judicial Magistrate First Class-09|Pankaj Rai|314|w:MM09Room314
Judicial Magistrate First Class-10|Rohit Kumar|316|w:MM10Room316
Judicial Magistrate First Class-11|Harjot Singh Aujla|5|w:MM11Room05
Judicial Magistrate First Class-12|Anuradha Sonker|508|JMFC12Room508
Judicial Magistrate First Class-13|Aditi Rao|505|JMFC13Room505
Judicial Magistrate First Class (Mahila Court)-01|Divya Arora|313|w:MM01MahilaCourtRoom313
Judicial Magistrate First Class (Mahila Court)-02|Priya Janghu|315|w:MM02MahilaCourtRoom315
Judicial Magistrate First Class (Mahila Court)-03|Ebbani Aggarwal|312|w:MM03MahilaCourtRoom312
Judicial Magistrate First Class (Mahila Court)-04|Apoorva Rana|311|w:MM04MahilaCourtRoom311
Judicial Magistrate First Class (Mahila Court)-05|Shubhi Gupta|310|w:MM05MahilaCourtRoom310
Judicial Magistrate First Class (Mahila Court)-06|Disha Langan|506|JMFCMahilaCourt06Room506
Municipal Magistrate|Shikha Mukesh Meena|202|w:MMMCDRoom202
Judicial Magistrate First Class (NI Act)-01|Surabhi Rastogi|203|w:MM01NIActRoom203
Judicial Magistrate First Class (NI Act)-02|Neha Saini|212|w:MM02NIActRoom212
Judicial Magistrate First Class (NI Act)-03|Azad Sehrawat|206|w:MM03NIActRoom206
Judicial Magistrate First Class (NI Act)-04|Neelmani Sharma|211|w:MM04NIActRoom211
Judicial Magistrate First Class (NI Act)-05|Shiv Kumar|213|w:MM05NIActRoom213
Judicial Magistrate First Class (NI Act)-06|Vinerjeet Kaur Sandhu|216|w:MM06NIActRoom216
Judicial Magistrate First Class (NI Act)-07|Isha Rana|214|w:MM07NIActRoom214
Judicial Magistrate First Class (NI Act)-08|Meena Chauhan|12|w:MM08NIActRoom215
Judicial Magistrate First Class (NI Act)-09|Nitesh Goel|7|w:MM09NIActRoom07
Judicial Magistrate First Class (NI Act)-10|Bhawna Rattan|215|JMFC10NIActRoom512
Digital Traffic Court|Mayank Singhal|608|w:dtc-southwestRoom608
Senior Civil Judge and Rent Controller||207|w:SCJRCRoom207
Judge, Small Causes Court, and Guardian Judge|Vaibhav Chaurasia|209|w:ASCJGJRoom209
Administrative Civil Judge and Additional Rent Controller|Sukhman Sandhu|201|w:ACJARCCCJRoom201
Civil Judge-01|Anubhav Sharma|208|w:CivilJudge01Room208
Civil Judge-02|Sarthak Panwar|205|w:CivilJudge02Room205
Civil Judge-03|Suneet Anand|204|w:CivilJudge03Room204
Juvenile Justice Board-VII|Chitranshi Arora||w:JJBVIIDwarka
Principal Judge, Family Court (HQs)|Vineeta Goyal|307|pjfc.southwest.dwk.courtno-307
Additional Principal Judge, Family Court|Vidya Prakash|302|southwest.dwk.courtno-302
Family Court-01|Niyay Bindu|303|jfc.southwest.dwk.courtno-303
@south
Principal District and Sessions Judge|Sanjeev Kumar Aggarwal|111|ddc.vc.south01
District Judge (Commercial Court)-01|Rakesh Pandit|012, Block I|ddc.vc.south11
District Judge (Commercial Court)-02|Saurabh Kulshreshtha|006, Block I|djcomm02-south
District Judge (Commercial Court)-03|Balwant Rai Bansal|017, Block I|djcomm03-south
District Judge (Commercial Court)-04 (Digital)|Sudesh Kumar|029, Block II|djcomm04dc-south
District Judge (Commercial Court)-05|Ajay Pandey|040, Block II|djcomm05-south
District Judge-01|Ambika Singh|004, Block I|reader.adj01south
District Judge-02|Arul Varma|015, Block I|ddc.vc.south13
District Judge-03||016, Block I|adj03-south
District Judge-04|Shreya Arora Mehta|031, Block II|ddc.vc.south14
District Judge-05|Subhash Kumar Mishra|019, Block I|adj05-south
Motor Accident Claims Tribunal|Anjani Mahajan|014|ddc.vc.south10
Additional Sessions Judge-01 (POCSO)|Mona Tardi Kerketta|302|ddc.vc.south06
Additional Sessions Judge-02 and Special Court (RPwD Act)|Samar Vishal|303|ddc.vc.south05
Additional Sessions Judge-03|Sonu Agnihotri|306|ddc.vc.south09
Additional Sessions Judge-04 (POCSO)|Manika|501|ddc.vc.south07
Additional Sessions Judge-05|Richa Parihar|201|asj05-south
Additional Sessions Judge-06|Pawan Kumar|511|asj06-south
Additional Sessions Judge (SFTC)|Niti Phutela|304|ddc.vc.south02
Additional Sessions Judge (FTSC) (POCSO)|Vinod Kumar Meena|605|asjftscpocso-st
Additional Sessions Judge (Electricity)|Purva Sareen|504|ddc.vc.south04
Special Judge (NDPS)|Dheeraj Mor|505|ddc.vc.south03
Additional Sessions Judge (FTC)-01|Hargurvarinder S. Jaggi|503|asjftc01-south
Additional Sessions Judge (FTC)-02|Shunali Gupta|502|asjftc02-south
Additional Sessions Judge (SC-RC)|Nabeela Wali|601|asjscrc-south
Additional Sessions Judge (SC-POCSO)|Rahul Bhatia|606|asjscpocso-south
Chief Judicial Magistrate||216|readercmmsouth
Additional Chief Judicial Magistrate|Tarunpreet Kaur|215|readeracmmsouth
Judicial Magistrate First Class-01|Shivli Talwar|214|readermm01south
Judicial Magistrate First Class-02|Bhanu Pratap Singh|213|readermm02south
Judicial Magistrate First Class-03|Devanshi Janmeja|212|readermm03south
Judicial Magistrate First Class-04|Chatinder Singh|211|readermm04south
Judicial Magistrate First Class-05|Shivam Gupta|003|mm05-south
Judicial Magistrate First Class-06|Yashdeep Chahal|008|mm06-south
Judicial Magistrate First Class (Mahila Court)-01|Aneeza Bishnoi|208|readermm01mahilacourtsouth
Judicial Magistrate First Class (Mahila Court)-02|Chhaya Tyagi|209|readermm02mahilacourtsouth
Judicial Magistrate First Class (Mahila Court)-03|Neetika Kapoor|012|readermm03mahilacourtsouth
Judicial Magistrate First Class (Mahila Court)-04|Sana Khan|006|readermm04mahilacourtsouth
Judicial Magistrate First Class (NI Act)-01|Radha Kulshreshtha|611|readermm01niasouth
Judicial Magistrate First Class (NI Act)-02|Ariba Khan|603|readermm02niasouth
Judicial Magistrate First Class (NI Act)-03|Ankita Bhatia|207|readermmnia03south
Judicial Magistrate First Class (NI Act)-04|Shiva Parashar|202|readermm04niasouth
Judicial Magistrate First Class (NI Act)-05|Nitin Shah|013, Block I|readermm05niasouth
Judicial Magistrate First Class (NI Act)-06|Archita Garg|035, Block II|mmniact06-south
Judicial Magistrate First Class (NI Act)-07|Jayanti Chander|036, Block II|mmniact07-south
Judicial Magistrate First Class (NI Act)-08|Akshay Sharma|037, Block II|mmniact08-south
Judicial Magistrate First Class (NI Act)-09|Sidhant Krishan Singh|024, Block II|nisouth01
Judicial Magistrate First Class (NI Act)-10|Sanghmitra|025, Block II|nisouth2
Judicial Magistrate First Class (NI Act)-11|Anshul Agnihotri|026, Block II|nisouth3
Digital Traffic Court|Kamaldeep Kaur|028, Block II|dtc01.south
Senior Civil Judge and Rent Controller|Pranav Joshi|001|reader.scjsouth
Judge, Small Causes Court, and Guardian Judge|Vinik Jain|003, Block I|reader.ascjsouth
Administrative Civil Judge and Additional Rent Controller|Shilpi Singh|204|reader.acjsouth
Civil Judge-01|Ankit Garg|009, Block I|reader.cj01south
Civil Judge-02|Harshal Negi|010, Block I|cj02-south
Principal Judge, Family Court|M.K. Nagpal|042, Block II|familycourtsfilingsouth
Family Court-01|Ranjeet Singh|041, Block II|jfc01-south
Family Court-02|Vandana Jain|043, Block II|jfc02-south
@southeast
Principal District and Sessions Judge|Hemani Malhotra|500|ddc.vc.southeast01
District Judge (Commercial Court)-01|Ravinder Bedi|018, Block I|ddc.vc.southeast02
District Judge (Commercial Court)-02|Lalit Kumar|014, Block I|ddc.vc.southeast03
District Judge (Commercial Court)-03|Vrinda Kumari|020, Block I|djcomm03-se
District Judge (Commercial Court)-04|Rakesh Kumar-II|021, Block I|djcomm04-se
District Judge (Commercial Court)-05|Neelam Singh|022, Block I|djcomm05-se
District Judge (Commercial Court)-06||023, Block I|djcomm06-se
District Judge (Commercial Court)-07 (Digital)|Tarun Sahrawat|030, Block II|djcommdc07-se
District Judge (Commercial Court)-08|Ravinder Singh-I|039, Block II|djcomm08-se
District Judge-01|Bhavna Kalia|616|adj01southeast
District Judge-02|Rajinder Singh|615|ddc.vc.southeast05
District Judge-03|Atul Ahlawat|316|ddc.vc.southeast06
District Judge-04|Pranjal Aneja|604|ddc.vc.southeast07
District Judge-05|Akash Jain|612|ddc.vc.southeast08
District Judge-06|Neha|310|adj06se
District Judge-07|Richa Gusain Solanki|001, Block I|adj07-southeast
Motor Accident Claims Tribunal-01|Sunil Beniwal|011|pomactse
Motor Accident Claims Tribunal-02|Aditi Garg|013|pomact02-se
Additional Sessions Judge-01 (POCSO)|Manu Vedwan|315|asj1southeast
Additional Sessions Judge-02 and Special Court (RPwD Act)|Sachin Jain|314|asj02southeast
Additional Sessions Judge-03|Anuj Aggarwal|313|ddc.vc.southeast13
Additional Sessions Judge-04|Anubhav Jain|311|ddc.vc.southeast15
Additional Sessions Judge-05|Mohammad Ehtesham|305|asj07-southeast
Additional Sessions Judge-06 (POCSO)|Jagminder Singh|309|asj06se
Special Judge (NDPS)|Kumar Rajat|312|asj04southeast
Additional Sessions Judge (FTSC) (POCSO)|Swati Sharma|308|asjftscpocso
Additional Sessions Judge (SC-POCSO)|Abhishek Kumar|607|asjscpocso-se
Additional Sessions Judge (SFTC)|Ankit Singla|301|asjftcsoutheast
Additional Sessions Judge (FTC)-01|Shivani Chauhan|613|asjftc01-se
Additional Sessions Judge (FTC)-02|Vinod Kumar Gautam|614|asjftc02-se
Additional Sessions Judge (SC-RC)|Vivek Kumar Gulia|608|asjscrc-se
Chief Judicial Magistrate|Abhinav Pandey|516|cmmsoutheast
Additional Chief Judicial Magistrate|Naina Gupta|515|acmmsoutheast515
Judicial Magistrate First Class-01|Rahul Jain|514|mm01secourt514
Judicial Magistrate First Class-02|Akansha Gautam|513|mm2saket
Judicial Magistrate First Class-03|Manuj Kaushal|512|mm03-southeast
Judicial Magistrate First Class-04|Nidhish Kumar Meena|010|metromegistrate04
Judicial Magistrate First Class-05|Shikha Chahal|510|mm5.sesaket
Judicial Magistrate First Class-06|Akhil Malik|509|mm06se
Judicial Magistrate First Class-07|Anam Rais Khan|508|mm07se
Judicial Magistrate First Class-08|Ravi|205|mm08se
Judicial Magistrate First Class-09|Deepakshi Rana|206|mm09southeast
Judicial Magistrate First Class-10|Kawal Singh|307|mm10sed
Judicial Magistrate First Class-11|Raj Kumar Singh|009|mmelevense
Judicial Magistrate First Class-12|Deepika Thakran|004|mm12-southeast
Judicial Magistrate First Class (Mahila Court)-01|Shivangi Vyas|506|mahilacourt01sed
Judicial Magistrate First Class (Mahila Court)-02|Kanika Handa|507|mmmahilacourt02sed
Judicial Magistrate First Class (Mahila Court)-03|Marilyn Joanna Khakha|005|mahilacourt03saket
Judicial Magistrate First Class (NI Act)-01|Poorva Mehra|610|mmniact01-se
Judicial Magistrate First Class (NI Act)-02|Shruti Sharma-I|609|mmniact02-se
Judicial Magistrate First Class (NI Act)-03|Aastha Sharma|007|mm03.niact.se
Judicial Magistrate First Class (NI Act)-04|Seema Meena|210|mm04.niact.se
Judicial Magistrate First Class (NI Act)-05|Shubhangi Srivastava|038, Block II|mmniact05-se
Judicial Magistrate First Class (NI Act)-06|Anurag Chhabra|032, Block II|nisoutheast1
Judicial Magistrate First Class (NI Act)-07|Mayank Aggarwal|033, Block II|nisoutheast2
Judicial Magistrate First Class (NI Act)-08|Surbhi Sharma|034, Block II|nisoutheast3
Digital Traffic Court|Nandini Garg|027, Block II|dtc-southeast
Senior Civil Judge and Rent Controller||002|scjrcsoutheast
Judge, Small Causes Court, and Guardian Judge|Manu Shree|002, Block I|ascjsoutheast
Administrative Civil Judge and Additional Rent Controller|Swayam Siddha Tripathi|203|acjsoutheast203
Civil Judge-01|Kashish Bajaj|007, Block I|cj1southeast
Civil Judge-02|Abhilasha Singh|008, Block I|cj02southeast
Civil Judge-03|Vidushi Garg|011, Block I|cj03-southeast
Principal Judge, Family Court|Savita Rao|046, Block II|familycourtsfilingsoutheast
Family Court-01|Monika Saroha|045, Block II|fcsecourt04
Family Court-02|Namrita Aggarwal|044, Block II|jfc02-southeast
@east
Principal District and Sessions Judge|Ashwani Kumar Sarpal|1|ddc.vc.east01
District Judge (Commercial Court)-01|Devender Kumar|209 NCB|ddc.vc.east02
District Judge (Commercial Court)-02|Ruby Alka Gupta|101 NCB|djcomm02-east
District Judge-01|Saumya Chauhan|109 NCB|ddc.vc.east11
District Judge-02|Shuchi Laler|108 NCB|ddc.vc.east07
District Judge-03|Charu Gupta|206 NCB|ddc.vc.east13
District Judge-04|Sandeep Kumar Sharma|103 NCB|adj04-east
District Judge-05|Honey|106 NCB|adj05-east
District Judge-06|Gaurav Gupta|107 NCB|adj06-east
Motor Accident Claims Tribunal|Pooja Jain|G-01 NCB|ddc.vc.east12
Additional Sessions Judge-01 (POCSO)|Somitra Kumar|78|ddc.vc.east14
Additional Sessions Judge-02|Sachin Sangwan|6|ddc.vc.east06
Additional Sessions Judge-03|Babita Puniya|10|ddc.vc.east08
Additional Sessions Judge-04 (Electricity)|Ashish Rastogi|21|ddc.vc.east04
Additional Sessions Judge-05|Vikram Bali|G-07 NCB|asj05-east
Additional Sessions Judge-06 (POCSO)|Abhishek Srivastava|77|ddc.vc.east10
Additional Sessions Judge (SFTC)|Anil Chandhel|74|ddc.vc.east03
Additional Sessions Judge (FTSC) (RC)|Vidhi Gupta Anand|73|ddc.vc.east05
Additional Sessions Judge (FTC)|Anurag Thakur|30|asjftc-east
Additional Sessions Judge (SC-RC)-01|Snigdha Sarvaria|69|asjscrc01-east
Additional Sessions Judge (SC-RC)-02|Anu Aggarwal|70|asjscrc02-east
Additional Sessions Judge (SC-POCSO)|Sujit Saurabh|76|asjscpocso-east
Special Judge (NDPS)|Ram Lal Meena|311|ddc.vc.east09
Chief Judicial Magistrate|Prigya Gupta|29|ddc.vc.east15
Additional Chief Judicial Magistrate|Rinku Jain|27|readeracmmeastkkd
Judicial Magistrate First Class-01|Pritu Raj|26|readermm1east
Judicial Magistrate First Class-02|Prerna Rai|15|readermm02east
Judicial Magistrate First Class-03|Sachin|16|readermm03east
Judicial Magistrate First Class-04|Satendra Pal Singh|32|readermm04east
Judicial Magistrate First Class-05|P. Bhargav Rao|3|readermm05east
Judicial Magistrate First Class-06|Amit Rana|12|jmfc06-east
Judicial Magistrate First Class-07|Sanya Singh|207 NCB|jmfc07-east
Judicial Magistrate First Class (Mahila Court)-01|Sonika|14|readermahilacourt01east
Judicial Magistrate First Class (Mahila Court)-02|Ritika Kansal|24|readermahilacourt02east
Judicial Magistrate First Class (NI Act)-01|Prithvi Joshi|408 NCB|readermmniacteast
Judicial Magistrate First Class (NI Act)-02|Shraddha Tripathi|407 NCB|nieast01
Municipal Magistrate|Sukhjeet Singh|104 NCB|readermm.municipal.east
Digital Traffic Court|Kunal Soni|403 NCB|dtc-east
Senior Civil Judge and Rent Controller|Vivek Beniwal|105 NCB|readerscjeast
Judge, Small Causes Court, and Guardian Judge|Saema Jain|406 NCB|readerascjeastkkd
Administrative Civil Judge and Additional Rent Controller|Nitish Kumar Sharma|23|readeracjeast
Civil Judge|Chakita Srivastava|102 NCB|cj-east
Juvenile Justice Board-IV|Sahil Khurmi|2nd floor|readerjjb04east
Juvenile Justice Board-V|Umang Joshi|3rd floor|readerjjb05east
Juvenile Justice Board-VI|Akanksha Garg|4th floor|readerjjb06shahdara
Principal Judge, Family Court|Surinder S. Rathi|Family Court 5|pjfc.east.kkd.courtno-5
Family Court-01|Bhawani Sharma|Family Court 1|jfc.east.kkd.courtno-1
Family Court-02|Hasan Anzar|Family Court 45|jfc02-east
@northeast
Principal District and Sessions Judge|Sanjay Garg-II|2|ddc.vc.northeast01
District Judge (Commercial Court)|Gorakh Nath Pandey|201 NCB|ddc.vc.northeast02
District Judge-01|Aashish Gupta|202 NCB|ddc.vc.northeast03
District Judge-02|Colette Rashmi Kujur|205 NCB|adj02-northeast
Motor Accident Claims Tribunal|Manish Sharma|G-03 NCB|ddc.vc.northeast08
Additional Sessions Judge-01 (POCSO)|Ritu Singh|75|ddc.vc.northeast04
Additional Sessions Judge-02 (SC-ST Act)|Twinkle Wadhwa|65|ddc.vc.northeast06
Additional Sessions Judge-03|Praveen Singh|56|ddc.vc.northeast07
Additional Sessions Judge-04|Babru Bhan|312|asj04-northeast
Special Judge (NDPS)|Nipun Awasthi|63|ddc.vc.northeast05
Additional Sessions Judge (SC-POCSO)-01|Sachin Sood|72|asjscpocso01-ne
Additional Sessions Judge (SC-POCSO)-02|Hem Singh|18|asjscpocso02-ne
Additional Sessions Judge (FTC)|Balwinder Singh|31|asjftc-northeast
Chief Judicial Magistrate|Tanya Bamniyal|68|readercmmnortheast
Additional Chief Judicial Magistrate|Tushar Gupta|66|ddc.vc.northeast14
Judicial Magistrate First Class-01|Kirandeep Kaur|5|readermm1northeast
Judicial Magistrate First Class-02|Anmol Nohria|52|ddc.vc.northeast12
Judicial Magistrate First Class-03|Norma Jain|22|ddc.vc.northeast13
Judicial Magistrate First Class-04|Isra Zaidi|64|mm04-northeast
Judicial Magistrate First Class (Mahila Court)-01|Rishika Srivastava|67|ddc.vc.northeast15
Judicial Magistrate First Class (Mahila Court)-02|Neha Garg|9|mahilacourt02-ne
Judicial Magistrate First Class (NI Act)|Sanjana Kasana|409 NCB|ninortheast1
Digital Traffic Court|Pranjali Prakash|404 NCB|dtc-northeast
Senior Civil Judge and Rent Controller|Tania Singh|204 NCB|readerscjnortheast
Judge, Small Causes Court, and Guardian Judge|Ajay Kumar Malik|203 NCB|readerascjnortheast
Administrative Civil Judge and Additional Rent Controller|Pranat Kumar Joshi|316|readeracjnortheast
Principal Judge, Family Court|Neera Bharihoke|Family Court 2|pjfc.northeast.kkd.courtno-2
Family Court-01|Harleen Singh|Family Court 3|jfc.north-east.kkd.courtno-3
Family Court-02|Naresh Kumar Laka|Family Court 48|jfc02-northeast
@shahdara
Principal District and Sessions Judge|Pawan Kumar Matto|47|ddc.vc.shahdara01
District Judge (Commercial Court)-01|Pritam Singh|301 NCB|ddc.vc.shahdara02
District Judge (Commercial Court)-02|Vipin Kumar Rai|208 NCB|readerdjcomm02shahdara
District Judge (Commercial Court)-03|Ramesh Kumar-II|303 NCB|djcomm03-shd
District Judge (Commercial Court)-04||304 NCB|djcomm04-shd
District Judge-01|Gaurav|302 NCB|ddc.vc.shahdara08
District Judge-02|Joginder Prakash Nahar|305 NCB|ddc.vc.shahdara06
District Judge-03|Vipin Kharb|G-08 NCB|adj03-shd
District Judge-04|Mukesh Kumar|306 NCB|adj04-shd
Motor Accident Claims Tribunal-01|Vijay Kumar Jha|G-02 NCB|ddc.vc.shahdara09
Motor Accident Claims Tribunal-02|Virender Singh|G-04 NCB|pomact02-shd
Additional Sessions Judge-01 (POCSO)|Himanshu Raman Singh|79|ddc.vc.shahdara12
Additional Sessions Judge-02 (SC-ST Act)|Charu Aggarwal|317|ddc.vc.shahdara04
Additional Sessions Judge-03|Sameer Bajpai|58|ddc.vc.shahdara05
Additional Sessions Judge-04|Munish Bansal|51|ddc.vc.shahdara03
Additional Sessions Judge-05|Sumedh Kumar Sethi|28|ddc.vc.shahdara11
Additional Sessions Judge-06 (POCSO)|Aakanksha Vyas|80|ddc.vc.shahdara07
Additional Sessions Judge-07|Harvinder Singh Johal|61|asj07-shd
Additional Sessions Judge (SC-POCSO)-01|Preeti Agarwala|71|asjscpocso01-shd
Additional Sessions Judge (SC-POCSO)-02|Ankur Jain-II|17|asjscpocso2-shd
Additional Sessions Judge (FTC)|Harvinder Singh|57|asjftc-shd
Special Judge (NDPS)|Vineet Kumar|11|spljudgendps-shd
Chief Judicial Magistrate|Mohit Sharma|59|ddc.vc.shahdara13
Additional Chief Judicial Magistrate|Manish Jain|62|ddc.vc.shahdara15
Judicial Magistrate First Class-01|Sukriti Jha|54|readermm01shahdara
Judicial Magistrate First Class-02|Abhinav Ahlawat|38|readermm02shahdara
Judicial Magistrate First Class-03|Rangat Ghirra|19|readermm03shahdara
Judicial Magistrate First Class-04|Ashish Kumar Meena|13|readermm04shahdara
Judicial Magistrate First Class-05|Anushtha Srivastava|7|readermm05shahdara
Judicial Magistrate First Class-06|Arushi Parwal|25|readermm06shahdara
Judicial Magistrate First Class-07|Isha Singh|4|mm07-shd
Judicial Magistrate First Class-08|Rahul Saini|G-06 NCB|jmfc08-shd
Judicial Magistrate First Class-09|Abhay Choudhary|20|jmfc09-shd
Judicial Magistrate First Class (Mahila Court)-01|Shipra Dhankar|55|readermc01shahdara
Judicial Magistrate First Class (Mahila Court)-02|Kanika Aggarwal|60|readermc02shahdara
Judicial Magistrate First Class (Mahila Court)-03|Pooja Suhag|8|readermc03shahdara
Judicial Magistrate First Class (NI Act)|Manisha Bhau|G-05 NCB|jmfcniact-shd
Digital Traffic Court|Komal|405 NCB|dtc-shahdara
Senior Civil Judge and Rent Controller|Pragati|307 NCB|ddc.vc.shahdara14
Judge, Small Causes Court, and Guardian Judge|Gaurav Sharma|308 NCB|readerascjshahdara
Administrative Civil Judge and Additional Rent Controller|Charu Asiwal|53|readeracjshahdara
Civil Judge-01|Gaurav Katariya|309 NCB|readercjshd
Civil Judge-02|Varun Chandra|401 NCB|cj02-shd
Civil Judge-03|Padma Ladol|402 NCB|cj03-shd
Principal Judge, Family Court|Nirja Bhatia|Family Court 4|pjfc.shahdara.kkd.courtno.4
Family Court-01|Chetna Singh|Family Court 46|jfc01-shd
Family Court-02|Vishal Singh|Family Court 50|jfc.shahdara.kkd.courtno-50
Family Court-03|Sharad Gupta|Family Court 49|jfc03-shd`;
