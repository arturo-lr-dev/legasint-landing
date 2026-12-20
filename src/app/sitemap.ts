import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { getAlternateSlug } from '@/lib/slug-mapping';

export const dynamic = 'force-static';

const BASE_URL = 'https://legasint.com';

function latestDate(dates: string[], fallback: string): string {
  if (dates.length === 0) return fallback;
  return dates.reduce((a, b) => (new Date(a) > new Date(b) ? a : b));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date().toISOString();
  const esPosts = getAllPosts('es');
  const enPosts = getAllPosts('en');
  const latestEsDate = latestDate(esPosts.map((p) => p.date), currentDate);
  const latestEnDate = latestDate(enPosts.map((p) => p.date), currentDate);

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          es: BASE_URL,
          en: `${BASE_URL}/en`,
          'x-default': BASE_URL,
        },
      },
    },
    {
      url: `${BASE_URL}/en`,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${BASE_URL}/en`,
          es: BASE_URL,
          'x-default': BASE_URL,
        },
      },
    },
    {
      url: `${BASE_URL}/diagnostico`,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: {
        languages: {
          es: `${BASE_URL}/diagnostico`,
          en: `${BASE_URL}/en/diagnostico`,
          'x-default': `${BASE_URL}/diagnostico`,
        },
      },
    },
    {
      url: `${BASE_URL}/en/diagnostico`,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${BASE_URL}/en/diagnostico`,
          es: `${BASE_URL}/diagnostico`,
          'x-default': `${BASE_URL}/diagnostico`,
        },
      },
    },
    {
      url: `${BASE_URL}/contacto`,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          es: `${BASE_URL}/contacto`,
          en: `${BASE_URL}/contact`,
          'x-default': `${BASE_URL}/contacto`,
        },
      },
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${BASE_URL}/contact`,
          es: `${BASE_URL}/contacto`,
          'x-default': `${BASE_URL}/contacto`,
        },
      },
    },
    {
      url: `${BASE_URL}/servicios`,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: {
        languages: {
          es: `${BASE_URL}/servicios`,
          en: `${BASE_URL}/services`,
          'x-default': `${BASE_URL}/servicios`,
        },
      },
    },
    {
      url: `${BASE_URL}/services`,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${BASE_URL}/services`,
          es: `${BASE_URL}/servicios`,
          'x-default': `${BASE_URL}/servicios`,
        },
      },
    },
    {
      url: `${BASE_URL}/erp-a-medida`,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: {
        languages: {
          es: `${BASE_URL}/erp-a-medida`,
          en: `${BASE_URL}/custom-erp`,
          'x-default': `${BASE_URL}/erp-a-medida`,
        },
      },
    },
    {
      url: `${BASE_URL}/custom-erp`,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${BASE_URL}/custom-erp`,
          es: `${BASE_URL}/erp-a-medida`,
          'x-default': `${BASE_URL}/erp-a-medida`,
        },
      },
    },
    {
      url: `${BASE_URL}/software-a-medida`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/cto-as-a-service`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/automatizacion-ia`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/desarrollo-saas`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/crm-a-medida`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/desarrollo-mvp`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: latestEsDate,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          es: `${BASE_URL}/blog`,
          en: `${BASE_URL}/blog/en`,
          'x-default': `${BASE_URL}/blog`,
        },
      },
    },
    {
      url: `${BASE_URL}/blog/en`,
      lastModified: latestEnDate,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${BASE_URL}/blog/en`,
          es: `${BASE_URL}/blog`,
          'x-default': `${BASE_URL}/blog`,
        },
      },
    },
  ];

  // Spanish blog posts with alternates
  const spanishPosts = esPosts.map((post) => {
    const enSlug = getAlternateSlug(post.slug, 'es');
    return {
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: post.date,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      ...(enSlug && {
        alternates: {
          languages: {
            es: `${BASE_URL}/blog/${post.slug}`,
            en: `${BASE_URL}/blog/en/${enSlug}`,
            'x-default': `${BASE_URL}/blog/${post.slug}`,
          },
        },
      }),
    };
  });

  // English blog posts with alternates
  const englishPosts = enPosts.map((post) => {
    const esSlug = getAlternateSlug(post.slug, 'en');
    return {
      url: `${BASE_URL}/blog/en/${post.slug}`,
      lastModified: post.date,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      ...(esSlug && {
        alternates: {
          languages: {
            en: `${BASE_URL}/blog/en/${post.slug}`,
            es: `${BASE_URL}/blog/${esSlug}`,
            'x-default': `${BASE_URL}/blog/${esSlug}`,
          },
        },
      }),
    };
  });

  // Las páginas de etiqueta son noindex (navegación): no van al sitemap.

  return [...staticPages, ...spanishPosts, ...englishPosts];
}
