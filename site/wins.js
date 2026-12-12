// Add future wins here. Every record creates a trophy, detail panel,
// scorecard entry, story medal, and terminal entry from this collection.
export const wins = [
  {
    id: 'shubharambh-2025',
    title: 'Shubharambh 2025',
    event: 'Hackathon',
    place: 1,
    college: 'St. Arnold’s Night Degree College of Arts & Commerce',
    date: 'December 2025',
    project: 'BloodLink',
    summary: 'Built BloodLink in six hours: a platform connecting blood donors and hospitals in urgent situations.',
    takeaway: 'A fast-moving team turned an urgent real-world need into a working solution.',
  },
  {
    id: 'spectrum-5-dual-debug',
    title: 'Spectrum 5.0',
    event: 'Dual Debug',
    place: 1,
    college: 'SVKM’s Shri Bhagubhai Mafatlal Polytechnic',
    date: '',
    project: 'Dual Debug',
    teammate: 'Krish Shah',
    teammateUrl: 'https://www.linkedin.com/in/krish-shah09/',
    summary: 'A paired debugging competition testing data structures, programming fundamentals, logical problem-solving, and fast decisions.',
    takeaway: 'The win grew from understanding the problem, finding a sound approach, and debugging as a team.',
  },
  {
    id: 'techforge-phishlens',
    title: 'TechForge',
    event: 'First Runner-Up',
    place: 2,
    college: 'Thakur Shyamnarayan Engineering College',
    date: '',
    project: 'PhishLens',
    teammates: [
      { name: 'Krish Shah', url: 'https://www.linkedin.com/in/krish-shah09/' },
      { name: 'Naman Panchal', url: 'https://www.linkedin.com/in/naman-panchal-4a5b8b394/' },
      { name: 'Kavya Kaushik' },
    ],
    summary: 'A four-person team built PhishLens in six hours to flag risky links and malicious QR codes, with URL, email, attachment, and UPI QR checks.',
    takeaway: 'After nearly missing the offline round, the team refined the build under pressure and earned first runner-up.',
  },
  {
    id: 'st-arnolds-myscheme',
    title: 'myScheme Challenge',
    event: 'Six-Hour Hackathon',
    place: 2,
    college: 'St. Arnold’s College',
    date: '',
    project: 'myScheme, reimagined',
    summary: 'Built around data from 4,693 government schemes across 36 states and union territories, with eligibility matching, BenefitStack, document readiness, and a multilingual English, Hindi, and Marathi assistant.',
    takeaway: 'Returning to the college where the hackathon journey began, the team built to make public benefits easier to find and use.',
  },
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
