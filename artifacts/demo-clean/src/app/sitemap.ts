import type { MetadataRoute } from 'next';
import { servicesData } from '@/data/services';
import { cleaningServicesData } from '@/data/cleaning';
import { governoratesData, getAllAreasWithGov, INDEXABLE_AREA_SLUGS } from '@/data/locations';
import { getLoadedArticles } from '@/data/articles';
import { contentDate, hasContentDate } from '@/data/content-dates';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://democleankw.com';
  const defaultOgImage = `${baseUrl}/og-image.jpg`;
  const brandIdentityImage = `${baseUrl}/demo-clean-identity.webp`;

  // Every URL takes its own real content date from src/data/content-dates.ts.
  // Bump that page's date there in the same batch that changes the page.
  const d = (path: string) => {
    if (!hasContentDate(path)) {
      // Loud in the build log: a sitemap URL without a real content date would
      // otherwise silently take the launch date.
      console.warn(`[sitemap] no content date for ${path} - add it to src/data/content-dates.ts`);
    }
    return new Date(contentDate(path));
  };

  // Static / Core routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: d('/'),
      changeFrequency: 'daily',
      priority: 1.0,
      images: [defaultOgImage, brandIdentityImage],
    },
    {
      url: `${baseUrl}/services`,
      lastModified: d('/services'),
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [defaultOgImage],
    },
    {
      url: `${baseUrl}/cleaning-services`,
      lastModified: d('/cleaning-services'),
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [defaultOgImage],
    },
    {
      url: `${baseUrl}/pest-control-prices`,
      lastModified: d('/pest-control-prices'),
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [defaultOgImage],
    },
    {
      url: `${baseUrl}/commercial/restaurants`,
      lastModified: d('/commercial/restaurants'),
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [defaultOgImage],
    },
    {
      url: `${baseUrl}/coverage`,
      lastModified: d('/coverage'),
      changeFrequency: 'weekly',
      priority: 0.8,
      images: [defaultOgImage],
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: d('/blog'),
      changeFrequency: 'weekly',
      priority: 0.8,
      images: [defaultOgImage],
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: d('/reviews'),
      changeFrequency: 'weekly',
      priority: 0.75,
      images: [brandIdentityImage],
    },
    {
      url: `${baseUrl}/about`,
      lastModified: d('/about'),
      changeFrequency: 'monthly',
      priority: 0.6,
      images: [brandIdentityImage],
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: d('/faq'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: d('/contact'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: d('/privacy'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: d('/terms'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // 7 Pest Control Services
  const serviceRoutes: MetadataRoute.Sitemap = servicesData.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    lastModified: d(`/services/${svc.slug}`),
    changeFrequency: 'weekly',
    priority: 0.85,
    images: [defaultOgImage],
  }));

  // 4 Cleaning Services
  const cleaningRoutes: MetadataRoute.Sitemap = cleaningServicesData.map((svc) => ({
    url: `${baseUrl}/cleaning-services/${svc.slug}`,
    lastModified: d(`/cleaning-services/${svc.slug}`),
    changeFrequency: 'weekly',
    priority: 0.85,
    images: [defaultOgImage],
  }));

  // 6 Governorates
  const governorateRoutes: MetadataRoute.Sitemap = governoratesData.map((gov) => ({
    url: `${baseUrl}/coverage/${gov.slug}`,
    lastModified: d(`/coverage/${gov.slug}`),
    changeFrequency: 'monthly',
    priority: 0.75,
    images: [defaultOgImage],
  }));

  // Priority district pages listed in the sitemap. The other district pages stay live and linked
  // from /coverage and their governorate page, but are served with noindex and are not submitted
  // to search engines for now.
  const areaRoutes: MetadataRoute.Sitemap = getAllAreasWithGov()
    .filter(({ areaSlug }) => INDEXABLE_AREA_SLUGS.has(areaSlug))
    .map(({ govSlug, areaSlug }) => ({
      url: `${baseUrl}/coverage/${govSlug}/${areaSlug}`,
      lastModified: d(`/coverage/${govSlug}/${areaSlug}`),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  // 5 Blog articles
  const articleRoutes: MetadataRoute.Sitemap = getLoadedArticles().map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.7,
    images: [defaultOgImage],
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...cleaningRoutes,
    ...governorateRoutes,
    ...areaRoutes,
    ...articleRoutes,
  ];
}
