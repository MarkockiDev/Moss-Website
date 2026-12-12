// Opens the homepage in the visitor's language. Runs in the page's head, on the English page only.
// First the browser's own language, if the site has it; then the language of the country the computer's
// clock is set to, so nothing is looked up or stored anywhere. "?en" (the menu's English) stays in English.
(function () {
  var root = document.documentElement, q = location.search;
  if (root.lang !== 'en' || /[?&]en\b/.test(q)) return;
  var zones = {
    'pl': 'Europe/Warsaw Poland',
    'es': 'Europe/Madrid Africa/Ceuta Atlantic/Canary Africa/Malabo America/Mexico_City America/Cancun America/Merida America/Monterrey America/Matamoros America/Mazatlan America/Chihuahua America/Ojinaga America/Ciudad_Juarez America/Hermosillo America/Tijuana America/Bahia_Banderas America/Bogota America/Lima America/Santiago America/Punta_Arenas America/Coyhaique Pacific/Easter America/Buenos_Aires America/Cordoba America/Mendoza America/Catamarca America/Jujuy America/Caracas America/Guayaquil Pacific/Galapagos America/La_Paz America/Asuncion America/Montevideo America/Costa_Rica America/Panama America/Guatemala America/El_Salvador America/Tegucigalpa America/Managua America/Havana America/Santo_Domingo America/Puerto_Rico',
    'pt': 'Europe/Lisbon Atlantic/Madeira Atlantic/Azores America/Sao_Paulo America/Bahia America/Fortaleza America/Recife America/Maceio America/Belem America/Santarem America/Manaus America/Cuiaba America/Campo_Grande America/Porto_Velho America/Rio_Branco America/Boa_Vista America/Araguaina America/Eirunepe America/Noronha Africa/Luanda Africa/Maputo Africa/Bissau Atlantic/Cape_Verde Africa/Sao_Tome',
    'fr': 'Europe/Paris Europe/Monaco Europe/Luxembourg Indian/Reunion Indian/Mayotte Indian/Antananarivo Indian/Comoro America/Martinique America/Guadeloupe America/Cayenne America/Port-au-Prince Pacific/Noumea Pacific/Tahiti Africa/Abidjan Africa/Dakar Africa/Bamako Africa/Ouagadougou Africa/Lome Africa/Porto-Novo Africa/Niamey Africa/Conakry Africa/Douala Africa/Libreville Africa/Brazzaville Africa/Kinshasa Africa/Lubumbashi Africa/Bangui Africa/Ndjamena',
    'it': 'Europe/Rome Europe/Vatican Europe/San_Marino',
    'nl': 'Europe/Amsterdam Europe/Brussels',
    'tr': 'Europe/Istanbul Asia/Istanbul',
    'uk': 'Europe/Kiev Europe/Kyiv Europe/Uzhgorod Europe/Zaporozhye',
    'ar': 'Asia/Riyadh Asia/Kuwait Asia/Qatar Asia/Bahrain Asia/Dubai Asia/Muscat Asia/Aden Asia/Baghdad Asia/Amman Asia/Beirut Asia/Damascus Asia/Gaza Asia/Hebron Africa/Cairo Africa/Tripoli Africa/Tunis Africa/Algiers Africa/Casablanca Africa/El_Aaiun Africa/Khartoum Africa/Nouakchott',
    'hi': 'Asia/Kolkata Asia/Calcutta',
    'bn': 'Asia/Dhaka',
    'id': 'Asia/Jakarta Asia/Pontianak Asia/Makassar Asia/Jayapura',
    'vi': 'Asia/Ho_Chi_Minh Asia/Saigon',
    'ja': 'Asia/Tokyo',
    'ko': 'Asia/Seoul',
    'zh': 'Asia/Shanghai Asia/Urumqi',
    'zh-hant': 'Asia/Taipei Asia/Hong_Kong Asia/Macau'
  };
  function known(tag) {
    tag = String(tag || '').toLowerCase();
    if (/^zh/.test(tag)) return /hant|tw|hk|mo/.test(tag) ? 'zh-hant' : 'zh';
    tag = tag.split('-')[0];
    return zones[tag] ? tag : '';
  }
  var mine = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
  var zone = '', to = known(mine[0]);
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
  if (/^America\/Argentina\//.test(zone)) zone = 'America/Buenos_Aires';
  for (var k in zones) if (!to && zone && (' ' + zones[k] + ' ').indexOf(' ' + zone + ' ') > -1) to = k;
  if (!to) return;
  // Pass on the site the visitor came from, which the jump would otherwise hide from the visit counts.
  var from = document.referrer && new URL(document.referrer).host;
  if (from && from !== location.host && !/[?&]from=/.test(q)) q += (q ? '&' : '?') + 'from=' + encodeURIComponent(from);
  root.style.visibility = 'hidden';
  location.replace('/Moss-Website/' + to + '/' + q + location.hash);
})();
