import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({ order: z.number(), title: z.string(), period: z.string(), category: z.string(), filterGroup: z.enum(['data-ml','data-eng-bi','databases']), summary: z.string(), highlights: z.array(z.string()).length(2), tags: z.array(z.string()), repoUrl: z.string().url().default('https://github.com/Zein023'), demoUrl: z.string().url().optional(), diagramKey: z.enum(['datavidia','yolo26','sales-bi','neo4j','retail-db']) })
});
export const collections = { projects };
