import { z } from "zod";

const optionalUrlSchema = z
  .string()
  .trim()
  .max(200, "Link is too long.")
  .optional()
  .or(z.literal(""))
  .refine(
    (value) => {
      if (!value || value.trim().length === 0) {
        return true;
      }

      try {
        new URL(value);
        return true;
      } catch {
        return false;
      }
    },
    { message: "Please enter a valid URL (include https://)." }
  );

export const onboardingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(120, "Name is too long."),
  role: z
    .string()
    .trim()
    .min(2, "Primary role is required.")
    .max(80, "Role is too long."),
  tagline: z
    .string()
    .trim()
    .min(4, "Tagline must be at least 4 characters.")
    .max(160, "Tagline is too long."),
  bio: z
    .string()
    .trim()
    .min(20, "Short bio must be at least 20 characters.")
    .max(1200, "Short bio is too long."),
  skills: z
    .array(z.string().trim().min(1))
    .min(1, "Add at least one skill.")
    .max(25, "Too many skills."),
  interests: z
    .array(z.string().trim().min(1))
    .min(1, "Add at least one interest.")
    .max(25, "Too many interests."),
  availability: z
    .string()
    .trim()
    .min(2, "Availability is required.")
    .max(120, "Availability is too long."),
  timezone: z
    .string()
    .trim()
    .min(2, "Timezone is required.")
    .max(120, "Timezone is too long."),
  links: z.object({
    portfolio: optionalUrlSchema,
    github: optionalUrlSchema,
    linkedin: optionalUrlSchema,
    website: optionalUrlSchema,
  }),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;
