import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";

import { getCurrentSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { profileSchema } from "@/lib/validations/profile";

function normalizeOptional(value: string | undefined) {
  if (!value) {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeLinks(links: {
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

  const validation = profileSchema.safeParse(body);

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
  const sessionEmail = session.user.email?.trim().toLowerCase();
  const sessionName = session.user.name?.trim();
  const normalizedName = data.name.trim();
  const updateDataWithoutName = {
    role: normalizeOptional(data.role),
    tagline: normalizeOptional(data.tagline),
    bio: normalizeOptional(data.bio),
    skills: data.skills,
    interests: data.interests,
    availability: normalizeOptional(data.availability),
    timezone: normalizeOptional(data.timezone),
    links: normalizeLinks(data.links),
    mission: normalizeOptional(data.mission),
    lookingFor: normalizeOptional(data.lookingFor),
  };
  const updateData = {
    name: normalizedName,
    ...updateDataWithoutName,
  };

  try {
    if (!sessionEmail) {
      await prisma.user.update({
        where: { id: session.user.id },
        data: updateData,
      });
    } else {
      await prisma.user.upsert({
        where: { id: session.user.id },
        update: updateData,
        create: {
          id: session.user.id,
          email: sessionEmail,
          name: sessionName || normalizedName,
          ...updateDataWithoutName,
        },
      });
    }

    return NextResponse.json({
      ok: true,
      message: "Profile saved successfully.",
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002" &&
      sessionEmail
    ) {
      try {
        await prisma.user.update({
          where: { email: sessionEmail },
          data: updateData,
        });

        return NextResponse.json({
          ok: true,
          message: "Profile saved successfully.",
        });
      } catch (fallbackError) {
        console.error("Failed to save profile after duplicate resolution", fallbackError);
      }
    }

    console.error("Failed to save profile", error);

    return NextResponse.json(
      { ok: false, message: "Could not save your profile right now." },
      { status: 500 }
    );
  }
}
