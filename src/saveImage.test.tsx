// "Save image", the preview and the footer's credit (the PR that added them has the table of states and cards).
// The page as the prerender writes it is `App` rendered to a string with the seed, so these render it the same way.
import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { App } from './App.tsx'
import { CoachRow } from './components/CoachRow.tsx'
import type { Coach, Dataset } from './lib/types.ts'

const cochran: Coach = {
  id: 'scott-cochran', name: 'Scott Cochran', primaryRole: 'Strength and Conditioning Coach', primaryCat: 'sc',
  total: 2, support: 2, onfield: 0, head: 0, schools: ['LSU', 'Alabama'],
  rings: [
    { season: 2003, team: 'LSU', role: 'Assistant Strength Coach', cat: 'sc', sources: [] },
    { season: 2009, team: 'Alabama', role: 'Strength and Conditioning Coach', cat: 'sc', sources: [] },
  ],
}
const data: Dataset = {
  meta: {
    built: '2026-11-30', seasons: [], seasonCount: 36, peopleTotal: 5000, note: '', employmentRules: [],
    excludedCount: 0, excludedTop: [],
  },
  coaches: [cochran],
}
const row = (expanded: boolean) => renderToString(
  <CoachRow coach={cochran} rank={1} scope="all" count={cochran.total} built={data.meta.built}
    expanded={expanded} onToggle={() => {}} onHoverRing={() => {}} />,
)
const CREDIT = 'Using a number from this page? Credit it as “Source: How Many Rings, drewhoover.com/how-many-rings”.'

describe('the page as the prerender writes it', () => {
  const page = renderToString(<App initialData={data} />)

  // the board's card is the one committed og.png for every scope and search, so the board has no button
  it('has no "Save image", since its card is the generic one', () => {
    expect(page).not.toContain('save-image')
    expect(page).not.toContain('Save image')
  })

  it('has the footer’s credit, in one piece a text-only reader gets', () => {
    expect(page).toContain(`<p class="cite">${CREDIT}</p>`)
  })
})

describe('an open row', () => {
  it('has "Save image" as a plain link to the person’s card, which works with no script', () => {
    const html = row(true)
    const link = html.match(/<a class="save-image"[^>]*>/)?.[0]
    expect(link).toBeDefined()
    // the address the worker's og:image names for `?open=scott-cochran`, versioned by the build
    expect(link).toContain('href="/og/scott-cochran.png?v=2026-11-30"')
    expect(link).toContain('download="how-many-rings-scott-cochran.png"')
    expect(html).toContain('Save image</a>')
  })

  it('comes before the receipts, so it floats at the right of their first line', () => {
    const html = row(true)
    expect(html.indexOf('save-image')).toBeLessThan(html.indexOf('ring-list'))
  })

  it('a shut row has no button', () => {
    expect(row(false)).not.toContain('save-image')
  })
})
