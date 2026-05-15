// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const jsonDataCollection = defineCollection({
  type: 'data',
  schema: z.object({
    //Define JSON-file structure
    profileImage: z.string(),
    profileAlt: z.string(),
    profileLink: z.string(),
    profileTitle: z.string(),
    profileName: z.string(),
    github: z.string().url(),
    githubText: z.string(),
    portfolioImage: z.string(),
    email: z.string().email(),
    linkedin: z.string().url(),
    instagram: z.string().url(),
    youtube: z.string().url(),
    alias: z.string(),
    contactSectionTitle: z.string(),
    contactSectionSubtitle: z.string(),
    contactSectionButtonText: z.string(),
    contactSectionButtonIcon: z.string(),
    techsTitle: z.string(),
    instagramIconName: z.string(),
    youtubeIconName: z.string(),
    githubIconName: z.string(),
    linkedinIconName: z.string(),
    emailIconName: z.string(),
    hobbies: z.array(z.string()),
    pageTitle: z.string(),
    pageDescription: z.string(),
    OGImage: z.object({
      url: z.string(),
      alt: z.string(),
    }),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    id: z.string(),
    title: z.string(),
    category: z.enum(['systems', 'backend', 'networking']),
    featured: z.boolean(),
    tagline: z.string(),
    problem: z.string().nullable(),
    solution: z.string(),
    impact: z.string().nullable(),
    architecture_notes: z.string(),
    tech_stack: z.array(z.string()),
    github_url: z.string().nullable(),
    demo_url: z.string().nullable(),
    has_diagram: z.boolean(),
    diagram_file: z.string().nullable().optional(),
    difficulty: z.enum(['high', 'medium', 'low']),
    what_id_do_differently: z.string().nullable().optional(),
    lessons_learned: z.string().nullable().optional(),
    production_signals: z.object({
      testing: z.string().nullable(),
      ci_cd: z.string().nullable(),
      deployment: z.string().nullable(),
      monitoring: z.string().nullable(),
    }).optional(),
  }),
});

export const collections = {
  staticData: jsonDataCollection,
  projects: projects,
};
