import { Metadata } from 'next';
import { decodeTagParam, encodeTagSegment, getAllTags, getPostsByTag } from '@/lib/blog';
import { BlogList } from '@/components/blog';

interface PageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags('es');
  return tags.map((tag) => ({ tag: encodeTagSegment(tag) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  const tagName = decodeTagParam(tag);
  const segment = encodeTagSegment(tagName);
  const hasEnglishVersion = getPostsByTag(tagName, 'en').length > 0;

  return {
    title: `${tagName} - Blog`,
    description: `Artículos sobre ${tagName} en el blog de Legasint.`,
    // Las páginas de etiqueta son navegación, no contenido propio: fuera del índice,
    // pero Google sigue los enlaces a los posts.
    robots: { index: false, follow: true },
    alternates: {
      canonical: `https://legasint.com/blog/tag/${segment}`,
      languages: {
        'es': `https://legasint.com/blog/tag/${segment}`,
        ...(hasEnglishVersion && { 'en': `https://legasint.com/blog/en/tag/${segment}` }),
        'x-default': `https://legasint.com/blog/tag/${segment}`,
      },
    },
  };
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;
  const posts = getPostsByTag(decodeTagParam(tag), 'es');

  return <BlogList posts={posts} locale="es" />;
}
