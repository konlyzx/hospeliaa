'use client'

import Link from 'next/link'
import { useState, type MouseEvent } from 'react'
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa'
import { useLanguage } from '@/contexts/LanguageContext'
import styles from './Footer.module.css'

type FooterLink = [label: string, english: string, href: string, detail?: string, englishDetail?: string]

const discovery: { label: string; english: string; links: FooterLink[] }[] = [
  {
    label: 'Estadías', english: 'Stays',
    links: [
      ['Apartamentos amoblados', 'Furnished apartments', '/#propiedades/amoblados', 'En Cali', 'In Cali'],
      ['Alquiler mensual', 'Monthly rentals', '/#propiedades/mensual', 'Estadías por mes', 'Stays by the month'],
      ['Menor precio primero', 'Lowest price first', '/#propiedades/menor-precio', 'Alquileres en Cali', 'Rentals in Cali'],
    ],
  },
  {
    label: 'Sectores de Cali', english: 'Areas of Cali',
    links: [
      ['Norte de Cali', 'North Cali', '/#propiedades/norte', 'Apartamentos amoblados', 'Furnished apartments'],
      ['Sur de Cali', 'South Cali', '/#propiedades/sur', 'Apartamentos amoblados', 'Furnished apartments'],
      ['Bochalema', 'Bochalema', '/#propiedades/bochalema', 'Alojamientos en el sur', 'Stays in the south'],
      ['Sector Univalle', 'Univalle area', '/#propiedades/univalle', 'Alojamientos cercanos', 'Nearby stays'],
    ],
  },
]

const socials = [
  { name: 'Facebook', href: 'https://www.facebook.com/hospelia.co/', Icon: FaFacebook },
  { name: 'Instagram', href: 'https://www.instagram.com/hospelia.co/', Icon: FaInstagram },
  { name: 'YouTube', href: 'https://www.youtube.com/@hospelia', Icon: FaYoutube },
]

function openCatalog(event: MouseEvent<HTMLAnchorElement>) {
  if (window.location.pathname !== '/' || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey) return

  event.preventDefault()
  const hash = event.currentTarget.hash
  if (window.location.hash !== hash) window.history.pushState(window.history.state, '', hash)
  window.dispatchEvent(new Event('hospelia:catalog'))
}

export default function Footer() {
  const { language, t } = useLanguage()
  const [category, setCategory] = useState(0)
  const en = language === 'en'
  const groups = [
    { title: t('footer.support'), links: [[t('footer.help'), '/ayuda'], [t('footer.contact'), '/contacto'], [t('footer.accessibility'), '/accesibilidad']] },
    { title: t('footer.discover'), links: [[t('footer.lodgings'), '/#propiedades'], [en ? 'Destinations' : 'Destinos', '/destinos'], ['Blog', '/blog']] },
    { title: 'Hospelia', links: [[t('footer.about'), '/sobre-nosotros'], [t('footer.become_host'), '/hazte-anfitrion']] },
  ]
  const legal = [[t('footer.terms'), '/terminos'], [t('footer.privacy'), '/privacidad'], [t('footer.cookies'), '/cookies']]

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <section aria-label={en ? 'Explore stays in Cali' : 'Explora alojamientos en Cali'}>
          <h2 className={styles.title}>{en ? 'Find your next stay in Cali' : 'Encuentra tu próxima estadía en Cali'}</h2>
          <div className={styles.categories} role="group" aria-label={en ? 'Stay categories' : 'Categorías de alojamiento'}>
            {discovery.map(({ label, english }, index) => (
              <button type="button" key={label} onClick={() => setCategory(index)} aria-pressed={index === category}>
                {en ? english : label}
              </button>
            ))}
          </div>
          <ul className={styles.discovery} key={category}>
            {discovery[category].links.map(([label, english, href, detail, englishDetail]) => (
              <li key={href}>
                <a href={href} onClick={openCatalog}>
                  <span>{en ? english : label}</span>
                  <span className={styles.detail}>{en ? englishDetail : detail}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <nav className={styles.groups} aria-label={en ? 'Footer' : 'Pie de página'}>
          {groups.map(({ title, links }) => (
            <div key={title} className={styles.group}>
              <h3>{title}</h3>
              <ul>
                {links.map(([label, href]) => <li key={href}>{href.startsWith("/#") ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>}</li>)}
              </ul>
            </div>
          ))}
        </nav>

        <div className={styles.bottom}>
          <div className={styles.legal}>
            <span>© {new Date().getFullYear()} Hospelia</span>
            {legal.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </div>
          <div className={styles.social}>
            {socials.map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
