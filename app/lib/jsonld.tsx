import { SITE_URL } from './site';
import { PAGES, type PageInfo } from './pages';
import { CONTENT_REVIEW, DOCTOR_ID_PATH } from './doctor';
import { enPath, type Locale } from './i18n';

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
 * (see lib/clinic-jsonld.ts) plus its breadcrumb trail. Add `reviewedBy` here only
 * once a named reviewer is shown on the page.
 */
export function pageJsonLd(page: PageInfo, headline: string, locale: Locale = 'ko') {
  const en = locale === 'en';
  const path = en ? enPath(page.path) : page.path;
  const url = `${SITE_URL}${path}`;
  const homeUrl = en ? `${SITE_URL}${enPath('/')}` : `${SITE_URL}/`;
  // The Korean sign-off does not cover the English translation, so the English
  // pages claim a reviewer only once englishReviewedAt is set.
  const reviewedAt = en ? CONTENT_REVIEW.englishReviewedAt : CONTENT_REVIEW.reviewedAt;
  const reviewed = !CONTENT_REVIEW.draft && !!reviewedAt;
  const doctorId = en ? `${SITE_URL}${enPath('/doctor')}#physician` : `${SITE_URL}${DOCTOR_ID_PATH}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#webpage`,
        url,
        name: headline,
        inLanguage: en ? 'en' : 'ko-KR',
        isPartOf: { '@id': en ? `${homeUrl}#website` : `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#clinic` },
        dateModified: page.modified,
        // Claim a reviewer only once the physician has actually signed off.
        ...(reviewed && {
          reviewedBy: { '@id': doctorId },
          lastReviewed: reviewedAt,
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: en ? PAGES.home.nameEn : PAGES.home.name, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: en ? page.nameEn : page.name, item: url },
        ],
      },
    ],
  };
}
