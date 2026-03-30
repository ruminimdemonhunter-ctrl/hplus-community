import type { Prisma } from "@prisma/client";
import { Compass, Filter } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { requireCurrentUser } from "@/lib/auth/require-user";
import {
  PROJECT_GOAL_TYPE_OPTIONS,
  PROJECT_ROLE_OPTIONS,
  PROJECT_STAGE_OPTIONS,
  PROJECT_WORK_MODE_OPTIONS,
} from "@/lib/projects/constants";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";

function asOption<T extends readonly string[]>(value: string | undefined, options: T) {
  if (!value) {
    return "";
  }

  return options.includes(value as T[number]) ? value : "";
}

export default async function ExploreProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{
    stage?: string;
    role?: string;
    workMode?: string;
    goalType?: string;
    created?: string;
  }>;
}) {
  await requireCurrentUser("/explore/projects");
  const params = await searchParams;

  const stage = asOption(params.stage, PROJECT_STAGE_OPTIONS);
  const role = asOption(params.role, PROJECT_ROLE_OPTIONS);
  const workMode = asOption(params.workMode, PROJECT_WORK_MODE_OPTIONS);
  const goalType = asOption(params.goalType, PROJECT_GOAL_TYPE_OPTIONS);

  const where: Prisma.ProjectWhereInput = {
    published: true,
  };

  if (stage) {
    where.stage = stage;
  }

  if (role) {
    where.neededRoles = { has: role };
  }

  if (workMode) {
    where.workMode = workMode;
  }

  if (goalType) {
    where.goalType = goalType;
  }

  const projects = await prisma.project.findMany({
    where,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      shortMission: true,
      stage: true,
      neededRoles: true,
      goalType: true,
      workMode: true,
      createdAt: true,
      owner: {
        select: {
          name: true,
        },
      },
    },
  });

  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <main className="min-h-screen bg-[#040816] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/80">
            Explore Projects
          </p>
          <h1 className="font-heading mt-2 flex items-center gap-2 text-3xl text-white sm:text-4xl">
            <Compass className="h-7 w-7 text-cyan-200" />
            Live Missions
          </h1>
          <p className="mt-2 max-w-2xl text-slate-300">
            Discover active projects, evaluate alignment quickly, and join teams building real
            outcomes.
          </p>
          {params.created === "1" ? (
            <p className="mt-3 text-sm text-emerald-300">
              Your project is now published and visible to collaborators.
            </p>
          ) : null}
        </header>

        <Card className="border-white/12 bg-slate-900/50">
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <Filter className="h-5 w-5 text-cyan-200" />
              Filters
            </CardTitle>
            <CardDescription>Refine projects by stage, role, mode, and mission type.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
              <Select name="stage" defaultValue={stage}>
                <option value="">All Stages</option>
                {PROJECT_STAGE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>

              <Select name="role" defaultValue={role}>
                <option value="">All Needed Roles</option>
                {PROJECT_ROLE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>

              <Select name="workMode" defaultValue={workMode}>
                <option value="">All Work Modes</option>
                {PROJECT_WORK_MODE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>

              <Select name="goalType" defaultValue={goalType}>
                <option value="">All Goal Types</option>
                {PROJECT_GOAL_TYPE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>

              <div className="flex gap-2">
                <button type="submit" className={cn(buttonVariants(), "w-full")}>
                  Apply
                </button>
                <Link
                  href="/explore/projects"
                  className={cn(buttonVariants({ variant: "secondary" }), "w-full")}
                >
                  Reset
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        {projects.length === 0 ? (
          <Card className="border-white/12 bg-slate-900/50">
            <CardContent className="flex flex-col gap-3 py-10 text-center">
              <p className="font-heading text-2xl text-white">No projects match these filters yet.</p>
              <p className="text-slate-300">
                Try resetting filters or publish a new mission to seed collaboration.
              </p>
              <div className="flex justify-center gap-3">
                <Link href="/projects/new" className={cn(buttonVariants())}>
                  Create Project
                </Link>
                <Link href="/explore/projects" className={cn(buttonVariants({ variant: "secondary" }))}>
                  Reset Filters
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.id} className="border-white/12 bg-slate-900/50">
                <CardHeader className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{project.stage}</Badge>
                    <Badge variant="muted">{project.goalType}</Badge>
                    <Badge variant="muted">{project.workMode}</Badge>
                  </div>
                  <CardTitle className="font-heading text-xl">{project.title}</CardTitle>
                  <CardDescription>{project.shortMission}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Needed Roles</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.neededRoles.slice(0, 5).map((item) => (
                        <Badge key={`${project.id}-${item}`} variant="muted">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between gap-3 text-slate-300">
                    <p>Owner: {project.owner.name}</p>
                    <p>{dateFormatter.format(project.createdAt)}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
