/**
 * Ciné en famille : back office
 * Ce script lit et écrit dans le Google Sheet "Ciné en famille" et sert de passerelle vers TMDB
 * (affiches, synopsis, plateformes de streaming en France). Il est appelé par la page web.
 *
 * Réglages à faire dans Paramètres du projet > Propriétés du script :
 *   PIN       : code partagé par la famille (ex. 4 à 6 chiffres)
 *   TMDB_KEY  : clé d'API gratuite de themoviedb.org
 */

const SHEET_ID = '1nyJbsNjWBXPBNG8FxWaaXXp71cxNkVlMwsWZrFhp950';
const TZ = 'Europe/Paris';
const TABS = { watch: 'Watchlist', ideas: 'Idées de Claude', wish: 'Wishlists', log: 'Carnet', cat: 'Catalogue' };

// Colonnes de chaque onglet, par position (indépendant du texte des en-têtes)
const FIELDS = {
  watch: ['titre', 'genre', 'duree', 'horizon', 'statut', 'ou', 'derniere', 'note', 'remarques'],
  ideas: ['titre', 'genre', 'duree', 'horizon', 'fil', 'pourquoi', 'verdict', 'remarques'],
  wish: ['titre', 'par', 'pourquoi', 'verdict', 'remarques'],
  log: ['date', 'film', 'porte', 'martin', 'marion', 'nina', 'samuel', 'moyenne', 'scene', 'remarques'],
  cat: ['titre', 'tmdb', 'annee', 'affiche', 'synopsis', 'duree', 'abo', 'loc', 'maj', 'trailer', 'trailerLang', 'fond', 'logo', 'nue']
};
const CAT_HEADERS = ['Titre', 'TMDB id', 'Année', 'Affiche', 'Synopsis', 'Durée (min)', 'Abonnement', 'Location ou achat', 'Mis à jour', 'Bande-annonce', 'Langue bande-annonce', 'Image de fond', 'Logo', 'Affiche nue'];
const IMG = 'https://image.tmdb.org/t/p/w342';
const BACK = 'https://image.tmdb.org/t/p/w1280';
const LOGO = 'https://image.tmdb.org/t/p/w500';
const NUE = 'https://image.tmdb.org/t/p/w780';
const CACHE_DAYS = 7;
let catHeadersChecked_ = false;
let sheetLocale_ = null;

function sep_() {
  if (sheetLocale_ === null) sheetLocale_ = SpreadsheetApp.openById(SHEET_ID).getSpreadsheetLocale() || '';
  return String(sheetLocale_).indexOf('en') === 0 ? ',' : ';';
}

/* ---------- Points d'entrée web ---------- */

function doGet() {
  return json_({ ok: true, data: 'Ciné en famille : le script répond.' });
}

