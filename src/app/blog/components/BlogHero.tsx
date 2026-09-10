import Image from "next/image";
import Link from "next/link";

export default function BlogHero() {
  return (
    <section className="relative min-h-[80vh] flex items-center pt-24 pb-12 overflow-hidden">
      {/* Fondo: foto a sangre */}
      <Image
        src="/img/banners/blog-image.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center brightness-[0.7]"
      />
      {/* Velo del gradient para contraste del texto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-950/70 to-blue-950/40"
      />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-2xl text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-white text-balance drop-shadow-lg">
            Blog de apartamentos amoblados en Cali
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90 drop-shadow-md">
            Guías sobre dónde hospedarte en Cali, alquiler por días, zonas
            recomendadas y consejos para una estadía segura.
          </p>
          <div className="flex flex-wrap justify-start gap-3">
            <Link
              href="/"
              className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 transition duration-300"
            >
              Ver alojamientos
            </Link>
            <Link
              href="/contacto"
              className="border border-white/50 text-white font-semibold py-3 px-8 rounded-lg hover:bg-white/10 transition duration-300 backdrop-blur-sm"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
