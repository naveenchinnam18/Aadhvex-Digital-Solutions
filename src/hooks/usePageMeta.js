
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ORIGIN = 'https://aadhvex-digital-solutions.onrender.com';

const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

function getTag(selector, tagName, attrs) {
  let el = document.head.querySelector(selector);

  if (!el) {
    el = document.createElement(tagName);

    Object.entries(attrs).forEach(([key, value]) => {
      el.setAttribute(key, value);
    });

    document.head.appendChild(el);
  }

  return el;
}

function setContent(selector, attrs, value) {
  getTag(selector, 'meta', attrs).setAttribute('content', value);
}

export default function usePageMeta(
  title,
  description,
  { noindex = false } = {}
) {
  const { pathname } = useLocation();

  useEffect(() => {
    const path =
      pathname === '/'
        ? '/'
        : pathname.replace(/\/+$/, '');

    const url = `${ORIGIN}${path}`;

    document.title = title;

    // Remove duplicate robots meta tags and set the correct directive.
    const robotsTags = document.head.querySelectorAll(
      'meta[name="robots"]'
    );

    robotsTags.forEach((tag, index) => {
      if (index > 0) tag.remove();
    });

    setContent(
      'meta[name="robots"]',
      { name: 'robots' },
      noindex ? 'noindex, follow' : DEFAULT_ROBOTS
    );

    // Page-specific canonical URL.
    getTag('link[rel="canonical"]', 'link', {
      rel: 'canonical',
    }).setAttribute('href', url);

    // Meta description.
    setContent(
      'meta[name="description"]',
      { name: 'description' },
      description
    );

    // Open Graph.
    setContent(
      'meta[property="og:title"]',
      { property: 'og:title' },
      title
    );

    setContent(
      'meta[property="og:description"]',
      { property: 'og:description' },
      description
    );

    setContent(
      'meta[property="og:url"]',
      { property: 'og:url' },
      url
    );

    // Twitter metadata.
    setContent(
      'meta[name="twitter:title"]',
      { name: 'twitter:title' },
      title
    );

    setContent(
      'meta[name="twitter:description"]',
      { name: 'twitter:description' },
      description
    );

  }, [title, description, noindex, pathname]);
}
