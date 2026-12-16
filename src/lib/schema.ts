import { z } from "zod";

/**
 * Slugs appear in URLs (`?item=<slug>`), so they stay lowercase kebab-case.
 */
const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
  message: "Slug must be lowercase kebab-case",
});

const fileNameSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*\.(png|jpg)$/, {
    message: "Image must be a kebab-case file name ending in .png or .jpg",
  });

/**
 * Shape of a single entry in `src/data/data.json`.
 * The dataset is hand-authored, so every field is required.
 */
export const destinationSchema = z.object({
  slug: slugSchema,
  name: z.string().min(1),
  description: z.string().min(1),
  distance: z.string().min(1),
  travel: z.string().min(1),
  image: fileNameSchema,
});

export const crewMemberSchema = z.object({
  slug: slugSchema,
  name: z.string().min(1),
  role: z.string().min(1),
  bio: z.string().min(1),
  image: fileNameSchema,
});

export const technologySchema = z.object({
  slug: slugSchema,
  name: z.string().min(1),
  description: z.string().min(1),
  images: z.object({
    portrait: fileNameSchema,
    landscape: fileNameSchema,
  }),
});

export const datasetSchema = z.object({
  destinations: z.array(destinationSchema).min(1),
  crew: z.array(crewMemberSchema).min(1),
  technology: z.array(technologySchema).min(1),
});

export type Destination = z.infer<typeof destinationSchema>;
export type CrewMember = z.infer<typeof crewMemberSchema>;
export type Technology = z.infer<typeof technologySchema>;
export type Dataset = z.infer<typeof datasetSchema>;
