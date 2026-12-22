/** Adds the site address part (for example /SamjhKeLo/) in front of a path. */
export const url = (p: string): string => import.meta.env.BASE_URL.replace(/\/?$/, '/') + p;
