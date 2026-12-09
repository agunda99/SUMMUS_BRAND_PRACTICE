import { z } from "zod";

/** Shared by the browser form and the /api/contact route, so both enforce the same rules. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(120),
  company: z.string().trim().max(160).optional(),
  email: z.email("Enter a valid email").max(200),
  projectType: z.string().min(1, "Choose a project type").max(80),
  priority: z.string().min(1, "Choose a layer").max(80),
  message: z.string().trim().min(10, "Tell us a little more").max(4000),
  /** Honeypot: real people never see or fill this. Bots usually do. */
  website: z.string().max(200).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
