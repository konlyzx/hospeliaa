import Image from 'next/image'

const companies = [
  { name: 'Cruz Roja Colombiana', logo: '/img/brands/Logo-Cruz-Roja-Colombiana.svg', width: 156, height: 44, website: 'https://www.cruzrojacolombiana.org/' },
  { name: 'DHL', logo: '/img/brands/dhl-logo.svg', width: 120, height: 34, website: 'https://www.dhl.com/co-es/home.html' },
  { name: 'Cantina La 15', logo: '/img/brands/cantina-la-15.png', width: 130, height: 44, website: 'https://www.cantinala15.com/' },
  { name: 'Belanova', logo: '/img/brands/belanova-care.png', width: 58, height: 54, website: 'https://belanovacare.com/' },
  { name: 'Industrias Pintumel', logo: '/img/brands/in-pintumel.jpeg', width: 55, height: 54, website: 'https://www.pintumel.com/' },
]

export default function TrustedBy() {
  return (
    <section aria-labelledby="home-companies-title" className="bg-white px-4 pb-12 pt-8 sm:px-6 sm:pb-16 lg:px-8">
      <div className="mx-auto max-w-[1216px] border-t border-slate-200 pt-8 sm:pt-10">
        <h2 id="home-companies-title" className="text-balance text-2xl font-extrabold tracking-[-0.035em] text-[#102c52] sm:text-4xl">
          Hospedaje para equipos en Cali
        </h2>
        <p className="mt-2 text-slate-600">Estas empresas han confiado en Hospelia para alojar a sus equipos.</p>

        <ul className="mt-6 flex flex-wrap justify-center gap-x-2 gap-y-5 sm:gap-x-0">
          {companies.map(({ name, logo, width, height, website }) => (
            <li key={name} className="flex w-[calc((100%_-_1rem)/3)] min-w-0 flex-col items-center justify-center gap-2 px-1 text-center sm:w-1/5 sm:px-3 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-slate-200">
              <a href={website} target="_blank" rel="noopener noreferrer" className="group flex w-full flex-col items-center gap-2 rounded-[10px] px-1 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
              <div className="flex h-14 w-full items-center justify-center">
                <Image src={logo} alt="" width={width} height={height} className="h-auto w-auto max-h-full max-w-full object-contain" style={{ maxWidth: `min(100%, ${width}px)` }} />
              </div>
              <span className="text-xs font-semibold leading-tight text-slate-700 group-hover:underline group-hover:underline-offset-4 sm:text-sm">{name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