function doPost(e) {
  let out;
  try {
    const b = JSON.parse(e.postData.contents);
    checkPin_(b.pin);
    const lock = LockService.getScriptLock();
    lock.waitLock(25000);
    try {
      out = { ok: true, data: handle_(b) };
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    out = { ok: false, error: String(err && err.message ? err.message : err) };
  }
  return json_(out);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function prop_(k) {
  return PropertiesService.getScriptProperties().getProperty(k);
}

function checkPin_(pin) {
  const p = prop_('PIN');
  if (!p) throw new Error('Le code PIN n\'est pas défini dans les propriétés du script.');
  if (String(pin || '') !== String(p)) throw new Error('Code incorrect');
}

/* ---------- Actions ---------- */

function handle_(b) {
  switch (b.action) {
    case 'list': return readAll_();
    case 'setStatus': return setStatus_(b.titre, b.statut);
    case 'setIdeaVerdict': return setIdeaVerdict_(b.titre, b.verdict);
    case 'promoteIdea': return promoteIdea_(b.titre);
    case 'addFilm': return addFilm_(b);
    case 'addWish': return addWish_(b);
    case 'logViewing': return logViewing_(b);
    case 'markSeen': return markSeen_(b);
    case 'searchTmdb': return searchTmdb_(b.q);
    case 'setCatalogue': return setCatalogue_(b.titre, b.tmdbId);
    case 'refreshCatalogue': return refreshCatalogue_(b.max || 30, !!b.force);
    default: throw new Error('Action inconnue : ' + b.action);
  }
}

/* ---------- Lecture ---------- */

function ss_() {
  return SpreadsheetApp.openById(SHEET_ID);
}

function sheet_(key) {
  const ss = ss_();
  let sh = ss.getSheetByName(TABS[key]);
  if (!sh && key === 'cat') {
    sh = ss.insertSheet(TABS.cat);
    sh.getRange(1, 1, 1, CAT_HEADERS.length).setValues([CAT_HEADERS]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  if (!sh) throw new Error('Onglet introuvable : ' + TABS[key]);
  if (key === 'cat' && !catHeadersChecked_) {
    if (sh.getRange(1, 10).getValue() === '') sh.getRange(1, 10).setValue('Bande-annonce');
    if (sh.getRange(1, 11).getValue() === '') sh.getRange(1, 11).setValue('Langue bande-annonce');
    if (sh.getRange(1, 12).getValue() === '') sh.getRange(1, 12).setValue('Image de fond');
    if (sh.getRange(1, 13).getValue() === '') sh.getRange(1, 13).setValue('Logo');
    if (sh.getRange(1, 14).getValue() === '') sh.getRange(1, 14).setValue('Affiche nue');
    catHeadersChecked_ = true;
  }
  return sh;
}

function cell_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  return v;
}

function readTab_(key) {
  const sh = sheet_(key);
  const last = sh.getLastRow();
  if (last < 2) return [];
  const fields = FIELDS[key];
  const vals = sh.getRange(2, 1, last - 1, fields.length).getValues();
  const out = [];
  vals.forEach(function (row, i) {
    if (row.every(function (c) { return c === '' || c === null; })) return;
    const o = { _row: i + 2 };
    fields.forEach(function (f, j) { o[f] = cell_(row[j]); });
    out.push(o);
  });
  return out;
}

function readAll_() {
  return {
    watch: readTab_('watch'),
    ideas: readTab_('ideas'),
    wish: readTab_('wish'),
    log: readTab_('log'),
    cat: readTab_('cat')
  };
}

/* ---------- Écriture : Watchlist, Idées, Wishlists ---------- */

function findRow_(key, titre, field) {
  const sh = sheet_(key);
  const last = sh.getLastRow();
  if (last < 2) return { sh: sh, row: -1 };
  const col = FIELDS[key].indexOf(field || 'titre') + 1;
  const vals = sh.getRange(2, col, last - 1, 1).getValues();
  const t = String(titre).trim().toLowerCase();
  for (let i = 0; i < vals.length; i++) {
    if (String(vals[i][0]).trim().toLowerCase() === t) return { sh: sh, row: i + 2 };
  }
  return { sh: sh, row: -1 };
}

function setStatus_(titre, statut) {
  const ok = ['À voir', 'Vu en famille', 'À revoir', 'Vu'];
  if (ok.indexOf(statut) < 0) throw new Error('Statut inconnu : ' + statut);
  const f = findRow_('watch', titre);
  if (f.row < 0) throw new Error('Film introuvable dans la Watchlist : ' + titre);
  const cell = f.sh.getRange(f.row, FIELDS.watch.indexOf('statut') + 1);
  cell.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(ok, true).setAllowInvalid(false).build());
  cell.setValue(statut);
  return { titre: titre, statut: statut };
}

function markSeen_(b) {
  if (!b.titre) throw new Error('Titre manquant');
  if (findRow_('watch', b.titre).row < 0) {
    if (findRow_('ideas', b.titre).row > 0) promoteIdea_(b.titre);
    else addFilmRow_({ titre: b.titre, genre: b.genre, duree: b.duree, horizon: b.horizon || 'Maintenant', statut: 'À voir' });
  }
  return setStatus_(b.titre, 'Vu');
}

function setIdeaVerdict_(titre, verdict) {
  const f = findRow_('ideas', titre);
  if (f.row < 0) throw new Error('Idée introuvable : ' + titre);
  f.sh.getRange(f.row, FIELDS.ideas.indexOf('verdict') + 1).setValue(verdict);
  return { titre: titre, verdict: verdict };
}

function addFilmRow_(o) {
  const sh = sheet_('watch');
  if (findRow_('watch', o.titre).row > 0) throw new Error('Ce film est déjà dans la Watchlist.');
  const r = sh.getLastRow() + 1;
  // met en forme comme la ligne précédente (menus déroulants compris)
  if (r > 2) {
    const src = sh.getRange(r - 1, 1, 1, 9);
    const dst = sh.getRange(r, 1, 1, 9);
    src.copyTo(dst, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
    src.copyTo(dst, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION, false);
  }
  sh.getRange(r, 1, 1, 6).setValues([[o.titre, o.genre || '', o.duree || '', o.horizon || 'Maintenant', o.statut || 'À voir', '']]);
  const s = sep_();
  sh.getRange(r, 7).setFormula('=IF(COUNTIF(Carnet!$B$2:$B' + s + 'A' + r + ')=0' + s + '""' + s + 'MAXIFS(Carnet!$A$2:$A' + s + 'Carnet!$B$2:$B' + s + 'A' + r + '))');
  sh.getRange(r, 8).setFormula('=IFERROR(AVERAGEIF(Carnet!$B$2:$B' + s + 'A' + r + s + 'Carnet!$H$2:$H)' + s + '"")');
  sh.getRange(r, 9).setValue(o.remarques || '');
  return r;
}

function addFilm_(b) {
  if (!b.titre) throw new Error('Titre manquant');
  addFilmRow_({
    titre: b.titre, genre: b.genre, duree: b.duree, horizon: b.horizon,
    statut: b.statut, remarques: b.remarques
  });
  try { upsertCatalogue_(b.titre, b.tmdbId); } catch (e) { /* le catalogue pourra être complété plus tard */ }
  return { titre: b.titre };
}

function promoteIdea_(titre) {
  const f = findRow_('ideas', titre);
  if (f.row < 0) throw new Error('Idée introuvable : ' + titre);
  const v = f.sh.getRange(f.row, 1, 1, FIELDS.ideas.length).getValues()[0];
  const o = {};
  FIELDS.ideas.forEach(function (k, i) { o[k] = v[i]; });
  if (findRow_('watch', titre).row < 0) {
    addFilmRow_({ titre: o.titre, genre: o.genre, duree: o.duree, horizon: o.horizon, statut: 'À voir', remarques: o.remarques });
  }
  f.sh.getRange(f.row, FIELDS.ideas.indexOf('verdict') + 1).setValue('Ajouté à la Watchlist');
  return { titre: titre };
}

function addWish_(b) {
  if (!b.titre) throw new Error('Titre manquant');
  const sh = sheet_('wish');
  // première ligne libre à partir de la ligne 3 (la ligne 2 est l'exemple grisé)
  const last = Math.max(sh.getLastRow(), 2);
  const r = last + 1;
  sh.getRange(r, 1, 1, 3).setValues([[b.titre, b.par || '', b.pourquoi || '']]);
  try { upsertCatalogue_(b.titre, b.tmdbId); } catch (e) { /* idem */ }
  return { titre: b.titre };
}

/* ---------- Écriture : Carnet ---------- */

function noteVal_(v) {
  const n = Number(v);
  return v === '' || v === null || v === undefined || isNaN(n) || n < 1 || n > 5 ? '' : n;
}

function logViewing_(b) {
  if (!b.titre) throw new Error('Titre manquant');
  const sh = sheet_('log');
  const last = Math.max(sh.getLastRow(), 2);
  const n = b.notes || {};
  const date = b.date ? Utilities.parseDate(b.date, TZ, 'yyyy-MM-dd') : new Date();
  const dateStr = Utilities.formatDate(date, TZ, 'yyyy-MM-dd');
  const notes = [noteVal_(n.martin), noteVal_(n.marion), noteVal_(n.nina), noteVal_(n.samuel)];
  const noteSame = function (a, c) {
    const empty = function (v) { return v === '' || v === null || v === undefined || Number(v) === 0; };
    return empty(a) && empty(c) ? true : Number(a) === Number(c);
  };
  if (last >= 2) {
    const vals = sh.getRange(2, 1, last - 1, 10).getValues();
    const filled = [];
    for (let i = 0; i < vals.length; i++) {
      if (String(vals[i][1]).trim() !== '') filled.push({ row: i + 2, v: vals[i] });
    }
    const recent = filled.slice(-10);
    for (let i = recent.length - 1; i >= 0; i--) {
      const v = recent[i].v;
      const rowDate = v[0] instanceof Date ? Utilities.formatDate(v[0], TZ, 'yyyy-MM-dd') : String(v[0] || '');
      if (String(v[1]).trim() === String(b.titre).trim()
          && rowDate === dateStr
          && noteSame(v[3], notes[0]) && noteSame(v[4], notes[1]) && noteSame(v[5], notes[2]) && noteSame(v[6], notes[3])
          && String(v[2] || '') === String(b.porte || '')
          && String(v[8] || '') === String(b.scene || '')) {
        return { titre: b.titre, ligne: recent[i].row, doublon: true };
      }
    }
  }
  // le film doit exister dans la Watchlist (menu déroulant du Carnet)
  if (findRow_('watch', b.titre).row < 0) {
    if (findRow_('ideas', b.titre).row > 0) promoteIdea_(b.titre);
    else addFilmRow_({ titre: b.titre, genre: b.genre, duree: b.duree, horizon: b.horizon || 'Maintenant', statut: 'À voir' });
  }
  // première ligne dont la colonne Film est vide, à partir de la ligne 3
  let r = 3;
  const films = last >= 3 ? sh.getRange(3, 2, last - 2, 1).getValues() : [];
  while (r - 3 < films.length && String(films[r - 3][0]).trim() !== '') r++;
  sh.getRange(r, 1, 1, 7).setValues([[
    date, b.titre, b.porte || '', notes[0], notes[1], notes[2], notes[3]
  ]]);
  sh.getRange(r, 9, 1, 2).setValues([[b.scene || '', b.remarques || '']]);
  const h = sh.getRange(r, 8);
  if (!h.getFormula()) {
    h.setFormula('=IF(COUNT(D' + r + ':G' + r + ')=0' + sep_() + '""' + sep_() + 'ROUND(AVERAGE(D' + r + ':G' + r + ')' + sep_() + '1))');
  }
  setStatus_(b.titre, 'Vu en famille');
  return { titre: b.titre, ligne: r };
}

/* ---------- TMDB : affiches, synopsis, plateformes ---------- */

function tmdb_(path, params) {
  const key = prop_('TMDB_KEY');
  if (!key) throw new Error('La clé TMDB_KEY n\'est pas définie dans les propriétés du script.');
  const q = Object.assign({ language: 'fr-FR' }, params || {});
  const opts = { muteHttpExceptions: true };
  if (key.length > 40) {
    opts.headers = { Authorization: 'Bearer ' + key }; // jeton de lecture v4
  } else {
    q.api_key = key;
  }
  const qs = Object.keys(q).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
  const r = UrlFetchApp.fetch('https://api.themoviedb.org/3' + path + '?' + qs, opts);
  if (r.getResponseCode() !== 200) throw new Error('TMDB a répondu ' + r.getResponseCode());
  return JSON.parse(r.getContentText());
}

function searchTmdb_(q) {
  if (!q || String(q).trim().length < 2) return [];
  const d = tmdb_('/search/movie', { query: q, include_adult: 'false' });
  return (d.results || []).slice(0, 8).map(function (m) {
    return {
      id: m.id,
      titre: m.title,
      annee: (m.release_date || '').slice(0, 4),
      affiche: m.poster_path ? IMG + m.poster_path : '',
      synopsis: m.overview || ''
    };
  });
}

function names_(list) {
  const seen = {};
  const out = [];
  (list || []).forEach(function (p) {
    if (p && p.provider_name && !seen[p.provider_name]) { seen[p.provider_name] = 1; out.push(p.provider_name); }
  });
  return out;
}

function fetchMovie_(titre, tmdbId) {
  let id = tmdbId;
  if (!id) {
    const s = tmdb_('/search/movie', { query: titre, include_adult: 'false' });
    if (!s.results || !s.results.length) return null;
    id = s.results[0].id;
  }
  const d = tmdb_('/movie/' + id, { append_to_response: 'watch/providers,videos,images', include_video_language: 'fr,en', include_image_language: 'fr,en,null' });
  const fr = ((d['watch/providers'] || {}).results || {}).FR || {};
  const orig = d.original_language;
  let results = ((d.videos || {}).results || []).slice();
  if (orig && orig !== 'fr' && orig !== 'en') {
    let hasLang = false;
    for (let i = 0; i < results.length; i++) {
      if (results[i] && results[i].iso_639_1 === orig) { hasLang = true; break; }
    }
    if (!hasLang) {
      try {
        const extra = tmdb_('/movie/' + id + '/videos', { include_video_language: orig });
        results = results.concat(extra.results || []);
      } catch (e) { /* langue originale indisponible : on garde fr/en */ }
    }
  }
  const vids = results.filter(function (v) {
    return v.site === 'YouTube' && v.type === 'Trailer';
  });
  const langs = orig === 'fr' ? ['fr', 'en'] : [orig, 'en', 'fr'];
  let chosen = null;
  for (let L = 0; L < langs.length && !chosen; L++) {
    const lang = langs[L];
    if (!lang) continue;
    let fallback = null;
    for (let i = 0; i < vids.length; i++) {
      if (vids[i].iso_639_1 !== lang || !vids[i].key) continue;
      if (vids[i].official) { chosen = vids[i]; break; }
      if (!fallback) fallback = vids[i];
    }
    if (!chosen && fallback) chosen = fallback;
  }
  return {
    titre: titre,
    tmdb: d.id,
    annee: (d.release_date || '').slice(0, 4),
    affiche: d.poster_path ? IMG + d.poster_path : '',
    synopsis: d.overview || '',
    duree: d.runtime || '',
    abo: names_((fr.flatrate || []).concat(fr.free || [], fr.ads || [])).join(' | '),
    loc: names_((fr.rent || []).concat(fr.buy || [])).join(' | '),
    maj: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'),
    trailer: chosen ? chosen.key : '-',
    trailerLang: chosen ? (chosen.iso_639_1 || '-') : '-',
    fond: d.backdrop_path ? BACK + d.backdrop_path : '-',
    logo: (function () {
      const logos = ((d.images || {}).logos || []).filter(function (im) {
        return im && im.file_path && String(im.file_path).slice(-4) === '.png';
      });
      const logoLangs = ['fr', 'en'];
      if (orig && logoLangs.indexOf(orig) < 0) logoLangs.push(orig);
      logoLangs.push(null);
      for (let L = 0; L < logoLangs.length; L++) {
        const lang = logoLangs[L];
        let best = null;
        for (let i = 0; i < logos.length; i++) {
          const imLang = logos[i].iso_639_1 == null ? null : logos[i].iso_639_1;
          if (imLang !== lang) continue;
          if (!best || Number(logos[i].vote_average || 0) > Number(best.vote_average || 0)) best = logos[i];
        }
        if (best) return LOGO + best.file_path;
      }
      return '-';
    })(),
    nue: (function () {
      const posters = ((d.images || {}).posters || []).filter(function (im) {
        return im && im.file_path && im.iso_639_1 == null;
      });
      let best = null;
      for (let i = 0; i < posters.length; i++) {
        const va = Number(posters[i].vote_average || 0);
        const vc = Number(posters[i].vote_count || 0);
        if (!best) { best = posters[i]; continue; }
        const bva = Number(best.vote_average || 0);
        const bvc = Number(best.vote_count || 0);
        if (va > bva || (va === bva && vc > bvc)) best = posters[i];
      }
      return best ? NUE + best.file_path : '-';
    })()
  };
}

function upsertCatalogue_(titre, tmdbId) {
  const e = fetchMovie_(titre, tmdbId);
  if (!e) return null;
  const sh = sheet_('cat');
  const row = FIELDS.cat.map(function (k) { return e[k]; });
  const f = findRow_('cat', titre);
  if (f.row > 0) sh.getRange(f.row, 1, 1, row.length).setValues([row]);
  else sh.getRange(sh.getLastRow() + 1, 1, 1, row.length).setValues([row]);
  return e;
}

function stubCatalogue_(titre) {
  const sh = sheet_('cat');
  const row = [titre, '', '', '', '', '', '', '', Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'), '-', '-', '-', '-', '-'];
  const f = findRow_('cat', titre);
  if (f.row > 0) sh.getRange(f.row, 1, 1, row.length).setValues([row]);
  else sh.getRange(sh.getLastRow() + 1, 1, 1, row.length).setValues([row]);
}

function setCatalogue_(titre, tmdbId) {
  if (!tmdbId) throw new Error('Identifiant TMDB manquant');
  const e = upsertCatalogue_(titre, tmdbId);
  if (!e) throw new Error('Film introuvable sur TMDB');
  return e;
}

function allTitles_() {
  const t = {};
  readTab_('watch').forEach(function (r) { if (r.titre) t[r.titre] = 1; });
  readTab_('ideas').forEach(function (r) { if (r.titre && r.verdict === 'À examiner') t[r.titre] = 1; });
  readTab_('wish').forEach(function (r) { if (r.titre && String(r.titre).indexOf('Exemple') !== 0) t[r.titre] = 1; });
  return Object.keys(t);
}

/** Met à jour les films absents du catalogue ou périmés (plus de 7 jours), par lots. */
function refreshCatalogue_(max, force) {
  const known = {};
  readTab_('cat').forEach(function (r) { known[r.titre] = r; });
  // avec force : tout ce qui n'a pas été mis à jour aujourd'hui ; sinon, ce qui a plus de 7 jours
  const limit = new Date();
  if (!force) limit.setDate(limit.getDate() - CACHE_DAYS);
  const limitStr = Utilities.formatDate(limit, TZ, 'yyyy-MM-dd');
  const todo = allTitles_().filter(function (t) {
    const row = known[t];
    if (!row) return true;
    if (String(row.maj) < limitStr) return true;
    // trailer, trailerLang, fond, logo ou nue vide, null ou absent : retraiter même si déjà mis à jour aujourd'hui ; '-' = déjà cherché
    const empty = function (v) { return v === '' || v === null || v === undefined; };
    return empty(row.trailer) || empty(row.trailerLang) || empty(row.fond) || empty(row.logo) || empty(row.nue);
  });
  let done = 0;
  const failed = [];
  for (let i = 0; i < todo.length && done < max; i++) {
    try {
      if (!upsertCatalogue_(todo[i], known[todo[i]] && known[todo[i]].tmdb ? known[todo[i]].tmdb : undefined)) {
        failed.push(todo[i]);
        stubCatalogue_(todo[i]); // film introuvable : on le note pour ne pas le rechercher en boucle
      }
    } catch (e) {
      failed.push(todo[i]);
    }
    done++;
  }
  return { traites: done, restants: Math.max(0, todo.length - done), introuvables: failed };
}

/* ---------- Mise à jour automatique (à lancer une fois) ---------- */

/** Crée un déclencheur qui actualise les plateformes chaque lundi matin. */
function installerDeclencheurHebdo() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'majHebdo') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('majHebdo').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(6).create();
}

function majHebdo() {
  refreshCatalogue_(150, true);
}
