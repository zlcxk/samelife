import { useEffect, useState } from 'react';

export type Route =
  | { name: 'landing' }
  | { name: 'assessment' }
  | { name: 'review' }
  | { name: 'result' }
  | { name: 'atlas' }
  | { name: 'archetype'; id: string }
  | { name: 'postcard' }
  | { name: 'model-card' }
  | { name: 'studio' }
  | { name: 'share'; id: string; modules?: string[]; version?: string };

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#\/?/, '').replace(/\/$/, '');
  const [pathPart, queryString = ''] = path.split('?');
  const params = new URLSearchParams(queryString);
  const parts = pathPart.split('/').filter(Boolean);
  if (parts.length === 0) return { name: 'landing' };
  switch (parts[0]) {
    case 'assessment':
      return { name: 'assessment' };
    case 'review':
      return { name: 'review' };
    case 'result':
      return { name: 'result' };
    case 'atlas':
      return parts[1] ? { name: 'archetype', id: decodeURIComponent(parts[1]) } : { name: 'atlas' };
    case 'postcard':
      return { name: 'postcard' };
    case 'model-card':
      return { name: 'model-card' };
    case 'studio':
      return { name: 'studio' };
    case 'share':
      return parts[1]
        ? {
            name: 'share',
            id: decodeURIComponent(parts[1]),
            modules: params.get('modules')?.split(',').filter(Boolean),
            version: params.get('v') ?? undefined,
          }
        : { name: 'landing' };
    default:
      return { name: 'landing' };
  }
}

export function routeToHash(route: Route): string {
  switch (route.name) {
    case 'landing':
      return '#/';
    case 'archetype':
      return `#/atlas/${encodeURIComponent(route.id)}`;
    case 'share': {
      const params = new URLSearchParams();
      if (route.version) params.set('v', route.version);
      if (route.modules?.length) params.set('modules', route.modules.join(','));
      const query = params.toString();
      return `#/share/${encodeURIComponent(route.id)}${query ? `?${query}` : ''}`;
    }
    default:
      return `#/${route.name}`;
  }
}

export function navigate(route: Route): void {
  const next = routeToHash(route);
  if (window.location.hash !== next) {
    window.location.hash = next;
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}