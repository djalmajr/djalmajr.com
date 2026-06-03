import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.string().optional(),
    description: z.string().optional(),
    author: z.string().optional(),
    tags: z.array(z.string()).optional(),
    external_url: z.string().optional(),
    image: z.string().optional(),
  }),
});

const bio = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/bio" }),
  schema: z.object({
    name: z.string(),
    avatar: z.string(),
    shortBio: z.string().optional(),
    institution: z.string().optional(),
  }),
});

export const collections = {
  posts,
  bio,
};
