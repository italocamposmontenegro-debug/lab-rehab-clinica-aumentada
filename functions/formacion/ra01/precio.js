import { activePricing, ra01EditionClosed } from '../../../src/config/ra01-pricing.mjs';

export function onRequestGet() {
  if (ra01EditionClosed) return Response.json({ closed: true }, {
    status: 410, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });
  return Response.json(activePricing(), {
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });
}
