import { Link } from 'react-router-dom'

/* ============================================================
   EVI-Smart — Footer (Lumière)
   Shared across the landing + sub-pages. The #contact anchor
   now belongs to the dedicated Contact section, so the footer
   stays a plain closing band.
   ============================================================ */

export default function Footer() {
  return (
    <footer data-theme="light" className="border-t border-line bg-bg-soft px-6 py-16 text-center text-sm text-fg-muted">
      <Link to="/" className="flex items-center justify-center gap-2.5">
        <img src="/logo.png" alt="EVI-Smart" className="h-8 w-auto" />
        <span className="font-brand text-2xl text-fg">EVI-Smart</span>
      </Link>
      <p className="mt-4">Km 2, Route Régionale R206, Benguerir, Maroc</p>
      <p className="mt-1">
        <a href="tel:+212664325666" className="transition-colors hover:text-fg">06 64 32 56 66</a>
        {' · '}
        <a href="mailto:ouachakradi@greenenergypark.ma" className="transition-colors hover:text-fg">ouachakradi@greenenergypark.ma</a>
      </p>
      <p className="mt-6 text-xs text-fg-muted/70">
        100% Marocain · © {new Date().getFullYear()} EVI-Smart
      </p>
    </footer>
  )
}
