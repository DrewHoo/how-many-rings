// How a number from this site is credited, and where a person's image is. The preview's credit, the footer's line
// and the saved file's name read these, so they can't drift apart.

const BASE = import.meta.env.BASE_URL

/** the name a credit uses, without the title's question mark */
export const CREDIT_NAME = 'How Many Rings'
/** the site's address as a person types it: no scheme, no slash at the end */
export const CREDIT_PATH = 'drewhoover.com/how-many-rings'

/**
 * A person's image: the share worker's card for them (worker/src/index.ts, `rewriteMeta`), at the address the head of
 * their `?open=` link names, versioned by the data's build date as the worker versions it.
 */
export const personImageHref = (id: string, built: string) => `${BASE}og/${id}.png?v=${encodeURIComponent(built)}`

/** a person's line, as their card's title says it and a share says it: "Scott Cochran has 8 national championship rings" */
export const personLine = (name: string, total: number) =>
  `${name} has ${total} national championship ${total === 1 ? 'ring' : 'rings'}`

/** the saved file's name: "how-many-rings-scott-cochran.png" */
export const personImageFile = (id: string) => `how-many-rings-${id}.png`
