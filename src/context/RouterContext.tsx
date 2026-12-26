import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import type {PageRoute} from '../config/siteConfig';

interface RouterContextValue {
  route: PageRoute;
  navigate: (to: PageRoute, hash?: string) => void;
}

const VALID_ROUTES: PageRoute[] = ['/', '/about', '/services', '/contact', '/booking'];

function normalizePath(pathname: string): PageRoute {
  if (VALID_ROUTES.includes(pathname as PageRoute)) {
    return pathname as PageRoute;
  }
  return '/';
}

const RouterContext = createContext<RouterContextValue>({
  route: '/',
  navigate: () => {},
});

export function RouterProvider({children}: {children: ReactNode}) {
  const [route, setRoute] = useState<PageRoute>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: PageRoute, hash?: string) => {
    const targetUrl = hash ? `${to}${hash}` : to;
    if (window.location.pathname !== to || window.location.hash !== (hash ?? '')) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(to);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const id = hash.replace(/^#/, '');
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({behavior: 'smooth'});
          }
        }, 60);
      });
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  return <RouterContext.Provider value={{route, navigate}}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}
