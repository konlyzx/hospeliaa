import type { ReactNode } from 'react'
import HeroFrame from '@/app/components/HeroFrame'

export default function BlogHero({ children }: { children: ReactNode }) {
  return (
    <HeroFrame
      titleId="blog-hero-title"
      image="/img/blog/hospelia-blog-hero.webp"
      title="Tu guía para alojarte"
      subtitle="en Cali."
      description="Consejos para elegir tu alojamiento y conocer los barrios de Cali."
    >
      {children}
    </HeroFrame>
  )
}
