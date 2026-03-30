"use client";

import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  PROJECT_COMMITMENT_OPTIONS,
  PROJECT_GOAL_TYPE_OPTIONS,
  PROJECT_STAGE_OPTIONS,
  PROJECT_WORK_MODE_OPTIONS,
} from "@/lib/projects/constants";
import { cn } from "@/lib/utils";

type CreateProjectState = {
  status: "idle" | "loading" | "success" | "error";
  message: string | null;
};

type ApiResponse = {
  ok: boolean;
  message: string;
  projectId?: string;
};

function toArray(value: string) {
  return [...new Set(value.split(",").map((item) => item.trim()).filter(Boolean))];
}

export function ProjectCreateForm() {
  const router = useRouter();
  const [state, setState] = useState<CreateProjectState>({
    status: "idle",
    message: null,
  });
  const isBusy = state.status === "loading" || state.status === "success";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isBusy) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const payload = {
      title: String(formData.get("title") ?? ""),
      shortMission: String(formData.get("shortMission") ?? ""),
      description: String(formData.get("description") ?? ""),
      stage: String(formData.get("stage") ?? ""),
      neededRoles: toArray(String(formData.get("neededRoles") ?? "")),
      techStack: toArray(String(formData.get("techStack") ?? "")),
      commitmentLevel: String(formData.get("commitmentLevel") ?? ""),
      workMode: String(formData.get("workMode") ?? ""),
      location: String(formData.get("location") ?? ""),
      goalType: String(formData.get("goalType") ?? ""),
    };

    setState({ status: "loading", message: null });

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.ok) {
        setState({
          status: "error",
          message: result.message || "Unable to create your project right now.",
        });
        return;
      }

      setState({
        status: "success",
        message: "Project created. Redirecting to project discovery...",
      });
      router.replace("/explore/projects?created=1");
      router.refresh();
    } catch {
      setState({
        status: "error",
        message: "Network issue detected. Please try again.",
      });
    }
  }

  return (
    <form className="space-y-8" onSubmit={handleSubmit}>
      <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <SectionTitle title="Project Identity" />
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Project Title">
            <Input
              name="title"
              placeholder="Mission Atlas"
              required
              minLength={4}
              maxLength={120}
              disabled={isBusy}
            />
          </Field>

          <Field label="Current Stage">
            <Select name="stage" defaultValue="" required disabled={isBusy}>
              <option value="" disabled>
                Select stage
              </option>
              {PROJECT_STAGE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <SectionTitle title="Mission" />
        <div className="space-y-4">
          <Field label="Short Mission">
            <Input
              name="shortMission"
              placeholder="Build a trusted AI workspace for mission-driven teams."
              required
              minLength={12}
              maxLength={220}
              disabled={isBusy}
            />
          </Field>

          <Field label="Description">
            <Textarea
              name="description"
              className="min-h-36"
              placeholder="Describe the mission, user problem, and why this project matters now."
              required
              minLength={40}
              maxLength={6000}
              disabled={isBusy}
            />
          </Field>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <SectionTitle title="Team Needs" />
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Needed Roles (comma separated)">
            <Input
              name="neededRoles"
              placeholder="Programmer, Designer, Researcher"
              required
              disabled={isBusy}
            />
          </Field>

          <Field label="Tech Stack (comma separated)">
            <Input
              name="techStack"
              placeholder="Next.js, Prisma, Postgres"
              required
              disabled={isBusy}
            />
          </Field>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <SectionTitle title="Build Details" />
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Commitment Level">
            <Select name="commitmentLevel" defaultValue="" required disabled={isBusy}>
              <option value="" disabled>
                Select commitment
              </option>
              {PROJECT_COMMITMENT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Goal Type">
            <Select name="goalType" defaultValue="" required disabled={isBusy}>
              <option value="" disabled>
                Select goal type
              </option>
              {PROJECT_GOAL_TYPE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <SectionTitle title="Collaboration Setup" />
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Work Mode">
            <Select name="workMode" defaultValue="" required disabled={isBusy}>
              <option value="" disabled>
                Select work mode
              </option>
              {PROJECT_WORK_MODE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Location (optional)">
            <Input
              name="location"
              placeholder="Colombo, Sri Lanka"
              maxLength={120}
              disabled={isBusy}
            />
          </Field>
        </div>
      </section>

      <div className="min-h-5 text-center">
        {state.message ? (
          <p
            className={cn(
              "text-sm",
              state.status === "success" ? "text-emerald-300" : "text-rose-300"
            )}
          >
            {state.message}
          </p>
        ) : null}
      </div>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.push("/dashboard")}
          disabled={isBusy}
        >
          Cancel
        </Button>
        <Button size="lg" className="min-w-52" disabled={isBusy}>
          {state.status === "loading" ? (
            <span className="inline-flex items-center gap-2">
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Publishing...
            </span>
          ) : state.status === "success" ? (
            "Redirecting..."
          ) : (
            "Publish Project"
          )}
        </Button>
      </div>
    </form>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200/80">
      {title}
    </p>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-slate-200">{label}</span>
      {children}
    </label>
  );
}
