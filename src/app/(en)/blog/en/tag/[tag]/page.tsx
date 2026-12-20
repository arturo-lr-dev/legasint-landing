import { Metadata } from 'next';
import { decodeTagParam, encodeTagSegment, getAllTags, getPostsByTag } from '@/lib/blog';
import { BlogList } from '@/components/blog';

interface PageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags('en');
  return tags.map((tag) => ({ tag: encodeTagSegment(tag) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  const tagName = decodeTagParam(tag);
  const segment = encodeTagSegment(tagName);
  const hasSpanishVersion = getPostsByTag(tagName, 'es').length > 0;

  return {
    title: `${tagName} - Blog`,
    description: `Articles about ${tagName} on the Legasint blog.`,
    // Tag pages are navigation, not content: keep them out of the index but let
    // Google follow the links to the posts.
    robots: { index: false, follow: true },
    alternates: {
      canonical: `https://legasint.com/blog/en/tag/${segment}`,
      languages: {
        'en': `https://legasint.com/blog/en/tag/${segment}`,
        ...(hasSpanishVersion && { 'es': `https://legasint.com/blog/tag/${segment}` }),
        'x-default': hasSpanishVersion
          ? `https://legasint.com/blog/tag/${segment}`
          : `https://legasint.com/blog/en/tag/${segment}`,
      },
    },
  };
}

export default async function TagPageEN({ params }: PageProps) {
  const { tag } = await params;
  const posts = getPostsByTag(decodeTagParam(tag), 'en');

  return <BlogList posts={posts} locale="en" />;
}
