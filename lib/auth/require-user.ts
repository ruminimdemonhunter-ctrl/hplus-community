import type { User } from "@prisma/client";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { getCurrentSession } from "@/lib/auth/session";

type SafeUser = Pick<
  User,
  | "id"
  | "name"
  | "email"
  | "role"
  | "tagline"
  | "bio"
  | "skills"
  | "interests"
  | "availability"
  | "timezone"
  | "links"
  | "mission"
  | "lookingFor"
>;

function normalizeArray(value: string[] | null | undefined) {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
}

function normalizeUser(user: SafeUser): SafeUser {
  return {
    ...user,
    name: user.name || "H+ Member",
    role: user.role ?? null,
    tagline: user.tagline ?? null,
    bio: user.bio ?? null,
    skills: normalizeArray(user.skills),
    interests: normalizeArray(user.interests),
    availability: user.availability ?? null,
    timezone: user.timezone ?? null,
    links: user.links ?? null,
    mission: user.mission ?? null,
    lookingFor: user.lookingFor ?? null,
  };
}

function deriveNameFromEmail(email: string) {
  const local = email.split("@")[0]?.trim();
  return local && local.length > 1 ? local : "H+ Member";
}

export async function requireCurrentUser(
  callbackUrl: string
): Promise<SafeUser> {
  const session = await getCurrentSession();

  if (!session?.user?.id) {
    console.info("[dashboard-debug] requireCurrentUser: no session, redirecting to sign-in", {
      callbackUrl,
    });
    redirect(`/auth/signin?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  const select = {
    id: true,
    name: true,
    email: true,
    role: true,
    tagline: true,
    bio: true,
    skills: true,
    interests: true,
    availability: true,
    timezone: true,
    links: true,
    mission: true,
    lookingFor: true,
  } as const;

  const sessionId = session.user.id;
  const sessionEmail = session.user.email?.trim().toLowerCase();

  console.info("[dashboard-debug] requireCurrentUser: session found", {
    sessionId,
    hasEmail: Boolean(sessionEmail),
    callbackUrl,
  });

  let user = await prisma.user.findUnique({
    where: { id: sessionId },
    select,
  });

  if (!user && sessionEmail) {
    console.warn("[dashboard-debug] requireCurrentUser: user missing by id, trying email", {
      sessionId,
      sessionEmail,
    });
    user = await prisma.user.findUnique({
      where: { email: sessionEmail },
      select,
    });
  }

  if (!user && sessionEmail) {
    console.warn("[dashboard-debug] requireCurrentUser: bootstrapping minimal user", {
      sessionId,
      sessionEmail,
    });

    try {
      user = await prisma.user.create({
        data: {
          name: session.user.name?.trim() || deriveNameFromEmail(sessionEmail),
          email: sessionEmail,
        },
        select,
      });
      console.info("[dashboard-debug] requireCurrentUser: bootstrap create success", {
        createdUserId: user.id,
      });
    } catch (error) {
      console.error("[dashboard-debug] requireCurrentUser: bootstrap create failed", error);
      user = await prisma.user.findUnique({
        where: { email: sessionEmail },
        select,
      });
    }
  }

  if (!user) {
    if (!sessionEmail) {
      console.error(
        "[dashboard-debug] requireCurrentUser: authenticated session missing email and user record"
      );
      redirect("/auth/signin?error=SessionEmailMissing");
    }

    console.error(
      "[dashboard-debug] requireCurrentUser: user still missing after lookup/bootstrap, redirecting onboarding fallback",
      { callbackUrl }
    );
    const fallbackTarget = callbackUrl.startsWith("/onboarding")
      ? "/auth/signin?error=UserBootstrapFailed"
      : "/profile?from=missing-user";
    redirect(fallbackTarget);
  }

  console.info("[dashboard-debug] requireCurrentUser: user resolved", {
    userId: user.id,
    callbackUrl,
  });

  return normalizeUser(user);
}
