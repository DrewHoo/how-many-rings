// The other drewhoover.com sports sites, in the order every one of them lists
// the rest. "What to read next" on the page and dist/llms.txt (the prerender)
// read the same list, so the two can't drift.
export const SITE = 'https://drewhoover.com/how-many-rings/'

/** a site; Putting Up Numbers has a link for each of its sports */
export interface Sibling { name: string; url: string; words: string; links?: { name: string; url: string }[] }

/** Putting Up Numbers (puttingupnumbers.com), where the comparators live now: one link a sport */
const PUN_SPORTS = [['College Football', 'cfb'], ['NFL', 'nfl'], ['NBA', 'nba'], ['WNBA', 'wnba'], ['NHL', 'nhl'], ['Soccer', 'soccer']].map(([name, id]) => ({ name, url: `https://puttingupnumbers.com/${id}/` }))


export const SIBLINGS: Sibling[] = [
  { name: 'Putting Up Numbers', url: 'https://puttingupnumbers.com/', words: 'compare players, coaches, and teams on wins', links: PUN_SPORTS },
  { name: 'College Football Streak King', url: 'https://drewhoover.com/cfb-streak-king/',
    words: 'the longest active and all-time winning and losing streaks in college football, under any definition, every FBS game since 1936' },
  { name: 'Hostile Territory', url: 'https://drewhoover.com/hostile-territory/',
    words: "every head coach's true road record against AP top-10 teams since 1936" },
  { name: 'Collegiate Championships', url: 'https://drewhoover.com/collegiate-championships/',
    words: 'which schools have won the most NCAA championships, across 33 sports' },
  { name: 'CFB All-Time Records', url: 'https://drewhoover.com/cfb-all-time-records/',
    words: 'all-time win-loss, bowl and national-title records for every FBS program' },
]
