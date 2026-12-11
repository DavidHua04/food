import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { cities } from './cities';

const both = z.object({ zh: z.string().min(1), en: z.string().min(1) }).strict();
const cases = defineCollection({
  // 文件夹名是“序号-id”，序号决定先后。笔记在同一文件夹的 zh.md 和 en.md。
  loader: glob({ base: './src/cases', pattern: '*/info.yaml', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) => z.object({
    name: both,
    city: z.string().refine(c => c in cities, '先在 src/cities.ts 里加上这个城市'),
    area: both,
    at: z.tuple([z.number().min(-180).max(180), z.number().min(-85).max(85)]), // [经度, 纬度]
    coords: z.enum(['wgs84', 'gcj02', 'bd09']).default('wgs84'),
    // 二选一：Google 的 place ID，或其他地图的网址
    place: z.string().regex(/^ChIJ[\w-]{23}$/, 'place 用 scripts/map-link.mjs 取得').optional(),
    link: z.url({ protocol: /^https$/ }).optional(),
    date: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, '日期写成 "2026-02" 这样').optional(),
    // 吃过几次，到店和外带合计。记不清写 { at_least: 12 }。没写就不显示
    visits: z.union([z.number().int().min(1), z.object({ at_least: z.number().int().min(1) }).strict()])
      .transform(v => typeof v === 'number' ? { n: v, more: false } : { n: v.at_least, more: true }).optional(),
    // 价格一般写 "$15"；中英要分开写时用 { zh, en }，如公司请客
    dishes: z.array(both.extend({ price: z.union([z.string().min(1), z.number().transform(String), both]) }).strict()).min(1),
    photos: z.object({
      label: both.optional(),
      files: z.array(z.object({ src: image(), note: both.optional() }).strict()).min(1),
    }).strict().optional(),
    en_source: z.string().optional(), // 由 npm run stamp 写入
    sample: z.boolean().default(false),
  }).strict().refine(d => !(d.place && d.link), 'place 和 link 只填一个'),
});
// 线索：想去还没去的店。去过之后用 /add-meal 立案，这个文件就删掉。
const leads = defineCollection({
  loader: glob({ base: './src/leads', pattern: '*.yaml', generateId: ({ entry }) => entry.replace(/\.yaml$/, '') }),
  schema: z.object({
    name: both,
    city: z.string().refine(c => c in cities, '先在 src/cities.ts 里加上这个城市'),
    area: both,
    at: z.tuple([z.number().min(-180).max(180), z.number().min(-85).max(85)]),
    coords: z.enum(['wgs84', 'gcj02', 'bd09']).default('wgs84'),
    place: z.string().regex(/^ChIJ[\w-]{23}$/, 'place 用 scripts/map-link.mjs 取得').optional(),
    link: z.url({ protocol: /^https$/ }).optional(),
    why: both.optional(), // 为什么想去，只写自己说过的
  }).strict().refine(d => !(d.place && d.link), 'place 和 link 只填一个'),
});
export const collections = { cases, leads };
