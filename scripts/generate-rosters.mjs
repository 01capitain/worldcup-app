import fs from 'node:fs';

const SOURCE_URL = 'https://en.wikipedia.org/wiki/2026_FIFA_World_Cup_squads';

const teamHeadings = {
  Mexico: 'MEX',
  'South Korea': 'KOR',
  'South Africa': 'RSA',
  'Czech Republic': 'CZE',
  Canada: 'CAN',
  Switzerland: 'SUI',
  Qatar: 'QAT',
  'Bosnia and Herzegovina': 'BIH',
  Brazil: 'BRA',
  Morocco: 'MAR',
  Scotland: 'SCO',
  Haiti: 'HAI',
  'United States': 'USA',
  Australia: 'AUS',
  Paraguay: 'PAR',
  Turkey: 'TUR',
  Germany: 'GER',
  Ecuador: 'ECU',
  'Ivory Coast': 'CIV',
  Curaçao: 'CUW',
  Netherlands: 'NED',
  Japan: 'JPN',
  Tunisia: 'TUN',
  Sweden: 'SWE',
  Belgium: 'BEL',
  Iran: 'IRN',
  Egypt: 'EGY',
  'New Zealand': 'NZL',
  Spain: 'ESP',
  Uruguay: 'URU',
  'Saudi Arabia': 'KSA',
  'Cape Verde': 'CPV',
  France: 'FRA',
  Senegal: 'SEN',
  Norway: 'NOR',
  Iraq: 'IRQ',
  Argentina: 'ARG',
  Austria: 'AUT',
  Algeria: 'ALG',
  Jordan: 'JOR',
  Portugal: 'POR',
  Colombia: 'COL',
  Uzbekistan: 'UZB',
  'DR Congo': 'COD',
  England: 'ENG',
  Croatia: 'CRO',
  Panama: 'PAN',
  Ghana: 'GHA',
};

const positionLabels = {
  GK: 'Torwart',
  DF: 'Abwehr',
  MF: 'Mittelfeld',
  FW: 'Angriff',
};

function decodeHtml(value) {
  return value
    .replace(/&#(\d+);/g, (_, number) => String.fromCharCode(Number(number)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, number) => String.fromCharCode(parseInt(number, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#95;/g, '_')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function stripHtml(value) {
  return decodeHtml(
    value
      .replace(/<style[\s\S]*?<\/style>/g, '')
      .replace(/<script[\s\S]*?<\/script>/g, '')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function headingId(name) {
  return name.replace(/&/g, '&amp;').replace(/ /g, '_');
}

function extractPlayers(html, teamName) {
  const id = headingId(teamName);
  let heading = html.indexOf(`<h3 id="${id}">`);
  if (heading === -1) {
    heading = html.indexOf(`<h3 id="${teamName}">`);
  }
  if (heading === -1) {
    throw new Error(`Missing heading for ${teamName}`);
  }

  const tableStart = html.indexOf('<table', heading);
  const tableEnd = html.indexOf('</table>', tableStart);
  if (tableStart === -1 || tableEnd === -1) {
    throw new Error(`Missing roster table for ${teamName}`);
  }

  const table = html.slice(tableStart, tableEnd);
  const players = [];
  const rowPattern = /<tr class="nat-fs-player">([\s\S]*?)<\/tr>/g;
  let rowMatch;

  while ((rowMatch = rowPattern.exec(table))) {
    const row = rowMatch[1];
    const numberMatch = row.match(/<td[^>]*>\s*([0-9]+)\s*<\/td>/);
    const positionMatch = row.match(/<td[^>]*>[\s\S]*?>(GK|DF|MF|FW)<\/a>[\s\S]*?<\/td>/);
    const nameMatch =
      row.match(/<th[^>]*scope="row"[^>]*>([\s\S]*?)<\/th>/) ??
      row.match(/<th[^>]*>([\s\S]*?)<\/th>/);

    if (!numberMatch || !positionMatch || !nameMatch) {
      continue;
    }

    const name = stripHtml(nameMatch[1]).replace(/\s*\(\s*captain\s*\)\s*/i, '').trim();
    players.push({
      jerseyNumber: Number(numberMatch[1]),
      name,
      primaryPosition: positionLabels[positionMatch[1]] ?? positionMatch[1],
    });
  }

  if (players.length < 23 || players.length > 26) {
    throw new Error(`${teamName} has ${players.length} extracted players`);
  }

  return players;
}

const response = await fetch(SOURCE_URL);
if (!response.ok) {
  throw new Error(`Could not fetch source: HTTP ${response.status}`);
}

const html = await response.text();
const rosters = {};

for (const [teamName, code] of Object.entries(teamHeadings)) {
  rosters[code] = {
    players: extractPlayers(html, teamName),
  };
}

const schedule = JSON.parse(fs.readFileSync('src/data/schedule.json', 'utf8'));
const scheduleCodes = Object.keys(schedule.teams);
const missing = scheduleCodes.filter((code) => !rosters[code]);
const extra = Object.keys(rosters).filter((code) => !schedule.teams[code]);

if (missing.length || extra.length) {
  throw new Error(`Roster code mismatch: missing=${missing.join(',')} extra=${extra.join(',')}`);
}

const output = {
  _README:
    'Aktuelle WM-2026-Kader je Team-Kürzel. jerseyNumber ist die Rückennummer; primaryPosition ist die Hauptposition aus der veröffentlichten Kaderliste.',
  _source: SOURCE_URL,
  _sourceNote:
    'Wikipedia-Seite mit Kaderlisten nach offiziellen FIFA-Listen; Stand beim Abruf: 2026-06-09.',
  rosters,
};

fs.writeFileSync('src/data/rosters.json', `${JSON.stringify(output, null, 2)}\n`);

console.log(
  JSON.stringify(
    {
      teams: Object.keys(rosters).length,
      players: Object.values(rosters).reduce((total, roster) => total + roster.players.length, 0),
    },
    null,
    2,
  ),
);
