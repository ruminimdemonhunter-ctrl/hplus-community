import type { Prisma } from "@prisma/client";

type CompletionFields = {
  role: string | null;
  tagline: string | null;
  bio: string | null;
  skills: string[];
  interests: string[];
  availability: string | null;
  timezone: string | null;
  links: Prisma.JsonValue | null;
};

function hasText(value: string | null | undefined) {
  return Boolean(value && value.trim().length > 0);
}

function hasAtLeastOneLink(value: Prisma.JsonValue | null) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  return Object.values(value as Record<string, unknown>).some(
    (item) => typeof item === "string" && item.trim().length > 0
  );
}

export function calculateProfileCompletion(user: CompletionFields) {
  const checks = [
    { key: "role", label: "Primary role", done: hasText(user.role) },
    { key: "tagline", label: "Tagline", done: hasText(user.tagline) },
    { key: "bio", label: "Bio", done: hasText(user.bio) },
    { key: "skills", label: "Skills", done: user.skills.length > 0 },
    { key: "interests", label: "Interests", done: user.interests.length > 0 },
    { key: "availability", label: "Availability", done: hasText(user.availability) },
    { key: "timezone", label: "Timezone", done: hasText(user.timezone) },
    { key: "links", label: "Links", done: hasAtLeastOneLink(user.links) },
  ];

  const completed = checks.filter((item) => item.done).length;
  const total = checks.length;
  const percentage = Math.round((completed / total) * 100);

  return {
    percentage,
    completed,
    total,
    missing: checks.filter((item) => !item.done).map((item) => item.label),
  };
}
