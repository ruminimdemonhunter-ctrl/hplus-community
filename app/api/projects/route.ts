import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";

import { getCurrentSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { projectSchema } from "@/lib/validations/project";

function normalizeOptional(value: string | undefined) {
  if (!value) {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeList(values: string[]) {
  return [...new Set(values.map((item) => item.trim()).filter(Boolean))];
}

function deriveNameFromEmail(email: string) {
  const local = email.split("@")[0]?.trim();
  return local && local.length > 1 ? local : "H+ Member";
}

async function resolveOwnerId(session: NonNullable<Awaited<ReturnType<typeof getCurrentSession>>>) {
  const sessionId = session.user?.id;
  const sessionEmail = session.user?.email?.trim().toLowerCase();

  if (!sessionId) {
    return null;
  }

  const byId = await prisma.user.findUnique({
    where: { id: sessionId },
    select: { id: true },
  });

  if (byId) {
    return byId.id;
  }

  if (!sessionEmail) {
    return null;
  }

  const byEmail = await prisma.user.findUnique({
    where: { email: sessionEmail },
    select: { id: true },
  });

  if (byEmail) {
    return byEmail.id;
  }

  try {
    const created = await prisma.user.create({
      data: {
        id: sessionId,
        email: sessionEmail,
        name: session.user?.name?.trim() || deriveNameFromEmail(sessionEmail),
      },
      select: { id: true },
    });
    return created.id;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      const fallback = await prisma.user.findUnique({
        where: { email: sessionEmail },
        select: { id: true },
      });
      return fallback?.id ?? null;
    }

    console.error("Unable to resolve owner during project creation", error);
    return null;
  }
}

export async function POST(request: Request) {
  const session = await getCurrentSession();

  if (!session?.user?.id) {
    return NextResponse.json(
      { ok: false, message: "You must be signed in to create a project." },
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

  const validation = projectSchema.safeParse(body);

  if (!validation.success) {
    const message =
      validation.error.issues[0]?.message ?? "Please review your project details.";

    return NextResponse.json(
      {
        ok: false,
        message,
        fieldErrors: validation.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const ownerId = await resolveOwnerId(session);

  if (!ownerId) {
    return NextResponse.json(
      { ok: false, message: "Unable to resolve your member account. Please sign in again." },
      { status: 409 }
    );
  }

  const data = validation.data;

  try {
    const project = await prisma.project.create({
      data: {
        ownerId,
        title: data.title.trim(),
        shortMission: data.shortMission.trim(),
        description: data.description.trim(),
        stage: data.stage,
        neededRoles: normalizeList(data.neededRoles),
        techStack: normalizeList(data.techStack),
        commitmentLevel: data.commitmentLevel,
        workMode: data.workMode,
        location: normalizeOptional(data.location),
        goalType: data.goalType,
        published: true,
      },
      select: {
        id: true,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Project created successfully.",
        projectId: project.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create project", error);

    return NextResponse.json(
      { ok: false, message: "Could not create your project right now." },
      { status: 500 }
    );
  }
}
