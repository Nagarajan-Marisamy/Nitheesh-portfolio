import { useEffect } from 'react';

const upsertMeta = (selector, attrName, attrValue, content) => {
  if (!content) return null;
  let el = document.head.querySelector(selector);
  const created = !el;
  const previousContent = el ? el.getAttribute('content') : null;

  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);

  return () => {
    if (created) {
      el.remove();
    } else if (previousContent !== null) {
      el.setAttribute('content', previousContent);
    }
  };
};

const upsertCanonical = (href) => {
  if (!href) return null;
  let el = document.head.querySelector('link[rel="canonical"]');
  const created = !el;
  const previousHref = el ? el.getAttribute('href') : null;

  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);

  return () => {
    if (created) {
      el.remove();
    } else if (previousHref !== null) {
      el.setAttribute('href', previousHref);
    }
  };
};

const SEO = ({
  title,
  description,
  keywords,
  canonical,
  robots = 'index, follow, max-image-preview:large, max-video-preview:-1',
  ogType = 'website',
  ogImage,
  ogVideo,
  twitterCard = 'summary_large_image',
  structuredData,
}) => {
  useEffect(() => {
    const previousTitle = document.title;
    if (title) {
      document.title = title;
    }

    const cleanups = [
      upsertMeta('meta[name="description"]', 'name', 'description', description),
      upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords),
      upsertMeta('meta[name="robots"]', 'name', 'robots', robots),
      upsertMeta('meta[property="og:title"]', 'property', 'og:title', title),
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', description),
      upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType),
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical),
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImage),
      upsertMeta('meta[property="og:video"]', 'property', 'og:video', ogVideo),
      upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', twitterCard),
      upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title),
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description),
      upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage),
      upsertCanonical(canonical),
    ].filter(Boolean);

    let ldScript = null;
    if (structuredData) {
      ldScript = document.createElement('script');
      ldScript.type = 'application/ld+json';
      ldScript.setAttribute('data-seo-route', 'true');
      ldScript.textContent = JSON.stringify(structuredData);
      document.head.appendChild(ldScript);
    }

    return () => {
      document.title = previousTitle;
      cleanups.forEach((cleanup) => cleanup());
      if (ldScript) {
        ldScript.remove();
      }
    };
  }, [title, description, keywords, canonical, robots, ogType, ogImage, ogVideo, twitterCard, structuredData]);

  return null;
};

export default SEO;
