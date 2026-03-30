import { BriefcaseBusiness, Compass, Rocket, Sparkles, UserRound, Users } from "lucide-react";
import Link from "next/link";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { requireCurrentUser } from "@/lib/auth/require-user";
import { calculateProfileCompletion } from "@/lib/dashboard/profile-completion";

export default async function DashboardPage() {
  console.info("[dashboard-debug] dashboard/page: render start");
  const user = await requireCurrentUser("/dashboard");
  console.info("[dashboard-debug] dashboard/page: user resolved", { userId: user.id });

  const safeRole = user.role?.trim() || "Not set";
  const safeTagline = user.tagline?.trim() || "No tagline yet";
  const safeSkills = Array.isArray(user.skills) ? user.skills : [];
  const safeInterests = Array.isArray(user.interests) ? user.interests : [];
  const completion = calculateProfileCompletion(user);
  const topSkills = safeSkills.slice(0, 6);
  const topInterests = safeInterests.slice(0, 6);
  const missionFocus =
    user.mission?.trim() ||
    "Define what you want to build to attract aligned collaborators.";
  const lookingFor =
    user.lookingFor?.trim() ||
    "Describe who you are looking for in your first project profile.";

  return (
    <main className="min-h-screen bg-[#040816] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/55 p-6 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/80">
              H+ Member Dashboard
            </p>
            <h1 className="font-heading mt-2 text-3xl font-semibold text-white sm:text-4xl">
              Welcome back, {user.name}
            </h1>
            <p className="mt-2 text-slate-300">
              Build your profile, discover serious collaborators, and move your first mission
              toward execution.
            </p>
          </div>
          <SignOutButton />
        </header>

        <section className="grid gap-4 lg:grid-cols-3">
          <Card className="border-cyan-300/20 bg-slate-900/50 lg:col-span-2">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-200" />
                Profile Completion
              </CardTitle>
              <CardDescription>
                {completion.percentage}% complete ({completion.completed}/{completion.total})
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-2 rounded-full bg-white/10">
                <div
                  className="h-2 rounded-full bg-cyan-300 transition-all"
                  style={{ width: `${completion.percentage}%` }}
                />
              </div>
              <p className="text-sm text-slate-300">
                {completion.missing.length > 0
                  ? `Missing: ${completion.missing.join(", ")}`
                  : "Your profile is complete and discoverable."}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/profile" className={cn(buttonVariants())}>
                  Complete Profile
                </Link>
                <Link
                  href="/profile"
                  className={cn(buttonVariants({ variant: "secondary" }))}
                >
                  Edit Profile
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/12 bg-slate-900/50">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <UserRound className="h-5 w-5 text-cyan-200" />
                Identity Summary
              </CardTitle>
              <CardDescription>Your current public member details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <InfoRow label="Name" value={user.name} />
              <InfoRow label="Email" value={user.email} />
              <InfoRow label="Role" value={safeRole} />
              <InfoRow label="Tagline" value={safeTagline} />
              <div>
                <p className="text-slate-400">Top Skills</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {topSkills.length > 0 ? (
                    topSkills.map((skill) => (
                      <Badge key={skill} variant="muted">
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-slate-300">Not added</p>
                  )}
                </div>
              </div>
              <div>
                <p className="text-slate-400">Interests</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {topInterests.length > 0 ? (
                    topInterests.map((interest) => (
                      <Badge key={interest} variant="muted">
                        {interest}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-slate-300">Not added</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <QuickActionCard
            href="/profile"
            icon={<UserRound className="h-5 w-5 text-cyan-200" />}
            title="Edit Profile"
            description="Refine your identity and improve profile signal."
          />
          <QuickActionCard
            href="/projects/new"
            icon={<Rocket className="h-5 w-5 text-cyan-200" />}
            title="Create First Project"
            description="Publish your first mission and role requirements."
          />
          <QuickActionCard
            href="/explore/people"
            icon={<Users className="h-5 w-5 text-cyan-200" />}
            title="Explore People"
            description="Discover potential collaborators by role and intent."
          />
          <QuickActionCard
            href="/explore/projects"
            icon={<Compass className="h-5 w-5 text-cyan-200" />}
            title="Explore Projects"
            description="Review active missions and find where you fit."
          />
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <Card className="border-white/12 bg-slate-900/45">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <BriefcaseBusiness className="h-5 w-5 text-cyan-200" />
                Mission Focus
              </CardTitle>
              <CardDescription>
                Clarify what you want to build and who you are looking for.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="mb-1 text-slate-400">What I want to build</p>
                <p className="text-slate-200">{missionFocus}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="mb-1 text-slate-400">Who I am looking for</p>
                <p className="text-slate-200">{lookingFor}</p>
              </div>
              <Link href="/projects/new" className={cn(buttonVariants({ variant: "secondary" }))}>
                Create First Project
              </Link>
            </CardContent>
          </Card>

          <Card className="border-white/12 bg-slate-900/45">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-200" />
                Activity & Progress Stats
              </CardTitle>
              <CardDescription>Current account progress and platform activity.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              <StatTile label="Profile Completion" value={`${completion.percentage}%`} />
              <StatTile label="Projects Created" value="0" />
              <StatTile label="Connections" value="0" />
              <StatTile label="Applications" value="0" />
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-slate-400">{label}</p>
      <p className="text-slate-200">{value}</p>
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-xs uppercase tracking-[0.16em] text-slate-400">{label}</p>
      <p className="font-heading mt-2 text-2xl text-white">{value}</p>
    </div>
  );
}

function QuickActionCard({
  href,
  icon,
  title,
  description,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="border-white/12 bg-slate-900/45">
      <CardHeader>
        <CardTitle className="font-heading flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Link href={href} className={cn(buttonVariants({ variant: "secondary" }))}>
          Open
        </Link>
      </CardContent>
    </Card>
  );
}
