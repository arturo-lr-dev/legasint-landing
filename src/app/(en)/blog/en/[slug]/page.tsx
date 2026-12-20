import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPostBySlug, getPostMetaTitle, getPostSlugs, getAdjacentPosts, getRelatedPosts, extractHeadings } from '@/lib/blog';
import { getAlternateSlug } from '@/lib/slug-mapping';
import { BlogPostView } from '@/components/blog';
import MDXContent from '@/components/blog/MDXContent';
import { ArticleJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd';
const BASE_URL = 'https://legasint.com';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getPostSlugs('en');
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug, 'en');

  if (!post) {
    return {
      title: 'Post not found',
    };
  }

  const canonicalUrl = `${BASE_URL}/blog/en/${slug}`;
  const alternateEsSlug = getAlternateSlug(slug, 'en');

  return {
    title: getPostMetaTitle(post),
    description: post.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en': canonicalUrl,
        ...(alternateEsSlug && { 'es': `${BASE_URL}/blog/${alternateEsSlug}` }),
        'x-default': alternateEsSlug ? `${BASE_URL}/blog/${alternateEsSlug}` : canonicalUrl,
      },
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      locale: 'en_US',
      alternateLocale: ['es_ES'],
      url: canonicalUrl,
      siteName: 'Legasint',
      images: [{ url: post.image || '/og-image.png', alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [post.image || '/og-image.png'],
    },
  };
}

export default async function BlogPostPageEN({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug, 'en');

  if (!post) {
    notFound();
  }

  const { previous, next } = getAdjacentPosts(slug, 'en');
  const related = getRelatedPosts(slug, 'en');
  const tocItems = extractHeadings(post.content);

  return (
    <>
      <ArticleJsonLd post={post} locale="en" />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: BASE_URL },
          { name: 'Blog', url: `${BASE_URL}/blog/en` },
          { name: post.title, url: `${BASE_URL}/blog/en/${slug}` },
        ]}
      />
      <BlogPostView post={post} previousPost={previous} nextPost={next} relatedPosts={related} tocItems={tocItems}>
        <MDXContent source={post.content} />
      </BlogPostView>
    </>
  );
}
