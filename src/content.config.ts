import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    theme: z.enum(['patrimoine', 'bordeaux', 'demarches', 'chantier']),
    // Photo : chemin dans public/images, crédit obligatoire si licence CC.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    credit: z.string().optional(),
    // Description de la photo à trouver, tant qu'elle manque.
    photoVoulue: z.string().optional(),
    ordre: z.number(),
    date: z.coerce.date(),
    // true tant que Xavier n'a pas validé l'article : il n'est alors pas publié.
    brouillon: z.boolean().default(true),
    // Réponse courte affichée en tête d'article (format question-réponse).
    reponse: z.string().optional(),
  }),
});

export const collections = { articles };
