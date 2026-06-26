import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Societe from './components/Societe'
import Product3D from './components/Product3D'
import CasUsage from './components/CasUsage'
import Projets from './components/Projets'
import Process from './components/Process'
import Certifications from './components/Certifications'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* ---------- Société (Lumière) — entre la vidéo et la 3D ---------- */}
        <Societe />

        {/* ---------- Produit / 3D showcase (Ombre) ---------- */}
        <Product3D />

        {/* ---------- Cas d’usage (Lumière) — pour qui ? ---------- */}
        <CasUsage />

        {/* ---------- Projets / Réalisations (Lumière) ---------- */}
        <Projets />

        {/* ---------- Comment ça marche (Ombre) ---------- */}
        <Process />

        {/* ---------- Certifications / Conformité (Lumière) ---------- */}
        <Certifications />

        {/* ---------- FAQ (Lumière) ---------- */}
        <FAQ />

        {/* ---------- Contact (Lumière) ---------- */}
        <Contact />
      </main>

      <Footer />
    </>
  )
}
