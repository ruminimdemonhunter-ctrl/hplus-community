import { hash } from "bcryptjs";
import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { signUpSchema } from "@/lib/validations/auth";

const DUPLICATE_EMAIL_MESSAGE =
  "An account with this email already exists. Please sign in instead.";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = signUpSchema.safeParse(body);

  if (!validation.success) {
    const message =
      validation.error.issues[0]?.message ?? "Please review your input and try again.";

    return NextResponse.json(
      {
        ok: false,
        message,
        fieldErrors: validation.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const email = validation.data.email.toLowerCase();
    const passwordHash = await hash(validation.data.password, 12);

    await prisma.user.create({
      data: {
        name: validation.data.name.trim(),
        email,
        credential: {
          create: {
            passwordHash,
          },
        },
      },
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Account created successfully. Redirecting to your dashboard...",
      },
      { status: 201 }
    );
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { ok: false, message: DUPLICATE_EMAIL_MESSAGE },
        { status: 409 }
      );
    }

    console.error("Failed to create user account", error);

    return NextResponse.json(
      {
        ok: false,
        message: "Could not create your account right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
