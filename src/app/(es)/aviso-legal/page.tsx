import { Metadata } from 'next';
import Link from 'next/link';
import { legalEntity } from '@/data/legal';

export const metadata: Metadata = {
  title: 'Aviso legal y condiciones de uso',
  description: 'Datos identificativos de Legasint, S.L. y condiciones de uso del sitio web legasint.com.',
  alternates: {
    canonical: 'https://legasint.com/aviso-legal',
    languages: {
      'es': 'https://legasint.com/aviso-legal',
      'en': 'https://legasint.com/legal-notice',
      'x-default': 'https://legasint.com/aviso-legal',
    },
  },
  openGraph: {
    title: 'Aviso legal y condiciones de uso',
    description: 'Datos identificativos de Legasint, S.L. y condiciones de uso del sitio web legasint.com.',
    url: 'https://legasint.com/aviso-legal',
    locale: 'es_ES',
  },
};

export default function AvisoLegalPage() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-blue-900 to-purple-900 pt-28 pb-16 px-4">
      <article className="max-w-3xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-8 md:p-10 border border-white/20 text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Aviso legal y condiciones de uso</h1>

        <p className="text-blue-200 mb-6">
          Esta página identifica al titular de legasint.com, conforme al artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI), y recoge las condiciones de uso del sitio web.
        </p>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">1. Titular del sitio web</h2>
          <p className="text-blue-100 leading-relaxed">
            <strong>Titular:</strong> {legalEntity.name} (Sociedad Unipersonal) <br />
            <strong>NIF:</strong> {legalEntity.taxId} <br />
            <strong>Domicilio social:</strong> {legalEntity.address} <br />
            <strong>Datos registrales:</strong> Registro Mercantil de Madrid, hoja {legalEntity.registrySheet} <br />
            <strong>Email:</strong> {legalEntity.email} <br />
            <strong>Teléfono:</strong> {legalEntity.phone} <br />
            <strong>Web:</strong> {legalEntity.website}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">2. Condiciones de uso</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            Estas condiciones se aplican a cualquier persona que visite este sitio web. El acceso es gratuito y no exige registro.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Te comprometes a usar el sitio de forma lícita, a no dañar ni sobrecargar su funcionamiento, a no intentar acceder a áreas restringidas y a facilitar datos veraces en los formularios.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">3. Contratación de servicios</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            Este sitio presenta los servicios de Legasint y permite solicitar información, pero no permite contratarlos en línea. Enviar un formulario o solicitar un diagnóstico gratuito no obliga a contratar.
          </p>
          <p className="text-blue-100 leading-relaxed">
            El alcance, el precio, los plazos, la propiedad del software y las garantías de cada proyecto se regulan en la propuesta o el contrato que firmen las partes, que prevalece sobre la información general de esta web.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">4. Contenido informativo</h2>
          <p className="text-blue-100 leading-relaxed">
            Los contenidos del sitio y del blog son informativos y pueden no estar completos o actualizados. No constituyen asesoramiento jurídico, fiscal ni profesional para un caso concreto.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">5. Propiedad intelectual e industrial</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            Los textos, diseños, código, logotipos y demás elementos del sitio pertenecen a Legasint o se utilizan con autorización o licencia de sus titulares. Las marcas de terceros pertenecen a sus respectivos propietarios.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Puedes enlazar y citar los contenidos indicando la fuente. Cualquier otra reproducción, distribución o transformación requiere autorización previa, salvo en los casos permitidos por la ley.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">6. Responsabilidad y enlaces externos</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            Trabajamos para que el sitio funcione correctamente, pero no podemos garantizar que esté siempre disponible o libre de errores. No respondemos de los daños derivados de un uso indebido del sitio.
          </p>
          <p className="text-blue-100 leading-relaxed mb-3">
            Los enlaces a webs de terceros se ofrecen como referencia. No controlamos su contenido; si detectas alguno ilícito, avísanos y lo revisaremos.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Nada de lo anterior excluye ni limita la responsabilidad que legalmente no pueda excluirse o limitarse.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">7. Protección de datos y cookies</h2>
          <p className="text-blue-100 leading-relaxed">
            El tratamiento de datos personales y el uso de cookies se explican en la{' '}
            <Link href="/politica-de-privacidad" className="underline underline-offset-2 hover:text-white">política de privacidad</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">8. Cambios, ley aplicable y jurisdicción</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            Podemos actualizar esta página para reflejar cambios legales o del sitio. Se aplicará la versión publicada en cada momento.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Estas condiciones se rigen por la ley española. Las controversias se someterán a los juzgados y tribunales de Madrid, sin perjuicio del fuero y de los derechos que correspondan legalmente a los consumidores.
          </p>
        </section>
      </article>
    </main>
  );
}
