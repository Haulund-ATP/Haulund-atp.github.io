// Omregning mellem timer:minutter og timer i 100-dele (decimaltimer).
// Regel (samme som omregningstabellen): 100-dele = minutter / 60, afrundet til 2 decimaler.
// Alt regnes i hele minutter og hele hundrededele, så der ikke opstår kommatalsfejl.

/** Fortolker et tal skrevet med komma eller punktum. Tom tekst giver 0. Ugyldigt giver NaN. */
export function parseTal(tekst) {
  const s = String(tekst ?? '').trim().replace(/\s+/g, '').replace(',', '.');
  if (s === '') return 0;
  if (!/^\d*\.?\d*$/.test(s) || s === '.') return NaN;
  return Number(s);
}

/** Minutter i alt -> hundrededele i alt (heltal). 45 -> 75, 465 -> 775. */
export function minutterTilHundrededele(minutter) {
  return Math.round((minutter * 100) / 60);
}

/** Hundrededele i alt -> minutter i alt (heltal, afrundet til nærmeste minut). 75 -> 45. */
export function hundrededeleTilMinutter(hundrededele) {
  return Math.round((hundrededele * 60) / 100);
}

/** Timer og minutter -> decimaltimer som tal med 2 decimaler. (7, 45) -> 7.75 */
export function tilDecimaltimer(timer, minutter) {
  return minutterTilHundrededele(timer * 60 + minutter) / 100;
}

/** Decimaltimer -> { timer, minutter }. 7.75 -> { timer: 7, minutter: 45 } */
export function fraDecimaltimer(decimaltimer) {
  const minutterIalt = hundrededeleTilMinutter(Math.round(decimaltimer * 100));
  return { timer: Math.floor(minutterIalt / 60), minutter: minutterIalt % 60 };
}

/** Dansk talformat med 2 decimaler: 7.75 -> "7,75", 1234.5 -> "1.234,50" */
export function formatDecimal(tal) {
  return tal.toLocaleString('da-DK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** Opslagstabellen: 1-60 minutter -> 100-dele. */
export function opslagstabel() {
  return Array.from({ length: 60 }, (_, i) => {
    const minutter = i + 1;
    return { minutter, hundrededele: minutterTilHundrededele(minutter) / 100 };
  });
}
