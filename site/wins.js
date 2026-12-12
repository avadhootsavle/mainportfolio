// Add one record for each new win. The scene, selection buttons, scoreboard,
// terminal and detail panels all read this collection. Keep IDs unique and
// stable. Leave unconfirmed college names and dates empty.
export const wins = [
  { id: 'hackathon-1', title: 'First hackathon', place: 1, college: '', date: '' },
  { id: 'hackathon-2', title: 'Second hackathon', place: 2, college: '', date: '' },
  { id: 'hackathon-3', title: 'Third hackathon', place: 2, college: '', date: '' },
];

export function placeLabel(place) {
  const teen = place % 100;
  const suffix = teen >= 11 && teen <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[place % 10] || 'th');
  return `${place}${suffix}`;
}

export function winSummary(collection = wins) {
  if (!collection.length) return 'The next hackathon adventure is ahead.';
  return `${collection.length} hackathon ${collection.length === 1 ? 'win' : 'wins'}: ${collection.map(win => `${win.title} — ${placeLabel(win.place)} place${win.college ? ` at ${win.college}` : ''}`).join('; ')}.`;
}
