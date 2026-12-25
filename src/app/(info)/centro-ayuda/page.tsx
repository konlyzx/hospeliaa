import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Centro de Ayuda - Hospelia',
  description: 'Centro de ayuda de Hospelia. Encuentra respuestas rápidas sobre reservas, pagos, cancelaciones y asistencia 24/7 para huéspedes y anfitriones en Cali.',
  keywords: 'centro de ayuda hospelia, soporte, preguntas frecuentes, ayuda reservas, contacto hospelia',
};

export default function CentroAyudaPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-12 pt-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Centro de Ayuda
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Encuentra respuestas a tus preguntas
          </p>
          
          <div className="text-gray-700 space-y-6">
            <p>
              Bienvenido al centro de ayuda de Hospelia. Aquí encontrarás información útil sobre cómo gestionar 
              tus reservas, métodos de pago, políticas de cancelación y más.
            </p>

            <p>
              Visita nuestra <a href="/ayuda" className="text-blue-600 hover:text-blue-700 underline font-medium">página de ayuda completa</a> 
              donde encontrarás preguntas frecuentes detalladas, guías paso a paso y formas de contactar a nuestro 
              equipo de soporte 24/7.
            </p>

            <div className="bg-blue-50 p-6 rounded-xl mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Contacto directo</h2>
              <ul className="space-y-2">
                <li><strong>Email:</strong> <a href="mailto:ayuda@hospelia.co" className="text-blue-600 hover:text-blue-700 underline">ayuda@hospelia.co</a></li>
                <li><strong>Teléfono:</strong> <a href="tel:+573017546634" className="text-blue-600 hover:text-blue-700 underline">+57 301 754 6634</a></li>
                <li><strong>WhatsApp:</strong> <a href="https://wa.me/573017546634" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 underline">Enviar mensaje</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 