import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react'

// Two kinds of page (home and case study) do not justify a router dependency.

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange)
  return () => window.removeEventListener('popstate', onChange)
}

export function usePathname() {
  return useSyncExternalStore(subscribe, () => window.location.pathname)
}

export function scrollToHash(hash: string) {
  if (!hash) return window.scrollTo(0, 0)
  document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
}

export function navigate(href: string) {
  const url = new URL(href, window.location.href)
  const samePage = url.pathname === window.location.pathname
  window.history.pushState(null, '', url)
  if (samePage) scrollToHash(url.hash)
  else window.dispatchEvent(new PopStateEvent('popstate'))
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

export function Link({ href, onClick, ...props }: LinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    if (event.defaultPrevented || event.button !== 0 || modified) return
    event.preventDefault()
    navigate(href)
  }
  return <a href={href} onClick={handleClick} {...props} />
}
