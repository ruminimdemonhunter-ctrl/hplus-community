import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { earlyAccessLeadSchema } from "@/lib/validations/early-access";

const DUPLICATE_EMAIL_MESSAGE =
  "This email is already on the early access list.";
const GENERIC_ERROR_MESSAGE =
  "Something went wrong while saving your request. Please try again.";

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

  const validation = earlyAccessLeadSchema.safeParse(body);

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
    await prisma.earlyAccessLead.create({
      data: validation.data,
    });

    return NextResponse.json(
      {
        ok: true,
        message: "You're on the early access list. We will reach out soon.",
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

    console.error("Failed to create early access lead", error);

    return NextResponse.json(
      { ok: false, message: GENERIC_ERROR_MESSAGE },
      { status: 500 }
    );
  }
}
