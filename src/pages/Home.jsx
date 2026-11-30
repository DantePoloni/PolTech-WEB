import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import DiagnosticoRapido from '../components/DiagnosticoRapido.jsx'
import TrabajosPC from '../components/TrabajosPC.jsx'
import CuidadoPC from '../components/CuidadoPC.jsx'
import ResenasGoogle from '../components/ResenasGoogle.jsx'
import SobrePolTech from '../components/SobrePolTech.jsx'
import FaqSection, { faqSchema } from '../components/FaqSection.jsx'
import RedesSociales from '../components/RedesSociales.jsx'
import CookieBanner from '../components/CookieBanner.jsx'
import Footer from '../components/Footer.jsx'
import Seo, { SITE_URL } from '../components/Seo.jsx'

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'PolTech',
  image: `${SITE_URL}/og-image.jpg`,
  description:
    'Reparación, limpieza, armado y mantenimiento de PCs a domicilio o en taller, en la Ciudad de Buenos Aires.',
  url: `${SITE_URL}/`,
  telephone: '+5491139580738',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ciudad Autónoma de Buenos Aires',
    addressRegion: 'CABA',
    addressCountry: 'AR',
  },
  areaServed: 'Ciudad Autónoma de Buenos Aires',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '19:00',
  },
  sameAs: [
    'https://www.instagram.com/poltech.arg/',
    'https://www.tiktok.com/@poltech.arg',
  ],
}

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const timer = setTimeout(() => {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }, 60)
    return () => clearTimeout(timer)
  }, [hash])

  return (
    <div className="bg-white text-inkdark min-h-screen">
      <Seo
        title="PolTech | Reparación y mantenimiento de PCs en Buenos Aires"
        description="Reparación, limpieza, armado y mantenimiento de PCs en Buenos Aires. Presupuesto sin cargo."
        path="/"
        schema={[localBusinessSchema, faqSchema]}
      />
      <Header />
      <main>
        <Hero />
        <Services />
        <DiagnosticoRapido />
        <TrabajosPC />
        <CuidadoPC />
        <ResenasGoogle />
        <SobrePolTech />
        <FaqSection />
        <RedesSociales />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  )
}
