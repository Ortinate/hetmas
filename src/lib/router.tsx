import { type AnchorHTMLAttributes, type MouseEvent, useEffect, useState } from 'react';

export type PageKey =
  | 'home'
  | 'services'
  | 'service-detail'
  | 'hseq'
  | 'about'
  | 'contact'
  | 'not-found';

export interface RouteMatch {
  page: PageKey;
  slug?: string;
  pathname: string;
  search: string;
  queryParams: Record<string, string>;
}

const NAVIGATE_EVENT = 'hetmas:navigate';

function safeDecodeURIComponent(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function parseQueryString(search: string): Record<string, string> {
  const params: Record<string, string> = {};
  const cleaned = search.charAt(0) === '?' ? search.slice(1) : search;
  if (!cleaned) {
    return params;
  }

  const pairs = cleaned.split('&');
  for (let i = 0; i < pairs.length; i += 1) {
    const pair = pairs[i];
    if (!pair) continue;
    const eqIndex = pair.indexOf('=');
    const rawKey = eqIndex === -1 ? pair : pair.slice(0, eqIndex);
    const rawVal = eqIndex === -1 ? '' : pair.slice(eqIndex + 1);
    const key = safeDecodeURIComponent(rawKey.replace(/\+/g, ' '));
    const val = safeDecodeURIComponent(rawVal.replace(/\+/g, ' '));
    if (key) {
      params[key] = val;
    }
  }

  return params;
}

function normalizePathname(rawPath: string): string {
  let cleaned = rawPath || '/';
  if (cleaned.charAt(0) !== '/') {
    cleaned = '/' + cleaned;
  }
  while (cleaned.length > 1 && cleaned.charAt(cleaned.length - 1) === '/') {
    cleaned = cleaned.slice(0, -1);
  }
  return cleaned;
}

export function parseRoute(pathname: string, search = ''): RouteMatch {
  let rawPath = pathname || '/';
  let rawSearch = search || '';

  const hashIndex = rawPath.indexOf('#');
  if (hashIndex !== -1) {
    rawPath = rawPath.slice(0, hashIndex);
  }

  const queryIndex = rawPath.indexOf('?');
  if (queryIndex !== -1) {
    if (!rawSearch) {
      rawSearch = rawPath.slice(queryIndex);
    }
    rawPath = rawPath.slice(0, queryIndex);
  }

  const normalizedSearch = rawSearch
    ? rawSearch.charAt(0) === '?'
      ? rawSearch
      : '?' + rawSearch
    : '';
  const normalizedPath = normalizePathname(rawPath);
  const queryParams = parseQueryString(normalizedSearch);

  if (normalizedPath === '/') {
    return {
      page: 'home',
      pathname: normalizedPath,
      search: normalizedSearch,
      queryParams,
    };
  }

  if (normalizedPath === '/services') {
    return {
      page: 'services',
      pathname: normalizedPath,
      search: normalizedSearch,
      queryParams,
    };
  }

  if (normalizedPath.indexOf('/services/') === 0) {
    const remainder = normalizedPath.slice('/services/'.length);
    if (remainder && remainder.indexOf('/') === -1) {
      const slug = safeDecodeURIComponent(remainder).toLowerCase();
      return {
        page: 'service-detail',
        slug,
        pathname: normalizedPath,
        search: normalizedSearch,
        queryParams,
      };
    }
  }

  if (normalizedPath === '/hseq') {
    return {
      page: 'hseq',
      pathname: normalizedPath,
      search: normalizedSearch,
      queryParams,
    };
  }

  if (normalizedPath === '/about') {
    return {
      page: 'about',
      pathname: normalizedPath,
      search: normalizedSearch,
      queryParams,
    };
  }

  if (normalizedPath === '/contact') {
    return {
      page: 'contact',
      pathname: normalizedPath,
      search: normalizedSearch,
      queryParams,
    };
  }

  return {
    page: 'not-found',
    pathname: normalizedPath,
    search: normalizedSearch,
    queryParams,
  };
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function scrollToTopSafely(): void {
  if (typeof window === 'undefined') {
    return;
  }
  const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
  try {
    window.scrollTo({ top: 0, left: 0, behavior });
  } catch {
    window.scrollTo(0, 0);
  }
}

export function scrollToElementSafely(el: HTMLElement | null): void {
  if (!el) {
    return;
  }
  const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
  try {
    el.scrollIntoView({ behavior, block: 'start' });
  } catch {
    try {
      el.scrollIntoView(true);
    } catch {
      // Ignore on unsupported environments
    }
  }
}

function dispatchNavigateEvent(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.dispatchEvent(new Event(NAVIGATE_EVENT));
  } catch {
    try {
      const legacyEvent = document.createEvent('Event');
      legacyEvent.initEvent(NAVIGATE_EVENT, false, false);
      window.dispatchEvent(legacyEvent);
    } catch {
      // Ignore if synthetic events are unavailable
    }
  }
}

export function navigate(to: string): void {
  if (typeof window === 'undefined') {
    return;
  }

  const hashIndex = to.indexOf('#');
  const hashId = hashIndex !== -1 ? to.slice(hashIndex + 1) : '';
  const current = window.location.pathname + window.location.search + window.location.hash;

  if (current !== to) {
    try {
      window.history.pushState(null, '', to);
    } catch {
      window.location.assign(to);
      return;
    }
    dispatchNavigateEvent();
  }

  if (hashId) {
    const target = document.getElementById(safeDecodeURIComponent(hashId));
    if (target) {
      scrollToElementSafely(target);
      return;
    }
  }

  scrollToTopSafely();
}

export function useRouter(): RouteMatch {
  const [route, setRoute] = useState<RouteMatch>(() => {
    if (typeof window === 'undefined') {
      return parseRoute('/', '');
    }
    return parseRoute(window.location.pathname, window.location.search);
  });

  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search));
    };

    window.addEventListener('popstate', syncRoute);
    window.addEventListener(NAVIGATE_EVENT, syncRoute);

    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener(NAVIGATE_EVENT, syncRoute);
    };
  }, []);

  return route;
}

export interface AppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

function isSameOriginRelativePath(to: string): boolean {
  return to.charAt(0) === '/' && to.charAt(1) !== '/';
}

export function AppLink({ to, onClick, children, ...rest }: AppLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(event);
    }
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (rest.target && rest.target !== '_self') ||
      typeof rest.download !== 'undefined' ||
      !isSameOriginRelativePath(to)
    ) {
      return;
    }

    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
