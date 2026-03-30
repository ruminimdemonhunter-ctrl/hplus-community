import { Rocket } from "lucide-react";

import { ProjectCreateForm } from "@/components/projects/project-create-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireCurrentUser } from "@/lib/auth/require-user";

export default async function NewProjectPage() {
  const user = await requireCurrentUser("/projects/new");

  return (
    <main className="min-h-screen bg-[#040816] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <Card className="border-cyan-300/20 bg-slate-950/70 shadow-[0_0_80px_rgba(34,211,238,0.08)]">
          <CardHeader>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/80">
              Create Project
            </p>
            <CardTitle className="font-heading flex items-center gap-2 text-3xl text-white sm:text-4xl">
              <Rocket className="h-7 w-7 text-cyan-200" />
              Publish Your Mission
            </CardTitle>
            <CardDescription className="max-w-2xl text-base text-slate-300">
              {user.name}, define what you are building, the roles you need, and how people can
              collaborate with clarity.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProjectCreateForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
