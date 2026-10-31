import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Long-form research and bug bounty reports.
const writeups = defineCollection({
  loader: glob({ base: './src/content/writeups', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    severity: z.enum(['critical', 'high', 'medium', 'low', 'info']).optional(),
    cve: z.string().optional(),
    program: z.string().optional(),
    bounty: z.string().optional(),
    status: z.enum(['disclosed', 'patched', 'research', 'wontfix']).optional(),
    draft: z.boolean().default(false),
  }),
});

// Short microblog-style posts: quick findings, tips, links.
const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    link: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writeups, notes };
