import type { Prisma } from "@prisma/client";
import { Filter, Users } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { requireCurrentUser } from "@/lib/auth/require-user";
import { PROJECT_ROLE_OPTIONS } from "@/lib/projects/constants";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";

function asRole(value: string | undefined) {
  if (!value) {
    return "";
  }

  return PROJECT_ROLE_OPTIONS.includes(value as (typeof PROJECT_ROLE_OPTIONS)[number]) ? value : "";
}

function uniqueSorted(values: string[]) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function safeArray(value: string[] | null | undefined) {
  return Array.isArray(value) ? value : [];
}

export default async function ExplorePeoplePage({
  searchParams,
}: {
  searchParams: Promise<{
    role?: string;
    skill?: string;
    interest?: string;
    availability?: string;
  }>;
}) {
  await requireCurrentUser("/explore/people");
  const params = await searchParams;

  const role = asRole(params.role);
  const skill = params.skill?.trim() || "";
  const interest = params.interest?.trim() || "";
  const availability = params.availability?.trim() || "";

  const where: Prisma.UserWhereInput = {};

  if (role) {
    where.role = role;
  }

  if (skill) {
    where.skills = { has: skill };
  }

  if (interest) {
    where.interests = { has: interest };
  }

  if (availability) {
    where.availability = {
      contains: availability,
      mode: "insensitive",
    };
  }

  const [people, facets] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        role: true,
        tagline: true,
        skills: true,
        interests: true,
        availability: true,
        mission: true,
        lookingFor: true,
      },
    }),
    prisma.user.findMany({
      select: {
        role: true,
        skills: true,
        interests: true,
      },
    }),
  ]);

  const skillOptions = uniqueSorted(facets.flatMap((item) => safeArray(item.skills)));
  const interestOptions = uniqueSorted(facets.flatMap((item) => safeArray(item.interests)));

  return (
    <main className="min-h-screen bg-[#040816] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/80">
            Explore People
          </p>
          <h1 className="font-heading mt-2 flex items-center gap-2 text-3xl text-white sm:text-4xl">
            <Users className="h-7 w-7 text-cyan-200" />
            Find Collaborators
          </h1>
          <p className="mt-2 max-w-2xl text-slate-300">
            Browse member identities, intent, and collaboration signals to find aligned builders.
          </p>
        </header>

        <Card className="border-white/12 bg-slate-900/50">
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <Filter className="h-5 w-5 text-cyan-200" />
              Filters
            </CardTitle>
            <CardDescription>Filter by role, skill, interest, and availability.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
              <Select name="role" defaultValue={role}>
                <option value="">All Roles</option>
                {PROJECT_ROLE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>

              <Select name="skill" defaultValue={skill}>
                <option value="">All Skills</option>
                {skillOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>

              <Select name="interest" defaultValue={interest}>
                <option value="">All Interests</option>
                {interestOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>

              <Input
                name="availability"
                defaultValue={availability}
                placeholder="e.g. 10 hrs/week"
              />

              <div className="flex gap-2">
                <button type="submit" className={cn(buttonVariants(), "w-full")}>
                  Apply
                </button>
                <Link
                  href="/explore/people"
                  className={cn(buttonVariants({ variant: "secondary" }), "w-full")}
                >
                  Reset
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        {people.length === 0 ? (
          <Card className="border-white/12 bg-slate-900/50">
            <CardContent className="flex flex-col gap-3 py-10 text-center">
              <p className="font-heading text-2xl text-white">No people match these filters yet.</p>
              <p className="text-slate-300">
                Try resetting filters or complete your profile so others can discover you.
              </p>
              <div className="flex justify-center gap-3">
                <Link href="/profile" className={cn(buttonVariants())}>
                  Complete Profile
                </Link>
                <Link href="/explore/people" className={cn(buttonVariants({ variant: "secondary" }))}>
                  Reset Filters
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {people.map((person) => {
              const topSkills = safeArray(person.skills).slice(0, 6);
              const topInterests = safeArray(person.interests).slice(0, 6);
              const tagline = person.tagline?.trim() || "No tagline yet.";

              return (
                <Card key={person.id} className="border-white/12 bg-slate-900/50">
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <CardTitle className="font-heading text-xl">{person.name}</CardTitle>
                      <Badge>{person.role?.trim() || "Member"}</Badge>
                    </div>
                    <CardDescription>{tagline}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Top Skills</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {topSkills.length > 0 ? (
                          topSkills.map((item) => (
                            <Badge key={`${person.id}-skill-${item}`} variant="muted">
                              {item}
                            </Badge>
                          ))
                        ) : (
                          <p className="text-slate-300">Not listed</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Interests</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {topInterests.length > 0 ? (
                          topInterests.map((item) => (
                            <Badge key={`${person.id}-interest-${item}`} variant="muted">
                              {item}
                            </Badge>
                          ))
                        ) : (
                          <p className="text-slate-300">Not listed</p>
                        )}
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                      <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                        Mission Focus
                      </p>
                      <p className="mt-1 text-slate-200">
                        {person.mission?.trim() || "No mission statement yet."}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                      <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                        Looking For
                      </p>
                      <p className="mt-1 text-slate-200">
                        {person.lookingFor?.trim() || "No collaborator profile yet."}
                      </p>
                    </div>
                    <p className="text-slate-300">
                      Availability: {person.availability?.trim() || "Not specified"}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </section>
        )}
      </div>
    </main>
  );
}
