import { defineCollection, z } from 'astro:content';

const caseStudies = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    systemCode: z.string(),
    tagline: z.string(),
    organization: z.string(),
    role: z.string(),
    period: z.string(),
    order: z.number(),
    featured: z.boolean().default(true),
    stack: z.array(z.string()),
    keyMetrics: z.array(
      z.object({
        metric: z.string(),
        label: z.string(),
        context: z.string(),
      })
    ),
    summary: z.string(),
  }),
});

export const collections = {
  'case-studies': caseStudies,
};
