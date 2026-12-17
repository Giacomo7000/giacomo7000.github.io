import { defineCollection, z } from "astro:content";

const localizedString = z.object({
  en: z.string(),
  it: z.string()
});

const portfolioSchema = z.object({
    title: localizedString,
    subtitle: localizedString,
    summary: localizedString,
    year: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    order: z.number(),
    status: localizedString,
    role: localizedString,
    technologies: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    cover: z.string().optional(),
    coverFit: z.enum(["cover", "logo"]).default("cover"),
    detailCover: z.string().optional(),
    detailCoverAlt: localizedString.optional(),
    links: z.array(z.object({
      label: localizedString,
      url: z.string()
    })).default([]),
    sections: z.array(z.object({
      title: localizedString,
      body: localizedString.optional(),
      subsections: z.array(z.object({
        title: localizedString,
        body: localizedString
      })).optional()
    })).default([])
});

const projects = defineCollection({
  type: "content",
  schema: portfolioSchema.extend({
    spotlight: z.object({
      order: z.number(),
      title: localizedString.optional(),
      caption: localizedString,
      description: localizedString
    }).optional()
  })
});

const experiences = defineCollection({
  type: "content",
  schema: portfolioSchema.extend({
    organization: localizedString,
    period: localizedString,
    experienceType: localizedString,
    kind: z.enum(["work", "university", "internship"])
  })
});

const certifications = defineCollection({
  type: "content",
  schema: z.object({
    title: localizedString,
    summary: localizedString,
    issuer: z.string(),
    issued: z.string().regex(/^\d{4}-\d{2}$/),
    credentialId: z.string(),
    verificationUrl: z.string().url(),
    cover: z.string(),
    badge: z.string(),
    badgeAlt: localizedString,
    order: z.number()
  })
});

const archive = defineCollection({
  type: "content",
  schema: z.object({
    title: localizedString,
    summary: localizedString,
    date: z.string(),
    dateLabel: localizedString.optional(),
    contribution: z.object({
      order: z.number(),
      showOnHome: z.boolean().default(true),
      title: localizedString,
      context: localizedString,
      description: localizedString
    }).optional(),
    location: z.union([z.string(), localizedString]).optional(),
    order: z.number(),
    cover: z.string().optional(),
    coverAlt: localizedString.optional(),
    coverCaption: localizedString.optional(),
    preserveCoverFraming: z.boolean().default(false),
    gallery: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    links: z.array(z.object({
      label: localizedString,
      url: z.string()
    })).default([]),
    sections: z.array(z.object({
      title: localizedString,
      body: localizedString
    })).default([])
  })
});

export const collections = { projects, archive, experiences, certifications };
