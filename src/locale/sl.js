// Slovenian [sl]
import dayjs from 'dayjs'

function dual(n) {
  return (n % 100) == 2 // eslint-disable-line
}

function threeFour(n) {
  return (n % 100) == 3 || (n % 100) == 4 // eslint-disable-line
}

/* eslint-disable */
function translate(number, withoutSuffix, key, isFuture) {
  const result = `${number} `
  switch (key) {
    case 's': // a few seconds / in a few seconds / a few seconds ago
      return (isFuture || withoutSuffix) ? 'nekaj sekund' : 'nekaj sekundami'
    case 'm': // a minute / in a minute / a minute ago
      return withoutSuffix ? 'ena minuta' : 'eno minuto'
    case 'mm': // 9 minutes / in 9 minutes / 9 minutes ago
      if (dual(number)) {
        return ((withoutSuffix || isFuture) ? 'minuti' : 'minutama') + result
      }
      if (threeFour(number)) {
        return result + ((withoutSuffix || isFuture) ? 'minute' : 'minutami')
      }
      return result + ((isFuture || withoutSuffix) ? 'minut' : 'minutami')
    case 'h': // an hour / in an hour / an hour ago
      return withoutSuffix ? 'ena ura' : (isFuture ? 'eno uro' : 'eno uro')
    case 'hh': // 9 hours / in 9 hours / 9 hours ago
      if (dual(number)) {
        return ((withoutSuffix || isFuture) ? 'uri' : 'urama') + result
      }
      if (threeFour(number)) {
        return ((withoutSuffix || isFuture) ? 'ure' : 'urami') + result
      }
      return ((withoutSuffix || isFuture) ? 'ur' : 'urami') + result
    case 'd': // a day / in a day / a day ago
      return (withoutSuffix || isFuture) ? 'en dan' : 'enim dnem'
    case 'dd': // 9 days / in 9 days / 9 days ago
      if (dual(number)) {
        return result + ((isFuture || withoutSuffix) ? 'dneva' : 'dnevoma')
      }
      return result + ((withoutSuffix || isFuture) ? 'dni' : 'dnevi')
    case 'M': // a month / in a month / a month ago
      return (isFuture || withoutSuffix) ? 'en mesec' : 'enim mesecem'
    case 'MM': // 9 months / in 9 months / 9 months ago
      if (dual(number)) { // 2 minutes / in 2 minutes
        return ((withoutSuffix || isFuture) ? 'meseca' : 'mesecema') + result
      }
      if (threeFour(number)) {
        return result + ((isFuture || withoutSuffix) ? 'mesece' : 'meseci')
      }
      return result + ((isFuture || withoutSuffix) ? 'mesecev' : 'meseci')
    case 'y': // a year / in a year / a year ago
      return (withoutSuffix || isFuture) ? 'eno leto' : 'enim letom'
    case 'yy': // 9 years / in 9 years / 9 years ago
      if (dual(number)) { // 2 minutes / in 2 minutes
        return ((withoutSuffix || isFuture) ? 'leti' : 'letoma') + result
      }
      if (threeFour(number)) {
        return ((withoutSuffix || isFuture) ? 'leta' : 'leti') + result
      }
      return ((withoutSuffix || isFuture) ? 'let' : 'leti') + result
  }
}

/* eslint-enable */
const locale = {
  name: 'sl',
  weekdays: 'nedelja_ponedeljek_torek_sreda_četrtek_petek_sobota'.split('_'),
  months: 'januar_februar_marec_april_maj_junij_julij_avgust_september_oktober_november_december'.split('_'),
  weekStart: 1,
  weekdaysShort: 'ned._pon._tor._sre._čet._pet._sob.'.split('_'),
  monthsShort: 'jan._feb._mar._apr._maj._jun._jul._avg._sep._okt._nov._dec.'.split('_'),
  weekdaysMin: 'ne_po_to_sr_če_pe_so'.split('_'),
  ordinal: n => `${n}.`,
  formats: {
    LT: 'H:mm',
    LTS: 'H:mm:ss',
    L: 'DD.MM.YYYY',
    LL: 'D. MMMM YYYY',
    LLL: 'D. MMMM YYYY H:mm',
    LLLL: 'dddd, D. MMMM YYYY H:mm',
    l: 'D. M. YYYY'
  },
  relativeTime: {
    future: 'čez %s',
    past: 'pred %s',
    s: translate,
    m: translate,
    mm: translate,
    h: translate,
    hh: translate,
    d: translate,
    dd: translate,
    M: translate,
    MM: translate,
    y: translate,
    yy: translate
  }
}

dayjs.locale(locale, null, true)

export default locale
