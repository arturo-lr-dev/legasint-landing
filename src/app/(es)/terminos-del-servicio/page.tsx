import { Metadata } from 'next';
import Link from 'next/link';
import { legalEntity } from '@/data/legal';

export const metadata: Metadata = {
  title: 'Términos del servicio',
  description: 'Términos que regulan el uso de las aplicaciones, herramientas y servicios online de Legasint, S.L.',
  alternates: {
    canonical: 'https://legasint.com/terminos-del-servicio',
    languages: {
      'es': 'https://legasint.com/terminos-del-servicio',
      'en': 'https://legasint.com/terms-of-service',
      'x-default': 'https://legasint.com/terminos-del-servicio',
    },
  },
  openGraph: {
    title: 'Términos del servicio',
    description: 'Términos que regulan el uso de las aplicaciones, herramientas y servicios online de Legasint, S.L.',
    url: 'https://legasint.com/terminos-del-servicio',
    locale: 'es_ES',
  },
};

export default function TerminosServicioPage() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-blue-900 to-purple-900 pt-28 pb-16 px-4">
      <article className="max-w-3xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-8 md:p-10 border border-white/20 text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Términos del servicio</h1>

        <p className="text-blue-200 mb-6">
          Estos términos regulan el uso de las aplicaciones, herramientas, integraciones y servicios online que Legasint pone a tu disposición (el «Servicio»). Al usar el Servicio, los aceptas. Si no estás de acuerdo, no lo utilices.
        </p>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">1. Quién presta el Servicio</h2>
          <p className="text-blue-100 leading-relaxed">
            El Servicio lo presta {legalEntity.name}, con NIF {legalEntity.taxId}. Puedes consultar todos los datos de la sociedad en el{' '}
            <Link href="/aviso-legal" className="underline underline-offset-2 hover:text-white">aviso legal</Link>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">2. Ámbito</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            Estos términos se aplican salvo que un servicio concreto tenga condiciones propias o exista un contrato firmado contigo. En ese caso, prevalecen esas condiciones o ese contrato.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Los proyectos de desarrollo a medida se rigen por su propuesta o contrato.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">3. Acceso y cuentas</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            Debes tener capacidad legal para aceptar estos términos. Si actúas en nombre de una empresa, declaras que puedes obligarla.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Si el Servicio requiere una cuenta, facilita datos veraces, protege tus credenciales y avísanos si detectas un acceso no autorizado.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">4. Uso permitido</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            Puedes usar el Servicio de acuerdo con la ley y con estos términos. No está permitido:
          </p>
          <p className="text-blue-100 leading-relaxed">
            vulnerar derechos de terceros; publicar contenido ilícito, engañoso o dañino; enviar spam; introducir software malicioso; eludir medidas de seguridad o límites de uso; ni interferir en el funcionamiento del Servicio.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">5. Tu contenido</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            Conservas todos los derechos sobre los textos, imágenes, vídeos y datos que aportes. Nos autorizas a alojarlos, procesarlos y transmitirlos solo en la medida necesaria para prestarte el Servicio.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Eres responsable de tu contenido y de contar con los derechos y permisos necesarios para usarlo y publicarlo.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">6. Plataformas y servicios de terceros</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            El Servicio puede conectarse con plataformas de terceros, como redes sociales, si tú lo autorizas. Actuaremos en tu cuenta solo dentro de los permisos que concedas, y puedes revocarlos cuando quieras desde la configuración de esa plataforma.
          </p>
          <p className="text-blue-100 leading-relaxed">
            El uso de cada plataforma se rige además por sus propios términos y políticas, que debes cumplir. Legasint no controla esas plataformas ni responde de sus cambios, interrupciones o decisiones sobre tu cuenta o contenido.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">7. Precios y pagos</h2>
          <p className="text-blue-100 leading-relaxed">
            Si un servicio es de pago, te informaremos del precio, los impuestos, la forma de pago, la renovación y la cancelación antes de contratarlo.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">8. Propiedad intelectual</h2>
          <p className="text-blue-100 leading-relaxed">
            El Servicio, su software, diseño y marcas pertenecen a Legasint o a sus licenciantes. Te concedemos un permiso limitado, no exclusivo, intransferible y revocable para usarlo conforme a estos términos.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">9. Protección de datos</h2>
          <p className="text-blue-100 leading-relaxed">
            El tratamiento de tus datos personales se explica en la{' '}
            <Link href="/politica-de-privacidad" className="underline underline-offset-2 hover:text-white">política de privacidad</Link>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">10. Disponibilidad y cambios del Servicio</h2>
          <p className="text-blue-100 leading-relaxed">
            Trabajamos para que el Servicio funcione correctamente, pero no garantizamos que esté siempre disponible o libre de errores. Podemos modificarlo, suspenderlo o retirarlo y, cuando sea posible, avisaremos con antelación razonable si el cambio te afecta de forma importante.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">11. Suspensión y baja</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            Puedes dejar de usar el Servicio en cualquier momento. Para solicitar el cierre de tu cuenta o la eliminación de tus datos, escribe a {legalEntity.email}.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Podemos suspender o cancelar tu acceso si incumples estos términos, si lo exige la ley o si es necesario para proteger el Servicio o a otras personas.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">12. Responsabilidad</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            En la medida que permita la ley, Legasint no responde de daños indirectos, lucro cesante ni pérdidas derivadas de un uso indebido del Servicio, de tu contenido o de servicios de terceros.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Nada en estos términos excluye ni limita la responsabilidad que legalmente no pueda excluirse o limitarse, ni los derechos que te correspondan como consumidor.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">13. Cambios en estos términos</h2>
          <p className="text-blue-100 leading-relaxed">
            Podemos actualizar estos términos. Publicaremos la nueva versión en esta página y, si los cambios son importantes y tenemos tus datos de contacto, te avisaremos antes de que se apliquen.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">14. Ley aplicable y jurisdicción</h2>
          <p className="text-blue-100 leading-relaxed">
            Estos términos se rigen por la ley española. Las controversias se someterán a los juzgados y tribunales de Madrid, sin perjuicio del fuero y de los derechos que correspondan legalmente a los consumidores.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">15. Contacto</h2>
          <p className="text-blue-100 leading-relaxed">
            Para cualquier consulta sobre estos términos, escribe a {legalEntity.email}.
          </p>
        </section>
      </article>
    </main>
  );
}
