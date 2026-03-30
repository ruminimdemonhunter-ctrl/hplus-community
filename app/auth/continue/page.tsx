import { redirect } from "next/navigation";

import { requireCurrentUser } from "@/lib/auth/require-user";
import { isOnboardingComplete } from "@/lib/auth/user";

export default async function AuthContinuePage() {
  const user = await requireCurrentUser("/auth/continue");

  if (isOnboardingComplete(user)) {
    redirect("/dashboard");
  }

  redirect("/profile");
}
