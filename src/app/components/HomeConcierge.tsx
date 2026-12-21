import { trackWhatsAppConversion } from '@/utils/googleAds'

export default function HomeConcierge({ whatsappLink }: { whatsappLink: string }) {
  return (
    <section aria-labelledby="home-concierge-title" className="w-full bg-[#eaf0f8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto flex max-w-[1216px] flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <div className="max-w-xl">
          <h2 id="home-concierge-title" className="text-balance text-3xl font-extrabold leading-tight tracking-[-0.035em] text-[#102c52] sm:text-4xl">¿Buscas un alojamiento espec&iacute;fico?</h2>
          <p className="mt-2 text-pretty text-slate-600">Cu&eacute;ntanos qu&eacute; necesitas y te ayudamos a encontrar un apartamento que encaje con tu estad&iacute;a en Cali.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppConversion(whatsappLink)}
            className="inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-800"
          >
            Iniciar chat
          </a>
          <a href="tel:+573017546634" className="inline-flex min-h-11 items-center rounded-lg border border-slate-400 bg-white px-5 text-sm font-bold text-[#102c52] transition-colors hover:bg-slate-50">
            Llamar
          </a>
        </div>
      </div>
    </section>
  )
}
