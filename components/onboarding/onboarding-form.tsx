"use client";

import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type OnboardingFormValues = {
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
};

type OnboardingState = {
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

export function OnboardingForm({
  initialValues,
}: {
  initialValues: OnboardingFormValues;
}) {
  const router = useRouter();
  const [state, setState] = useState<OnboardingState>({
    status: "idle",
    message: null,
  });
  const isLoading = state.status === "loading";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isLoading) {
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
    };

    setState({ status: "loading", message: null });

    try {
      const response = await fetch("/api/onboarding", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.ok) {
        setState({
          status: "error",
          message: result.message || "Could not save your profile right now.",
        });
        return;
      }

      setState({
        status: "success",
        message: "Profile completed. Redirecting to dashboard...",
      });
      router.push("/dashboard");
      router.refresh();
    } catch {
      setState({
        status: "error",
        message: "Network issue detected. Please try again.",
      });
    }
  }

  return (
    <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
      <Field label="Full Name">
        <Input
          name="name"
          defaultValue={initialValues.name}
          placeholder="Your full name"
          autoComplete="name"
          required
          disabled={isLoading}
        />
      </Field>

      <Field label="Primary Role">
        <Select
          name="role"
          defaultValue={initialValues.role || ""}
          required
          disabled={isLoading}
        >
          <option value="" disabled>
            Select your role
          </option>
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
            placeholder="One-line snapshot of what you build"
            required
            disabled={isLoading}
          />
        </Field>
      </div>

      <div className="md:col-span-2">
        <Field label="Short Bio">
          <Textarea
            name="bio"
            defaultValue={initialValues.bio}
            className="min-h-28"
            placeholder="Tell the community about your focus, approach, and outcomes."
            required
            disabled={isLoading}
          />
        </Field>
      </div>

      <Field label="Skills (comma separated)">
        <Input
          name="skills"
          defaultValue={initialValues.skills}
          placeholder="TypeScript, UI Design, Research Ops"
          required
          disabled={isLoading}
        />
      </Field>

      <Field label="Interests (comma separated)">
        <Input
          name="interests"
          defaultValue={initialValues.interests}
          placeholder="Climate, Health, Civic Systems"
          required
          disabled={isLoading}
        />
      </Field>

      <Field label="Availability">
        <Input
          name="availability"
          defaultValue={initialValues.availability}
          placeholder="e.g. 10 hrs/week"
          required
          disabled={isLoading}
        />
      </Field>

      <Field label="Timezone">
        <Input
          name="timezone"
          defaultValue={initialValues.timezone}
          placeholder="e.g. Asia/Colombo"
          required
          disabled={isLoading}
        />
      </Field>

      <Field label="Portfolio">
        <Input
          name="portfolio"
          type="url"
          defaultValue={initialValues.portfolio}
          placeholder="https://portfolio.site"
          disabled={isLoading}
        />
      </Field>

      <Field label="GitHub">
        <Input
          name="github"
          type="url"
          defaultValue={initialValues.github}
          placeholder="https://github.com/username"
          disabled={isLoading}
        />
      </Field>

      <Field label="LinkedIn">
        <Input
          name="linkedin"
          type="url"
          defaultValue={initialValues.linkedin}
          placeholder="https://linkedin.com/in/username"
          disabled={isLoading}
        />
      </Field>

      <Field label="Website">
        <Input
          name="website"
          type="url"
          defaultValue={initialValues.website}
          placeholder="https://your-site.com"
          disabled={isLoading}
        />
      </Field>

      <div className="md:col-span-2 min-h-5 text-center">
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

      <div className="md:col-span-2 flex justify-end">
        <Button size="lg" className="min-w-48" disabled={isLoading}>
          {isLoading ? (
            <span className="inline-flex items-center gap-2">
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Saving profile...
            </span>
          ) : (
            "Complete Onboarding"
          )}
        </Button>
      </div>
    </form>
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
