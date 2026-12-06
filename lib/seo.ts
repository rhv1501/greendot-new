import { BRAND, FAQS } from '@/data/greendot';
import type { ProjectCaseStudy } from '@/types/greendot';

export function buildRootJsonLdGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'HomeAndConstructionBusiness'],
        '@id': `${BRAND.domain}/#organization`,
        name: BRAND.name,
        url: BRAND.domain,
        email: BRAND.email,
        telephone: '+918148130116',
        description:
          'Customized prefabricated construction (LGSF, PUF, Hybrid) and turnkey interior fit-outs in Chennai & South India.',
        founder: {
          '@type': 'Person',
          name: BRAND.founder,
          jobTitle: 'Founder & Project Lead',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Chennai',
          addressRegion: 'Tamil Nadu',
          addressCountry: 'IN',
        },
        areaServed: BRAND.areaServed.map((area) => ({
          '@type': 'Place',
          name: area,
        })),
      },
      {
        '@type': 'Service',
        '@id': `${BRAND.domain}/#service`,
        serviceType:
          'Customized Prefabricated Construction & Turnkey Interior Fit-Outs',
        provider: {
          '@id': `${BRAND.domain}/#organization`,
        },
        areaServed: BRAND.areaServed,
        description:
          'End-to-end LGSF steel framing, insulated PUF envelopes, and turnkey interior execution for rooftops, cafés, farmhouses, and commercial annexes.',
      },
      {
        '@type': 'FAQPage',
        '@id': `${BRAND.domain}/#faq`,
        mainEntity: FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildProjectJsonLd(project: ProjectCaseStudy) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    locationCreated: {
      '@type': 'Place',
      name: project.location,
    },
    creator: {
      '@id': `${BRAND.domain}/#organization`,
    },
    url: `${BRAND.domain}/projects/${project.slug}`,
    image: `${BRAND.domain}${project.image.url}`,
  };
}

