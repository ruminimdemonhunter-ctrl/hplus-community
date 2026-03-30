import { z } from "zod";

export const earlyAccessLeadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(255, "Email is too long.")
    .transform((value) => value.toLowerCase()),
  role: z
    .string()
    .trim()
    .min(2, "Please select your role.")
    .max(80, "Role is too long."),
  interest: z
    .string()
    .trim()
    .min(2, "Please share your interest area.")
    .max(180, "Interest is too long."),
  missionNote: z.preprocess(
    (value) => {
      if (typeof value !== "string") {
        return undefined;
      }

      const trimmed = value.trim();
      return trimmed.length > 0 ? trimmed : undefined;
    },
    z.string().max(2000, "Mission note is too long.").optional()
  ),
});

export type EarlyAccessLeadInput = z.infer<typeof earlyAccessLeadSchema>;
