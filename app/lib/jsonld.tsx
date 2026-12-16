import { SITE_URL } from './site';
import { PAGES, type PageInfo } from './pages';
import { CONTENT_REVIEW, DOCTOR_ID_PATH } from './doctor';

/** Renders one JSON-LD block. `<` is escaped so page text can never close the tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/**
 * Page-level graph: a MedicalWebPage tied to the sitewide clinic/website nodes
 * (see app/layout.tsx) plus its breadcrumb trail. Add `reviewedBy` here only
 * once a named reviewer is shown on the page.
 */
export function pageJsonLd(page: PageInfo, headline: string) {
  const url = `${SITE_URL}${page.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#webpage`,
        url,
        name: headline,
        inLanguage: 'ko-KR',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#clinic` },
        dateModified: page.modified,
        // Claim a reviewer only once the physician has actually signed off.
        ...(!CONTENT_REVIEW.draft && {
          reviewedBy: { '@id': `${SITE_URL}${DOCTOR_ID_PATH}` },
          lastReviewed: CONTENT_REVIEW.reviewedAt,
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: PAGES.home.name, item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: page.name, item: url },
        ],
      },
    ],
  };
}
