import { useEffect } from 'react';

const SITE_URL = 'https://desdebali.com';
const DEFAULT_IMAGE = `${SITE_URL}/assets/hero-workspace.webp`;
const DEFAULT_TITLE = 'Desde Bali — Asesoría & Consultoría en Indonesia';
const DEFAULT_DESC = 'Asesoramiento experto, real y operativo para vivir, invertir o trasladarte a Bali e Indonesia sin sorpresas. De la mano de un gestor hotelero en activo.';

function setMetaTag(attrName, attrValue, content) {
  let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonical(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(schemaData) {
  const SCRIPT_ID = 'seo-jsonld';
  let script = document.getElementById(SCRIPT_ID);
  
  if (schemaData) {
    if (!script) {
      script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schemaData);
  } else if (script) {
    script.remove();
  }
}

export default function SEO({
  title,
  description = DEFAULT_DESC,
  pathname = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  schema = null,
}) {
  const fullTitle = title ? `${title} | Desde Bali` : DEFAULT_TITLE;
  const canonicalUrl = `${SITE_URL}${pathname}`;
  const fullImageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  useEffect(() => {
    // 1. Document Title
    document.title = fullTitle;

    // 2. Primary Meta Tags
    setMetaTag('name', 'description', description);
    setCanonical(canonicalUrl);

    // 3. Open Graph Tags
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:image', fullImageUrl);
    setMetaTag('property', 'og:site_name', 'Desde Bali');
    setMetaTag('property', 'og:locale', 'es_ES');

    // 4. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', fullImageUrl);

    // 5. JSON-LD Structured Data
    setJsonLd(schema);
  }, [fullTitle, description, canonicalUrl, fullImageUrl, type, schema]);

  return null;
}
