import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'

// `to` = router page · `href` = section anchor (prefixed with "/" so it
// also works from sub-pages, jumping back to the landing section).
const LINKS: { label: string; href?: string; to?: string }[] = [
  { label: 'Accueil', href: '/#accueil' },
  { label: 'Société', href: '/#societe' },
  { label: 'Produit', to: '/produit' },
  { label: 'Usages', href: '/#usages' },
  { label: 'Projets', href: '/#projets' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  // Adaptive theme: the navbar reads the data-theme of whatever section sits
  // under it, so white text never lands on a white (Lumière) section.
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-theme]'))
    if (!sections.length) return

    const LINE = 44 // detection point just under the navbar’s top edge
    let raf = 0

    const compute = () => {
      for (const s of sections) {
        const r = s.getBoundingClientRect()
        if (r.top <= LINE && r.bottom > LINE) {
          setTheme(s.dataset.theme === 'light' ? 'light' : 'dark')
          break
        }
      }
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Close the mobile menu once we cross back to the desktop breakpoint.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const light = theme === 'light'

  const linkClass = `transition-colors duration-300 ${light ? 'hover:text-fg' : 'hover:text-white'}`
  const renderLink = (l: (typeof LINKS)[number], onClick?: () => void) =>
    l.to ? (
      <Link key={l.label} to={l.to} onClick={onClick} className={linkClass}>
        {l.label}
      </Link>
    ) : (
      <a key={l.label} href={l.href} onClick={onClick} className={linkClass}>
        {l.label}
      </a>
    )

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 sm:py-5"
    >
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-3 transition-colors duration-500 ${
          light
            ? 'border border-black/5 bg-white/70 text-fg shadow-[0_10px_30px_-12px_rgba(0,0,0,0.18)] backdrop-blur-md'
            : 'liquid-glass text-white'
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <img src="/logo.png" alt="EVI-Smart" className="h-7 w-auto" />
          <span className={`font-brand text-xl leading-none transition-colors duration-500 ${light ? 'text-fg' : 'text-white'}`}>
            EVI-Smart
          </span>
        </Link>

        {/* desktop links */}
        <div
          className={`hidden items-center gap-8 text-sm font-medium transition-colors duration-500 md:flex ${
            light ? 'text-fg-muted' : 'text-white/75'
          }`}
        >
          {LINKS.map((l) => renderLink(l))}
        </div>

        {/* right cluster */}
        <div className="flex items-center gap-2">
          <Link
            to="/devis"
            className={`hidden px-5 py-2 text-sm font-medium transition-all duration-300 hover:scale-[1.03] md:inline-flex ${
              light ? 'rounded-full bg-ink text-white' : 'glass-pill text-white'
            }`}
          >
            Demander un devis
          </Link>

          {/* mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors md:hidden ${
              light ? 'text-fg hover:bg-black/5' : 'text-white hover:bg-white/10'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* mobile menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl p-2 md:hidden ${
              light
                ? 'border border-black/5 bg-white/95 text-fg shadow-[0_10px_30px_-12px_rgba(0,0,0,0.18)] backdrop-blur-md'
                : 'liquid-glass text-white'
            }`}
          >
            <div className="flex flex-col">
              {LINKS.map((l) => (
                <span key={l.label} className="px-3">
                  {l.to ? (
                    <Link
                      to={l.to}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-xl px-3 py-3 text-base font-medium transition-colors ${light ? 'hover:bg-black/5' : 'hover:bg-white/10'}`}
                    >
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-xl px-3 py-3 text-base font-medium transition-colors ${light ? 'hover:bg-black/5' : 'hover:bg-white/10'}`}
                    >
                      {l.label}
                    </a>
                  )}
                </span>
              ))}
            </div>
            <Link
              to="/devis"
              onClick={() => setMenuOpen(false)}
              className={`mt-2 block rounded-full px-5 py-3 text-center text-sm font-semibold transition-transform duration-300 hover:scale-[1.02] ${
                light ? 'bg-ink text-white' : 'bg-lime text-ink'
              }`}
            >
              Demander un devis
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
