import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, "Value is too long.")
    .optional()
    .or(z.literal(""));

const optionalUrl = z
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

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(120, "Name is too long."),
  role: optionalText(80),
  tagline: optionalText(160),
  bio: optionalText(1200),
  skills: z.array(z.string().trim().min(1)).max(30, "Too many skills."),
  interests: z.array(z.string().trim().min(1)).max(30, "Too many interests."),
  availability: optionalText(120),
  timezone: optionalText(120),
  links: z.object({
    portfolio: optionalUrl,
    github: optionalUrl,
    linkedin: optionalUrl,
    website: optionalUrl,
  }),
  mission: optionalText(1200),
  lookingFor: optionalText(1200),
});

export type ProfileInput = z.infer<typeof profileSchema>;
