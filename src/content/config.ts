import { defineCollection, z } from 'astro:content';

const presets = defineCollection({
  type: 'content',
  schema: z.object({
    url: z.string().regex(/^\/[a-z0-9-]+$/, 'URL must start with / and contain only lowercase letters, numbers, and hyphens'),
    title: z.string().min(1).max(100),
    description: z.string().min(50).max(160),
    image: z.string().url(),
    download_link: z.string().url(),
    category: z.string().optional(),
    compatibility: z.array(z.enum(['Lightroom Classic', 'Lightroom CC', 'Lightroom Mobile', 'ACR'])).optional(),
    featured: z.boolean().optional().default(false),
    publishedAt: z.date().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = { presets };