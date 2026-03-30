import Link from "next/link";
import { redirect } from "next/navigation";

import { AuthShell } from "@/components/auth/auth-shell";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { getCurrentSession } from "@/lib/auth/session";
import { isOnboardingComplete } from "@/lib/auth/user";
import { prisma } from "@/lib/prisma";

function normalizeCallbackUrl(value?: string) {
  if (!value || !value.startsWith("/")) {
    return "/auth/continue";
  }

  return value;
}

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const session = await getCurrentSession();
  const params = await searchParams;

  if (session?.user?.id && session.user.email) {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email.toLowerCase() },
      select: {
        id: true,
        name: true,
        role: true,
        tagline: true,
        bio: true,
        skills: true,
        interests: true,
        availability: true,
        timezone: true,
      },
    });

    if (user && isOnboardingComplete(user)) {
      redirect("/dashboard");
    }

    redirect("/profile");
  }

  const callbackUrl = normalizeCallbackUrl(params.callbackUrl);

  return (
    <div className="space-y-4">
      <AuthShell
        title="Create Account"
        description="Start your H+ member journey and complete your professional profile."
      >
        <SignUpForm callbackUrl={callbackUrl} />
      </AuthShell>
      <p className="text-center text-xs uppercase tracking-[0.16em] text-slate-400">
        <Link href="/" className="transition-colors hover:text-cyan-200">
          Back to H+ Landing
        </Link>
      </p>
    </div>
  );
}
