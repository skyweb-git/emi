import { useEffect, useRef, useState } from 'react'
import { emiLogo, menu } from '../data.ts'

export function MenuBar() {
  const slotRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const [pinned, setPinned] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [logo, setLogo] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const pinnedRef = useRef(false)
  const hiddenRef = useRef(false)
  const logoRef = useRef(false)
  const appearFrame = useRef(0)
  const closeTimer = useRef(0)

  useEffect(() => {
    const nav = navRef.current
    const slot = slotRef.current
    if (!nav || !slot) return

    const syncHeight = () => {
      slot.style.height = `${nav.offsetHeight}px`
    }

    syncHeight()
    const observer = new ResizeObserver(syncHeight)
    observer.observe(nav)
    window.addEventListener('resize', syncHeight)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncHeight)
    }
  }, [])

  useEffect(() => {
    let lastY = window.scrollY
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const strip = document.querySelector('.brand-strip')

    const setPin = (next: boolean) => {
      if (pinnedRef.current === next) return
      pinnedRef.current = next
      setPinned(next)
    }

    const setHide = (next: boolean) => {
      if (hiddenRef.current === next) return
      hiddenRef.current = next
      setHidden(next)
      if (next) setOpen(null)
    }

    const setLogoOn = (next: boolean) => {
      if (logoRef.current === next) return
      logoRef.current = next
      setLogo(next)
    }

    const cancelAppear = () => {
      if (appearFrame.current) window.cancelAnimationFrame(appearFrame.current)
      appearFrame.current = 0
    }

    const onScroll = () => {
      const y = window.scrollY
      const delta = y - lastY
      const slotTop = slotRef.current?.getBoundingClientRect().top ?? 0
      const stripBottom = strip?.getBoundingClientRect().bottom ?? 0
      const stripInView = stripBottom > 1
      const shouldPin = y > 2 && slotTop <= 0 && !stripInView

      if (!shouldPin) {
        cancelAppear()
        setHide(false)
        setLogoOn(false)
        setPin(false)
      } else {
        setPin(true)
        if (reduce) {
          setLogoOn(true)
        } else if (!logoRef.current) {
          appearFrame.current = window.requestAnimationFrame(() => {
            appearFrame.current = window.requestAnimationFrame(() => {
              setLogoOn(true)
            })
          })
        }
        if (delta > 4) setHide(true)
        else if (delta < -4) setHide(false)
      }

      lastY = y
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null)
    }

    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
      cancelAppear()
      window.clearTimeout(closeTimer.current)
    }
  }, [])

  const openMenu = (label: string) => {
    window.clearTimeout(closeTimer.current)
    setOpen(label)
  }

  const closeMenu = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpen(null), 140)
  }

  const className = [
    'menu',
    pinned ? 'menu--pinned' : '',
    hidden ? 'menu--hidden' : '',
    logo ? 'menu--logo' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div ref={slotRef} className="menu-slot">
      <nav
        ref={navRef}
        className={className}
        aria-label="Menu"
        onFocus={() => {
          hiddenRef.current = false
          setHidden(false)
        }}
      >
        <a className="menu-logo" href="#top" tabIndex={logo ? 0 : -1} aria-hidden={!logo}>
          <img src={emiLogo} alt="EMI Electronics Mart India Limited" />
        </a>
        {menu.map((item) => {
          const hasChildren = Boolean(item.children?.length)
          const isOpen = open === item.label

          if (!hasChildren) {
            if (item.href) {
              return (
                <a
                  key={item.label}
                  className="menu-trigger"
                  href={item.href}
                  aria-current={item.current ? 'page' : undefined}
                >
                  {item.label}
                </a>
              )
            }

            return (
              <button key={item.label} className="menu-trigger" type="button">
                {item.label}
              </button>
            )
          }

          return (
            <div
              key={item.label}
              className={isOpen ? 'menu-item is-open' : 'menu-item'}
              onMouseEnter={() => openMenu(item.label)}
              onMouseLeave={closeMenu}
            >
              <button
                className="menu-trigger"
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="true"
                onClick={() => setOpen(isOpen ? null : item.label)}
              >
                {item.label}
                <span className="menu-caret" aria-hidden="true" />
              </button>
              <div
                className={
                  (item.children?.length ?? 0) > 6 ? 'menu-drop menu-drop--wide' : 'menu-drop'
                }
                role="list"
              >
                {item.children?.map((child) => (
                  <button key={child} className="menu-option" type="button" role="listitem">
                    {child}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </nav>
    </div>
  )
}
