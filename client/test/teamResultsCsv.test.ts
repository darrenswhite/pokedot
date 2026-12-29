import {strictEqual} from 'node:assert';
import {test} from 'node:test';

import {teamResultsCsv} from '../src/modules/team-generator/room/teamResultsCsv';

void test('keeps one row per player and one column per pool, including missing picks', () => {
  const csv = teamResultsCsv(
    [
      {name: 'Alex', team: [{name: 'First'}, {name: 'Second'}]},
      {name: 'Alex', team: [{name: 'Third'}]},
      {name: 'Sam', team: []},
    ],
    2
  );

  strictEqual(
    csv,
    [
      '"Name","#1","#2"',
      '"Alex","First","Second"',
      '"Alex","Third",""',
      '"Sam","",""',
    ].join('\r\n')
  );
});

void test('preserves Unicode, commas, embedded quotes and line breaks', () => {
  const csv = teamResultsCsv([{name: 'Zoë, "雪"', team: [{name: 'A\nB'}]}], 1);

  strictEqual(csv, '"Name","#1"\r\n"Zoë, ""雪""","A\nB"');
});

void test('treats formula-like nicknames as text', () => {
  for (const name of ['=1+2', '+123', '-1', '@A', '  =1', '\t123']) {
    strictEqual(
      teamResultsCsv([{name, team: []}], 1),
      `"Name","#1"\r\n"'${name}",""`
    );
  }
});
