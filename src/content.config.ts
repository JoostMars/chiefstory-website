import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Dit schema controleert de frontmatter van src/content/pages/*.md bij elke
// build. Vergeet je een sleutel of typ je hem verkeerd, dan noemt de
// foutmelding de sleutel — in plaats van dat de build later omvalt op een
// regel in index.astro.

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    meta: z.object({
      title: z.string(),
      description: z.string(),
    }),

    hero: z.object({
      label: z.string(),
      h1: z.string(),
      lead: z.array(z.string()).nonempty(),
      polaroid_image: z.string(),
      polaroid_caption: z.string(),
    }),

    ruis: z.object({
      quotes: z
        .array(z.object({ text: z.string(), cursief: z.boolean().optional() }))
        .nonempty(),
      signal: z.string(),
      signal_name: z.string(),
      button: z.string(),
    }),

    werk: z.object({
      label: z.string(),
      items: z
        .array(
          z.object({
            name: z.string(),
            tag: z.string(),
            image: z.string(),
            ruis: z.string(),
            signaal: z.string(),
            rol_label: z.string(),
            rollen: z.string(),
            resultaat: z.union([z.string(), z.array(z.string())]).optional(),
          })
        )
        .nonempty(),
    }),

    over: z.object({
      label: z.string(),
      heading: z.string(),
      body: z.array(z.string()).nonempty(),
      polaroid_image: z.string(),
      note: z.string(),
      spotify: z.string().url(),
      linkedin: z.string().url(),
    }),

    logos: z.object({
      label: z.string(),
      items: z
        .array(
          z.object({
            name: z.string(),
            logo: z.string(),
            // Optische maat per logo: breed logo een breedte, compact logo een hoogte.
            width: z.number().optional(),
            height: z.number().optional(),
            role: z.string(),
          })
        )
        .nonempty(),
    }),

    contact: z.object({
      heading: z.string(),
      email: z.string().email(),
      cv: z.string(),
      cv_label: z.string(),
      linkedin_label: z.string(),
      credits: z.array(z.string()),
    }),

    reviews: z.object({
      page_title: z.string(),
      page_label: z.string(),
      page_heading: z.string(),
      page_lead: z.string(),
      page_description: z.string(),
      items: z
        .array(
          z.object({
            name: z.string(),
            // Functie zoals hij bij de naam staat ("partner KRAGD Notarissen"); zonder functie toont de pagina company.
            functie: z.string().optional(),
            company: z.string(),
            logo: z.string().optional(),
            logo_groot: z.boolean().optional(),
            quote: z.string(),
            full: z.array(z.string()).nonempty(),
          })
        )
        .nonempty(),
    }),
  }),
});

export const collections = { pages };
