import { defineCollection, z } from "astro:content";

const blog = defineCollection({
    type: "content",
    schema: z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.coerce.date(),
        category: z.string(),
        updatedDate: z.coerce.date().optional(),
        author: z.object({
            name: z.string(),
            title: z.string(),
            image: z.string(),
        }),
    }),
});

export const collections = { blog };
