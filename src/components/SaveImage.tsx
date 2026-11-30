// "Save image" on an open row: the way to the person's card, the image their `?open=` link unfurls as. It's a plain
// link to the image, with `download`, so a click that asks for a new tab or a download gets the image itself. A plain
// click shows the image over the page first (ImagePreview.tsx), where it's saved or the page's link is copied.
// The preview is Radix's dialog, loaded in idle time after the button appears, or on the first tap.
import { useEffect, useState, type ComponentType, type MouseEvent } from 'react'
import { track } from '../lib/analytics.ts'
import { personImageFile } from '../lib/credit.ts'
import type { PreviewProps } from './ImagePreview.tsx'

let previewModule: ComponentType<PreviewProps> | null = null
let previewLoading: Promise<ComponentType<PreviewProps>> | null = null
const loadPreview = () =>
  (previewLoading ??= import('./ImagePreview.tsx').then((m) => {
    previewModule = m.ImagePreview
    return m.ImagePreview
  }))

/** `save image`: the preview opened, the image saved, the page's link copied, with the props `share` sends */
export const trackImage = (step: 'preview' | 'save' | 'copy link', open: string): void =>
  track('save image', { step, from: 'row', open, url: window.location.href })

/** a small picture: a frame, a sun and a hill */
const Picture = () => (
  <svg viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="14" height="12" rx="2" />
    <circle cx="6.4" cy="7.4" r="1.3" fill="currentColor" stroke="none" />
    <path d="M2.5 13.2 7.4 9.4 10.4 11.8 12.6 10.2 15.5 12.8" />
  </svg>
)

/** `href` is the image's address, `alt` the image in words, `open` the person's id */
export function SaveImage({ href, alt, open }: { href: string; alt: string; open: string }) {
  const [shown, setShown] = useState(false)
  const [Preview, setPreview] = useState<ComponentType<PreviewProps> | null>(() => previewModule)
  const [opener, setOpener] = useState<HTMLElement | null>(null)

  useEffect(() => {
    if (Preview) return
    const load = () => { loadPreview().then((loaded) => setPreview(() => loaded)) }
    if (!('requestIdleCallback' in window)) { load(); return }
    const idle = requestIdleCallback(load)
    return () => cancelIdleCallback(idle)
  }, [Preview])

  const show = (e: MouseEvent<HTMLAnchorElement>) => {
    // a click that asks for a new tab or a download is the plain link's
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    setOpener(e.currentTarget)
    setShown(true)
    trackImage('preview', open)
    if (!Preview) loadPreview().then((loaded) => setPreview(() => loaded))
  }

  return (
    <>
      {/* lit while the preview's code is on its way, so a tap never looks dead */}
      <a className={`save-image${shown && !Preview ? ' loading' : ''}`} href={href} download={personImageFile(open)}
        onClick={show} aria-haspopup="dialog">
        <Picture />
        Save image
      </a>
      {Preview && <Preview open={shown} onOpenChange={setShown} href={href} alt={alt} person={open} opener={opener} />}
    </>
  )
}
