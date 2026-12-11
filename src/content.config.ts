import { defineCollection, type DataEntryMap } from "astro:content"
import { z } from "astro/zod"
import { glob } from "astro/loaders"
import type { ui } from "./i18n/ui"

const projectSchema = z.object({
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  thumbnailUrl: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  redirectTo: z.string().optional(),
})

export type Project = z.infer<typeof projectSchema>

const enProjects = defineCollection({
  loader: glob({ pattern: "**/*.en.{md,mdx}", base: "./src/content/projects" }),
  schema: projectSchema,
})
const idProjects = defineCollection({
  loader: glob({ pattern: "**/*.id.{md,mdx}", base: "./src/content/projects" }),
  schema: projectSchema,
})
function getProjectsCollectionKey(lang: keyof typeof ui) {
  return `${lang}Projects` as keyof DataEntryMap
}

const collections = { enProjects, idProjects }
export { getProjectsCollectionKey, collections }
