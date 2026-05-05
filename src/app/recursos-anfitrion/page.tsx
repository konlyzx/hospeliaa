import type { Metadata } from 'next'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Recursos para Anfitriones | Hospelia Cali',
  description: 'Guía completa para anfitriones de apartamentos amoblados en Cali. Consejos, mejores prácticas y herramientas para maximizar tus ingresos.',
  keywords: ['anfitriones cali', 'recursos anfitrion', 'alquiler apartamentos', 'gestión propiedades', 'hospedaje cali'],
  alternates: {
    canonical: 'https://hospelia.co/recursos-anfitrion',
  },
}

export default function RecursosAnfitrionPage() {
  return (
    <div className="bg-white min-h-screen">
      <Header />

      <main>
        <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 md:pt-36 md:pb-20">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                Recursos para Anfitriones
              </h1>
              <p className="mt-5 text-lg sm:text-xl text-white/90 max-w-2xl">
                Todo lo que necesitas para convertirte en un anfitrión exitoso en Cali y maximizar tus ingresos con apartamentos amoblados.
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Guía Completa para Anfitriones
              </h2>
              
              <div className="space-y-8">
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    🏠 Preparación de tu Apartamento
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Adecuación del espacio:</strong> Asegúrate de que tu apartamento cuente con todas las comodidades básicas: cama cómoda, cocina equipada, baño limpio, y áreas sociales bien distribuidas.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Amoblamiento:</strong> Invierte en muebles duraderos y funcionales. Prioriza la calidad sobre la cantidad y asegúrate de que todo esté en excelente estado.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Seguridad:</strong> Instala cerraduras seguras, detectores de humo, y considera sistemas de vigilancia para la tranquilidad de tus huéspedes.
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    💰 Estrategias de Precios
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Investigación de mercado:</strong> Analiza los precios de apartamentos similares en tu zona para establecer tarifas competitivas.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Precios dinámicos:</strong> Ajusta tus tarifas según la demanda, temporadas altas, eventos locales y ocupación.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Descuentos por estancia larga:</strong> Ofrece tarifas especiales para estadías de una semana o más para garantizar ocupación.
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    📝 Marketing y Promoción
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Fotografía profesional:</strong> Invierte en fotos de alta calidad que muestren tu apartamento en su mejor estado.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Descripción detallada:</strong> Proporciona información completa sobre amenities, ubicación, transporte cercano y normas de la casa.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Reseñas positivas:</strong> Solicita feedback a tus huéspedes y responde rápidamente a sus comentarios.
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    🛠️ Gestión Operativa
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Limpieza profesional:</strong> Establece un protocolo de limpieza riguroso entre cada huésped.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Check-in/check-out eficiente:</strong> Implementa procesos claros y considera opciones de entrada autónoma.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Mantenimiento preventivo:</strong> Realiza inspecciones regulares para evitar problemas durante las estadías.
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    📋 Aspectos Legales y Tributarios
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Registro de actividad:</strong> Asegúrate de cumplir con los requisitos municipales para alquiler de viviendas.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Obligaciones tributarias:</strong> Declara correctamente los ingresos generados por el alquiler.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-700 mt-1">•</span>
                      <div>
                        <strong>Seguro de arrendador:</strong> Considera un seguro que proteja tanto tu propiedad como a los huéspedes.
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                <h3 className="text-lg font-semibold text-blue-900 mb-4">
                  🚀 Únete a Hospelia
                </h3>
                <p className="text-blue-800 mb-4">
                  ¿Tienes un apartamento amoblado en Cali y quieres maximizar tus ingresos? Te ayudamos a gestionar tu propiedad.
                </p>
                <Link
                  href="/contacto"
                  className="inline-flex items-center justify-center px-4 py-2 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors w-full"
                >
                  Registrarme como anfitrión
                </Link>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  📊 Estadísticas del Mercado
                </h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex justify-between">
                    <span>Ocupación promedio:</span>
                    <span className="font-semibold">75%</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Tarjeta diaria promedio:</span>
                    <span className="font-semibold">$120.000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Estadía promedio:</span>
                    <span className="font-semibold">4.5 días</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Zonas más demandadas:</span>
                    <span className="font-semibold">Norte, Sur</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  🎯 Zonas Recomendadas
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• <strong>Norte de Cali:</strong> Zonas exclusivas, alta demanda</li>
                  <li>• <strong>Sur de Cali:</strong> Cercanía a universidades</li>
                  <li>• <strong>Centro:</strong> Turistas y negocios</li>
                  <li>• <strong>Bochalema:</strong> Popular entre estudiantes</li>
                  <li>• <strong>Valle del Lili:</strong> Sector médico</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Herramientas Recomendadas
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">📅 Gestión de Reservas</h3>
                <p className="text-sm text-gray-700">Software para calendarizar y gestionar reservas de manera eficiente.</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">💳 Pagos Seguros</h3>
                <p className="text-sm text-gray-700">Plataformas confiables para procesar pagos de huéspedes.</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">📞 Comunicación</h3>
                <p className="text-sm text-gray-700">Herramientas para mantener contacto constante con tus huéspedes.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
