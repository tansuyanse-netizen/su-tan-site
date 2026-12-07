const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a root-relative path ("/work/", "/images/x.png") with the site's base path. */
export const withBase = (path: string) => (path.startsWith('/') ? `${base}${path}` : path);

/** Strip the base path from a pathname, so "/su-tan-site/work/" becomes "/work/". */
export const withoutBase = (pathname: string) =>
  base && pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
