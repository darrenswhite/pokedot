interface TeamResult {
  name: string;
  team: {name: string}[];
}

const csvCell = (value: string): string => {
  // Keep user-supplied names from being interpreted as spreadsheet formulas.
  const prefix = /^[\t\r\n]|^\s*[=+\-@]/.test(value) ? "'" : '';
  return `"${prefix}${value.replace(/"/g, '""')}"`;
};

export const teamResultsCsv = (
  players: TeamResult[],
  poolCount: number
): string => {
  const pools = Array.from({length: poolCount}, (_, i) => i);
  const rows = [
    ['Name', ...pools.map(i => `#${i + 1}`)],
    ...players.map(player => [
      player.name,
      ...pools.map(i => player.team[i]?.name ?? ''),
    ]),
  ];

  return rows.map(row => row.map(csvCell).join(',')).join('\r\n');
};
