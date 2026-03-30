import type { Prisma } from "@prisma/client";

import { ProfileForm } from "@/components/profile/profile-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireCurrentUser } from "@/lib/auth/require-user";

function getLinkValue(links: Prisma.JsonValue | null, key: string) {
  if (!links || typeof links !== "object" || Array.isArray(links)) {
    return "";
  }

  const value = (links as Record<string, unknown>)[key];
  return typeof value === "string" ? value : "";
}

export default async function ProfilePage() {
  const user = await requireCurrentUser("/profile");

  return (
    <main className="min-h-screen bg-[#040816] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <Card className="border-cyan-300/20 bg-slate-950/70 shadow-[0_0_80px_rgba(34,211,238,0.08)]">
          <CardHeader>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/80">
              H+ Profile Completion
            </p>
            <CardTitle className="font-heading text-3xl text-white sm:text-4xl">
              Complete Your Member Identity
            </CardTitle>
            <CardDescription className="max-w-2xl text-base text-slate-300">
              Keep your profile clear and specific so aligned collaborators can discover you fast.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProfileForm
              initialValues={{
                name: user.name,
                role: user.role ?? "",
                tagline: user.tagline ?? "",
                bio: user.bio ?? "",
                skills: user.skills.join(", "),
                interests: user.interests.join(", "),
                availability: user.availability ?? "",
                timezone: user.timezone ?? "",
                portfolio: getLinkValue(user.links, "portfolio"),
                github: getLinkValue(user.links, "github"),
                linkedin: getLinkValue(user.links, "linkedin"),
                website: getLinkValue(user.links, "website"),
                mission: user.mission ?? "",
                lookingFor: user.lookingFor ?? "",
              }}
            />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
