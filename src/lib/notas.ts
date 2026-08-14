import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export const slugOf = (id: string) => id.replace(/^(es|en)\//, '');

/**
 * Ruta sin prefijo de idioma de la traducción de una nota.
 * Si la nota no tiene par en el otro idioma, devuelve el índice del blog:
 * es preferible caer en el listado que en un 404.
 */
export async function rutaTraduccion(
  post: CollectionEntry<'blog'>,
  otro: Lang
): Promise<string> {
  const key = post.data.translationKey;
  if (!key) return '/blog/';

  const pares = await getCollection(
    'blog',
    (e) => e.data.lang === otro && e.data.translationKey === key && !e.data.draft
  );

  return pares.length > 0 ? `/blog/${slugOf(pares[0].id)}/` : '/blog/';
}
