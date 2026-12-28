// Liefert Film und Bilder zum Shop nur aus, wenn der Schalter in src/data/shop.mjs an ist.
import type { APIRoute } from 'astro';
import { DATEIEN, liesDatei, shopAn } from '../../../data/shop.mjs';

const TYP: Record<string, string> = { mp4: 'video/mp4', webp: 'image/webp', vtt: 'text/vtt; charset=utf-8' };

export function getStaticPaths() {
  return shopAn ? DATEIEN.map((datei) => ({ params: { datei } })) : [];
}

export const GET: APIRoute = async ({ params }) => {
  const datei = params.datei!;
  return new Response(await liesDatei(datei), { headers: { 'Content-Type': TYP[datei.split('.').pop()!]! } });
};
