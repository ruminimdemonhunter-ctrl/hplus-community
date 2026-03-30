import type { User } from "@prisma/client";

type OnboardingShape = Pick<
  User,
  "name" | "role" | "tagline" | "bio" | "skills" | "interests" | "availability" | "timezone"
>;

function hasText(value: string | null | undefined) {
  return Boolean(value && value.trim().length > 0);
}

export function isOnboardingComplete(user: OnboardingShape) {
  return (
    hasText(user.name) &&
    hasText(user.role) &&
    hasText(user.tagline) &&
    hasText(user.bio) &&
    user.skills.length > 0 &&
    user.interests.length > 0 &&
    hasText(user.availability) &&
    hasText(user.timezone)
  );
}
