import { z } from "zod";

import {
  PROJECT_COMMITMENT_OPTIONS,
  PROJECT_GOAL_TYPE_OPTIONS,
  PROJECT_STAGE_OPTIONS,
  PROJECT_WORK_MODE_OPTIONS,
} from "@/lib/projects/constants";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, "Value is too long.")
    .optional()
    .or(z.literal(""));

const listItem = z
  .string()
  .trim()
  .min(2, "List values should be at least 2 characters.")
  .max(80, "List value is too long.");

export const projectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(4, "Project title must be at least 4 characters.")
    .max(120, "Project title is too long."),
  shortMission: z
    .string()
    .trim()
    .min(12, "Short mission must be at least 12 characters.")
    .max(220, "Short mission is too long."),
  description: z
    .string()
    .trim()
    .min(40, "Description must be at least 40 characters.")
    .max(6000, "Description is too long."),
  stage: z.enum(PROJECT_STAGE_OPTIONS, {
    error: "Please choose the current project stage.",
  }),
  neededRoles: z
    .array(listItem)
    .min(1, "Add at least one needed role.")
    .max(12, "Too many needed roles."),
  techStack: z
    .array(listItem)
    .min(1, "Add at least one tech stack item.")
    .max(20, "Too many tech stack items."),
  commitmentLevel: z.enum(PROJECT_COMMITMENT_OPTIONS, {
    error: "Please choose a commitment level.",
  }),
  workMode: z.enum(PROJECT_WORK_MODE_OPTIONS, {
    error: "Please choose a work mode.",
  }),
  location: optionalText(120),
  goalType: z.enum(PROJECT_GOAL_TYPE_OPTIONS, {
    error: "Please choose a goal type.",
  }),
});

export type ProjectInput = z.infer<typeof projectSchema>;
