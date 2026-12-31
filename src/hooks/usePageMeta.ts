import { useEffect } from 'react';
import { ALLOW_INDEXING } from '../config/site';
import { buildCanonicalUrl, buildPageTitle } from '../utils/seo';

interface PageMetaOptions {
  pageName: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown>;
}

const JSON_LD_SCRIPT_ID = 'page-jsonld';

function upsertMeta(
  selector: string,
  attributes: Record<string, string>,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    for (const [key, value] of Object.entries(attributes)) {
      element.setAttribute(key, value);
    }
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function usePageMeta({
  pageName,
  description,
  path,
  ogType = 'website',
  ogImage,
  jsonLd,
}: PageMetaOptions): void {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const title = buildPageTitle(pageName);
    const canonicalUrl = buildCanonicalUrl(path);

    document.title = title;

    upsertMeta('meta[name="description"]', { name: 'description' }, description);
    upsertCanonical(canonicalUrl);

    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, title);
    upsertMeta(
      'meta[property="og:description"]',
      { property: 'og:description' },
      description,
    );
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, ogType);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);

    const existingOgImage = document.head.querySelector<HTMLMetaElement>(
      'meta[property="og:image"]',
    );
    if (ogImage) {
      upsertMeta(
        'meta[property="og:image"]',
        { property: 'og:image' },
        ogImage,
      );
    } else if (existingOgImage) {
      existingOgImage.remove();
    }

    const existingRobots = document.head.querySelector<HTMLMetaElement>(
      'meta[name="robots"]',
    );
    if (!ALLOW_INDEXING) {
      upsertMeta(
        'meta[name="robots"]',
        { name: 'robots' },
        'noindex, nofollow',
      );
    } else if (existingRobots) {
      existingRobots.remove();
    }

    const existingJsonLd = document.getElementById(JSON_LD_SCRIPT_ID);
    if (serializedJsonLd) {
      const script =
        existingJsonLd instanceof HTMLScriptElement
          ? existingJsonLd
          : document.createElement('script');
      script.id = JSON_LD_SCRIPT_ID;
      script.type = 'application/ld+json';
      script.textContent = serializedJsonLd;
      if (!existingJsonLd) {
        document.head.appendChild(script);
      }
    } else if (existingJsonLd) {
      existingJsonLd.remove();
    }

    return () => {
      if (serializedJsonLd) {
        document.getElementById(JSON_LD_SCRIPT_ID)?.remove();
      }
    };
  }, [pageName, description, path, ogType, ogImage, serializedJsonLd]);
}
