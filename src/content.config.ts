import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['game', 'jam', 'app']),
    status: z.enum(['released', 'in-development', 'prototype']).default('released'),
    jam: z.string().optional(),
    award: z.string().optional(),
    role: z.string().optional(),
    team: z.string().optional(),
    techStack: z.array(z.string()).default([]),
    repoUrl: z.url().optional(),
    liveUrl: z.url().optional(),
    youtubeUrl: z.url().optional(),
    embedUrl: z.url().optional(),
    embedTitle: z.string().optional(),
    cover: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    lang: z.enum(['en', 'tr']),
    slugKey: z.string(),
  }),
});

const mods = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/mods' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    game: z.enum(['bannerlord', 'minecraft', 'subnautica']),
    loaders: z.array(z.string()).default([]),
    downloads: z.string().optional(),
    endorsements: z.number().optional(),
    repoUrl: z.url().optional(),
    modUrl: z.url().optional(),
    cover: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    lang: z.enum(['en', 'tr']),
    slugKey: z.string(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    embedUrl: z.url().optional(),
    embedTitle: z.string().optional(),
    draft: z.boolean().default(false),
    lang: z.enum(['en', 'tr']),
    slugKey: z.string(),
  }),
});

export const collections = { projects, mods, blog };
