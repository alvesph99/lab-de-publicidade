import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
export const collections = {
  work: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
    schema: ({ image }) =>
      z.object({
        cliente: z.string(),
        setor: z.string(),
        desafio: z.string(),
        entregas: z.array(z.string()),
        resultado: z
          .array(z.object({ valor: z.string(), rotulo: z.string() }))
          .length(2)
          .optional(),
        imagem: image(),
        slug: z.string(),
      }),
  }),
};
