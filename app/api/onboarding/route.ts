import { NextResponse } from "next/server";

import { getCurrentSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { onboardingSchema } from "@/lib/validations/onboarding";

function cleanLinks(links: {
  portfolio?: string;
  github?: string;
  linkedin?: string;
  website?: string;
}) {
  const normalized = Object.entries(links).reduce<Record<string, string>>(
    (acc, [key, value]) => {
      if (value && value.trim().length > 0) {
        acc[key] = value.trim();
      }
      return acc;
    },
    {}
  );

  return Object.keys(normalized).length > 0 ? normalized : undefined;
}

export async function PATCH(request: Request) {
  const session = await getCurrentSession();

  if (!session?.user?.id) {
    return NextResponse.json(
      { ok: false, message: "You must be signed in." },
      { status: 401 }
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = onboardingSchema.safeParse(body);

  if (!validation.success) {
    const message =
      validation.error.issues[0]?.message ?? "Please review your profile details.";

    return NextResponse.json(
      {
        ok: false,
        message,
        fieldErrors: validation.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = validation.data;

  try {
    await prisma.user.update({
      where: {
        id: session.user.id,
      },
      data: {
        name: data.name.trim(),
        role: data.role.trim(),
        tagline: data.tagline.trim(),
        bio: data.bio.trim(),
        skills: data.skills,
        interests: data.interests,
        availability: data.availability.trim(),
        timezone: data.timezone.trim(),
        links: cleanLinks(data.links),
      },
    });

    return NextResponse.json({
      ok: true,
      message: "Your profile is ready.",
    });
  } catch (error) {
    console.error("Failed to complete onboarding", error);

    return NextResponse.json(
      { ok: false, message: "Unable to save onboarding details right now." },
      { status: 500 }
    );
  }
}
