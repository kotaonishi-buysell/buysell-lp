/*
 * Netlify Edge Function: a temporary Basic authentication gate on /home-value (added 2026-12-09).
 *
 * Why: the photo redesign is live for testing with watermarked stock previews (public/images/home-value/README.md).
 * Until the licensed photos are in, only people who know the ID and password below can open the page and its photos.
 * The ID and password are a test gate shared with the client, not a secret: they keep casual visitors and crawlers out.
 *
 * To open the page to everyone again: delete this file. Then remove meta.noindex in
 * src/content/lps/home-value/index.ts so the page returns to search results.
 *
 * The contact form still works behind the gate: it posts to /api/contact, which is not covered, and its Netlify Forms
 * fallback posts to this page with the credentials the browser already holds.
 */
const USER = 'test';
const PASSWORD = 'test';
const REALM = 'REWORTH test';

export const isAuthorized = (header: string | null): boolean => {
  if (!header) return false;
  const match = /^Basic\s+(.+)$/i.exec(header.trim());
  if (!match) return false;
  try {
    return atob(match[1]) === `${USER}:${PASSWORD}`;
  } catch {
    return false;
  }
};

export default async (request: Request, context: { next: () => Promise<Response> }): Promise<Response> => {
  if (isAuthorized(request.headers.get('authorization'))) return context.next();
  return new Response('Authentication required.', {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

// The page (with and without the trailing slash or .html) and its photos. No other LP is covered.
export const config = { path: ['/home-value', '/home-value/', '/home-value.html', '/images/home-value/*'] };
