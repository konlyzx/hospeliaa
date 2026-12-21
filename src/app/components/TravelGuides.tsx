import Image from 'next/image'
import Link from 'next/link'
import HomeEditorialIcon from './HomeEditorialIcon'

const guides = [
  {
    image: '/img/home/knowledge-search-felt.webp',
    title: 'Cómo elegir tu apartamento ideal',
    description: 'Compara zonas y tipos de alojamiento para encontrar el que mejor encaje con tu viaje.',
    slug: 'alojamientos-en-cali-guia-completa',
    surface: 'bg-[#eaf1ff]',
  },
  {
    image: '/img/home/knowledge-shield-felt.webp',
    title: 'Checklist de reservas seguras',
    description: 'Aprende a verificar un alojamiento y qué revisar antes de pagar una reserva.',
    slug: 'apartamentos-por-dias-en-cali',
    surface: 'bg-[#e6f5ed]',
  },
  {
    image: '/img/home/knowledge-handshake-felt.webp',
    title: 'Qué esperar al llegar',
    description: 'Confirma los horarios de entrada y salida y las condiciones del alojamiento antes del viaje.',
    slug: 'los-mejores-apartamentos-amoblados-en-cali-para-tus-vacaciones',
    surface: 'bg-[#f1eafe]',
  },
]

export default function TravelGuides() {
  return (
    <section aria-labelledby="home-guides-title" className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-[1216px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-blue-700">Centro de Conocimiento</p>
            <h2 id="home-guides-title" className="text-balance text-3xl font-extrabold tracking-[-0.035em] text-[#102c52] sm:text-4xl">Consejos para tu estad&iacute;a</h2>
            <p className="mt-2 max-w-xl text-slate-600">Gu&iacute;as pr&aacute;cticas para elegir alojamiento y reservar con confianza en Cali.</p>
          </div>
          <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">
            Ver todos los art&iacute;culos <HomeEditorialIcon name="arrow" className="size-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3 md:gap-0">
          {guides.map((guide) => (
            <article key={guide.slug} className="h-full md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-slate-200">
              <Link
                href={'/blog/' + guide.slug}
                prefetch={false}
                className="group flex h-full flex-col rounded-[10px] px-2 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:px-5"
              >
                <div className={'mb-4 grid size-16 shrink-0 place-items-center rounded-[10px] ' + guide.surface}>
                  <Image src={guide.image} alt="" width={48} height={48} className="size-12 object-contain" />
                </div>
                <h3 className="text-xl font-extrabold leading-tight tracking-tight text-[#102c52] group-hover:underline group-hover:underline-offset-4">{guide.title}</h3>
                <p className="mb-4 mt-2 text-sm leading-relaxed text-slate-600">{guide.description}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-blue-700">
                  Leer gu&iacute;a <HomeEditorialIcon name="arrow" className="size-4" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
