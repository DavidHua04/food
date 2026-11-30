import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { cities } from './cities';

const cases = defineCollection({
  // 文件名是“序号-id.md”，序号决定先后
  loader: glob({ base: './src/cases', pattern: '*.md', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: ({ image }) => z.object({
    name: z.string(),
    city: z.string().refine(c => c in cities, '先在 src/cities.ts 里加上这个城市'),
    area: z.string(),
    at: z.tuple([z.number().min(-180).max(180), z.number().min(-85).max(85)]), // [经度, 纬度]
    coords: z.enum(['wgs84', 'gcj02', 'bd09']).default('wgs84'),
    date: z.string().regex(/^\d{4}-\d{2}$/, '日期写成 2026-02 这样').optional(),
    dishes: z.array(z.object({ name: z.string(), price: z.union([z.string(), z.number()]).transform(String) })).min(1),
    photos: z.object({
      label: z.string().optional(),
      files: z.array(z.object({ src: image(), note: z.string().optional() })).min(1),
    }).optional(),
    sample: z.boolean().default(false),
  }).strict(),
});
export const collections = { cases };
