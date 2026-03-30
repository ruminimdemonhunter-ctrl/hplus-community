"use client";

import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type ProfileValues = {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  skills: string;
  interests: string;
  availability: string;
  timezone: string;
  portfolio: string;
  github: string;
  linkedin: string;
  website: string;
  mission: string;
  lookingFor: string;
};

type ProfileState = {
  status: "idle" | "loading" | "success" | "error";
  message: string | null;
};

type ApiResponse = {
  ok: boolean;
  message: string;
};

function toArray(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function ProfileForm({ initialValues }: { initialValues: ProfileValues }) {
  const router = useRouter();
  const [state, setState] = useState<ProfileState>({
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
      name: String(formData.get("name") ?? ""),
      role: String(formData.get("role") ?? ""),
      tagline: String(formData.get("tagline") ?? ""),
      bio: String(formData.get("bio") ?? ""),
      skills: toArray(String(formData.get("skills") ?? "")),
      interests: toArray(String(formData.get("interests") ?? "")),
      availability: String(formData.get("availability") ?? ""),
      timezone: String(formData.get("timezone") ?? ""),
      links: {
        portfolio: String(formData.get("portfolio") ?? ""),
        github: String(formData.get("github") ?? ""),
        linkedin: String(formData.get("linkedin") ?? ""),
        website: String(formData.get("website") ?? ""),
      },
      mission: String(formData.get("mission") ?? ""),
      lookingFor: String(formData.get("lookingFor") ?? ""),
    };

    setState({ status: "loading", message: null });

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.ok) {
        setState({
          status: "error",
          message: result.message || "Unable to save profile right now.",
        });
        return;
      }

      setState({
        status: "success",
        message: "Profile saved. Redirecting to dashboard...",
      });
      router.replace("/dashboard");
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
        <SectionTitle title="Identity" />
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Name">
            <Input
              name="name"
              defaultValue={initialValues.name}
              placeholder="Your full name"
              required
              disabled={isBusy}
            />
          </Field>
          <Field label="Primary Role">
            <Select name="role" defaultValue={initialValues.role} disabled={isBusy}>
              <option value="">Select your role</option>
              <option value="Founder">Founder</option>
              <option value="Builder">Builder</option>
              <option value="Architect">Architect</option>
              <option value="Programmer">Programmer</option>
              <option value="Designer">Designer</option>
              <option value="Researcher">Researcher</option>
            </Select>
          </Field>
          <div className="md:col-span-2">
            <Field label="Tagline">
              <Input
                name="tagline"
                defaultValue={initialValues.tagline}
                placeholder="One-line summary of what you build"
                disabled={isBusy}
              />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Bio">
              <Textarea
                name="bio"
                defaultValue={initialValues.bio}
                className="min-h-28"
                placeholder="Your short professional bio"
                disabled={isBusy}
              />
            </Field>
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <SectionTitle title="Skills & Interests" />
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Skills (comma separated)">
            <Input
              name="skills"
              defaultValue={initialValues.skills}
              placeholder="TypeScript, Product Design, Systems Thinking"
              disabled={isBusy}
            />
          </Field>
          <Field label="Interests (comma separated)">
            <Input
              name="interests"
              defaultValue={initialValues.interests}
              placeholder="Climate, Health, Education"
              disabled={isBusy}
            />
          </Field>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <SectionTitle title="Availability" />
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Availability">
            <Input
              name="availability"
              defaultValue={initialValues.availability}
              placeholder="e.g. 10 hours/week"
              disabled={isBusy}
            />
          </Field>
          <Field label="Timezone">
            <Input
              name="timezone"
              defaultValue={initialValues.timezone}
              placeholder="e.g. Asia/Colombo"
              disabled={isBusy}
            />
          </Field>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <SectionTitle title="Links" />
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Portfolio">
            <Input
              name="portfolio"
              type="url"
              defaultValue={initialValues.portfolio}
              placeholder="https://portfolio.site"
              disabled={isBusy}
            />
          </Field>
          <Field label="GitHub">
            <Input
              name="github"
              type="url"
              defaultValue={initialValues.github}
              placeholder="https://github.com/username"
              disabled={isBusy}
            />
          </Field>
          <Field label="LinkedIn">
            <Input
              name="linkedin"
              type="url"
              defaultValue={initialValues.linkedin}
              placeholder="https://linkedin.com/in/username"
              disabled={isBusy}
            />
          </Field>
          <Field label="Website">
            <Input
              name="website"
              type="url"
              defaultValue={initialValues.website}
              placeholder="https://your-site.com"
              disabled={isBusy}
            />
          </Field>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <SectionTitle title="Mission" />
        <div className="space-y-4">
          <Field label="What are you trying to build?">
            <Textarea
              name="mission"
              defaultValue={initialValues.mission}
              className="min-h-24"
              placeholder="Describe the mission you want to build."
              disabled={isBusy}
            />
          </Field>
          <Field label="Who are you looking for?">
            <Textarea
              name="lookingFor"
              defaultValue={initialValues.lookingFor}
              className="min-h-24"
              placeholder="Describe the collaborators you want to find."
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

      <div className="flex justify-end">
        <Button size="lg" className="min-w-48" disabled={isBusy}>
          {state.status === "loading" ? (
            <span className="inline-flex items-center gap-2">
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Saving...
            </span>
          ) : state.status === "success" ? (
            "Redirecting..."
          ) : (
            "Save Profile"
          )}
        </Button>
      </div>
    </form>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200/80">
        {title}
      </p>
    </div>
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
