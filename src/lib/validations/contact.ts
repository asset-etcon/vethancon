import { z } from "zod";

export const projectTypes = ["General", "V1 (V-on1) Business Suites", "V-Inveztor", "OCHUKO", "Anyworks365", "Faaji247", "Watchdog112", "a-matrix.ng", "Partnership", "Investment", "Innovation", "Careers", "Support"] as const;

const projectTypeSchema = z.union(
  projectTypes.map((t) => z.literal(t)) as [
    z.ZodLiteral<(typeof projectTypes)[number]>,
    ...z.ZodLiteral<(typeof projectTypes)[number]>[],
  ],
  { error: "Please select a area of interest." }
);

export const contactSchema = z.object({
  fullName: z
    .string()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  company: z
    .string()
    .max(120, "Company name is too long.")
    .optional()
    .or(z.literal("")),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().optional().or(z.literal("")),
  projectType: projectTypeSchema,
  projectDescription: z
    .string()
    .min(10, "Please tell us a bit more about your enquiry (at least 10 characters).")
    .max(2000, "Project description is too long (max 2000 characters)."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
