import { Metadata } from 'next';
import { getAllPosts } from '@/lib/blog';
import { BlogList } from '@/components/blog';

export const metadata: Metadata = {
  title: 'Blog de software a medida, ERP e IA para pymes',
  description: 'Guías prácticas para pymes sobre software a medida, ERP, integraciones y automatización con IA: cuándo compensa, qué tener en cuenta y cómo empezar.',
  openGraph: {
    title: 'Blog de software a medida, ERP e IA para pymes | Legasint',
    description: 'Guías prácticas para pymes sobre software a medida, ERP, integraciones y automatización con IA: cuándo compensa, qué tener en cuenta y cómo empezar.',
    url: 'https://legasint.com/blog',
    siteName: 'Legasint',
    locale: 'es_ES',
    type: 'website',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog de software a medida, ERP e IA para pymes | Legasint',
    description: 'Guías prácticas para pymes sobre software a medida, ERP, integraciones y automatización con IA: cuándo compensa, qué tener en cuenta y cómo empezar.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://legasint.com/blog',
    languages: {
      'es': 'https://legasint.com/blog',
      'en': 'https://legasint.com/blog/en',
      'x-default': 'https://legasint.com/blog',
    },
  },
};

export default function BlogPage() {
  const posts = getAllPosts('es');

  return <BlogList posts={posts} locale="es" />;
}
