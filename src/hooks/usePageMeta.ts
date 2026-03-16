import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_NAME = 'KELI JEANS';
const BASE_URL = 'https://kelijeans.ba';
const DEFAULT_OG_IMAGE = '/og-image.jpg';

interface PageMetaOptions {
  ogImage?: string;
  ogType?: string;
  jsonLd?: Record<string, unknown>;
}

function setMetaTag(attr: string, key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}

const JSON_LD_ID = 'page-json-ld';

function setJsonLd(data: Record<string, unknown> | undefined) {
  let script = document.getElementById(JSON_LD_ID) as HTMLScriptElement | null;
  if (!data) {
    script?.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = JSON_LD_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function usePageMeta(title: string, description: string, options?: PageMetaOptions) {
  const { pathname } = useLocation();
  const ogImage = options?.ogImage || DEFAULT_OG_IMAGE;
  const ogType = options?.ogType || 'website';

  useEffect(() => {
    const fullTitle = `${title} | ${SITE_NAME}`;
    const canonicalUrl = `${BASE_URL}${pathname}`;
    const imageUrl = ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage}`;

    // Title
    document.title = fullTitle;

    // Standard meta
    setMetaTag('name', 'description', description);

    // Open Graph
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', imageUrl);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:url', canonicalUrl);

    // Twitter Card
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', imageUrl);

    // Canonical
    setCanonical(canonicalUrl);

    // JSON-LD
    setJsonLd(options?.jsonLd);

    return () => {
      setJsonLd(undefined);
    };
  }, [title, description, pathname, ogImage, ogType, options?.jsonLd]);
}
