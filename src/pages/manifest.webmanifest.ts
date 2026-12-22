import { url } from '../lib/url';
export const GET = () => new Response(JSON.stringify({
  name: 'SamjhKeLo', short_name: 'SamjhKeLo', description: 'Understand health insurance before you buy.', start_url: url(''), scope: url(''), display: 'standalone', background_color: '#ffd02e', theme_color: '#ffd02e', lang: 'en-IN',
  icons: [192, 512].map((s) => ({ src: url(`icon-${s}.png`), sizes: `${s}x${s}`, type: 'image/png', purpose: 'any' })).concat([{ src: url('icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' }]),
}), { headers: { 'Content-Type': 'application/manifest+json' } });
