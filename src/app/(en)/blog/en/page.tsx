import { Metadata } from 'next';
import { getAllPosts } from '@/lib/blog';
import { BlogList } from '@/components/blog';

export const metadata: Metadata = {
  title: 'Custom software, ERP and AI automation blog',
  description: 'Practical guides on custom software, ERP, integrations and AI automation for small and mid-sized businesses: when it pays off and how to start.',
  openGraph: {
    title: 'Custom software, ERP and AI automation blog | Legasint',
    description: 'Practical guides on custom software, ERP, integrations and AI automation for small and mid-sized businesses: when it pays off and how to start.',
    url: 'https://legasint.com/blog/en',
    siteName: 'Legasint',
    locale: 'en_US',
    type: 'website',
    images: ['/og-image-en.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom software, ERP and AI automation blog | Legasint',
    description: 'Practical guides on custom software, ERP, integrations and AI automation for small and mid-sized businesses: when it pays off and how to start.',
    images: ['/og-image-en.png'],
  },
  alternates: {
    canonical: 'https://legasint.com/blog/en',
    languages: {
      'en': 'https://legasint.com/blog/en',
      'es': 'https://legasint.com/blog',
      'x-default': 'https://legasint.com/blog',
    },
  },
};

export default function BlogPageEN() {
  const posts = getAllPosts('en');

  return <BlogList posts={posts} locale="en" />;
}
