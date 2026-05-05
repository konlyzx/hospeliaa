import type { Metadata } from 'next'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Experiencias Hospelia | Testimonios de Clientes en Cali',
  description: 'Conoce las experiencias de nuestros clientes alquilando apartamentos amoblados en Cali con Hospelia. Testimonios reales y casos de éxito.',
  keywords: ['experiencias hospelia', 'testimonios', 'clientes', 'apartamentos cali', 'alquiler amoblado'],
  alternates: {
    canonical: 'https://hospelia.co/experiencias',
  },
}

const testimonials = [
  {
    name: 'María Rodríguez',
    role: 'Estudiante de Medicina',
    location: 'Universidad del Valle',
    content: 'Encontré el apartamento perfecto cerca de la universidad. El servicio de Hospelia fue excelente y el lugar está exactamente como se mostraba en las fotos.',
    rating: 5,
    image: '/img/testimonials/maria.jpg'
  },
  {
    name: 'Carlos Martínez',
    role: 'Consultor de Negocios',
    location: 'Norte de Cali',
    content: 'He alquilado con Hospelia en varias ocasiones por trabajo. Siempre me han ofrecido opciones seguras y bien ubicadas. Totalmente recomendado.',
    rating: 5,
    image: '/img/testimonials/carlos.jpg'
  },
  {
    name: 'Laura Gómez',
    role: 'Turista',
    location: 'Centro de Cali',
    content: 'Mi estadía en Cali fue increíble gracias al apartamento que me recomendaron. Estaba muy bien amoblado y en una zona segura y céntrica.',
    rating: 5,
    image: '/img/testimonials/laura.jpg'
  },
  {
    name: 'Diego Herrera',
    role: 'Emprendedor',
    location: 'Sur de Cali',
    content: 'Excelente servicio de atención al cliente. Me ayudaron a encontrar un apartamento que se ajustaba a mi presupuesto y necesidades.',
    rating: 5,
    image: '/img/testimonials/diego.jpg'
  },
  {
    name: 'Ana Sofía Torres',
    role: 'Profesora',
    location: 'Bochalema',
    content: 'Llevo un año viviendo en un apartamento de Hospelia y la experiencia ha sido maravillosa. El mantenimiento es constante y el servicio es impecable.',
    rating: 5,
    image: '/img/testimonials/ana.jpg'
  },
  {
    name: 'Roberto Silva',
    role: 'Ingeniero',
    location: 'Ciudad Jardín',
    content: 'Muy profesionales y confiables. El proceso de reserva fue sencillo y el apartamento superó mis expectativas. Volveré a alquilar con ellos.',
    rating: 5,
    image: '/img/testimonials/roberto.jpg'
  }
]

export default function ExperienciasPage() {
  return (
    <div className="bg-white min-h-screen">
      <Header />

      <main>
        <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 md:pt-36 md:pb-20">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                Experiencias de Nuestros Clientes
              </h1>
              <p className="mt-5 text-lg sm:text-xl text-white/90 max-w-2xl">
                Conoce las historias y testimonios de personas que han confiado en Hospelia para encontrar su alojamiento perfecto en Cali.
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Más de 500 clientes satisfechos han encontrado su hogar ideal con nosotros
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-blue-600">{testimonial.location}</p>
                  </div>
                </div>
                
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                
                <p className="text-gray-700 leading-relaxed">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                ¿Por qué elegir Hospelia?
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Calidad Garantizada</h3>
                <p className="text-gray-700">Todos nuestros apartamentos cumplen con los más altos estándares de calidad y seguridad.</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Atención 24/7</h3>
                <p className="text-gray-700">Estamos disponibles para ayudarte en cualquier momento que lo necesites.</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Servicio Personalizado</h3>
                <p className="text-gray-700">Nos adaptamos a tus necesidades para encontrar el alojamiento perfecto para ti.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              ¿Listo para tener tu propia experiencia Hospelia?
            </h2>
            <p className="text-lg mb-8 text-blue-100">
              Únete a cientos de clientes satisfechos que han encontrado su hogar ideal con nosotros.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/alojamientos"
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
              >
                Ver apartamentos disponibles
              </a>
              <a
                href="/contacto"
                className="inline-flex items-center justify-center px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                Contactar asesor
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
