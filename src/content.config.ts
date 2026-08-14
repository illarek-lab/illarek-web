import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Los archivos viven en src/content/blog/<lang>/<slug>.md
// El idioma se declara en el frontmatter, no se infiere de la ruta.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    lang: z.enum(['es', 'en']),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Mismo valor en la versión ES y EN de una nota: así el conmutador de
    // idioma salta a la traducción y no a una URL que no existe.
    translationKey: z.string().optional(),
  }),
});

export const collections = { blog };
