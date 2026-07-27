import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Empleo - Hospelia',
  description: 'Trabaja con nosotros en Hospelia. Explora oportunidades laborales en tecnología, operaciones, atención al cliente y más en Cali, Colombia.',
  keywords: 'empleo hospelia, trabajar en hospelia, ofertas de trabajo cali, empleo tecnología cali, startup cali',
};

export default function EmpleoPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Trabaja con nosotros
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Únete al equipo de Hospelia
          </p>
          
          <div className="text-gray-700 space-y-6">
            <p>
              En Hospelia buscamos personas apasionadas por el turismo, la tecnología y la hospitalidad. 
              Si quieres hacer parte de un equipo innovador que está transformando la forma de alojarse en Cali, 
              nos encantaría conocerte.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">¿Por qué trabajar en Hospelia?</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Ambiente dinámico y cultura de innovación</li>
              <li>Oportunidades de crecimiento profesional</li>
              <li>Trabajo remoto y horarios flexibles</li>
              <li>Equipo multicultural en una startup en crecimiento</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Vacantes actuales</h2>
            <p>
              Actualmente no tenemos posiciones abiertas, pero si crees que puedes aportar a nuestro equipo, 
              envíanos tu hoja de vida a <a href="mailto:comercial@hospelia.co" className="text-blue-600 hover:text-blue-700 underline">comercial@hospelia.co</a> 
              y te tendremos en cuenta para futuras oportunidades.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 