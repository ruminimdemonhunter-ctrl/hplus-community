"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Atom,
  BadgeCheck,
  Blocks,
  Compass,
  DraftingCompass,
  FlaskConical,
  Hammer,
  Layers3,
  Lightbulb,
  Network,
  LoaderCircle,
  Rocket,
  Search,
  ShieldCheck,
  Target,
  Users2,
} from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Vision", href: "#vision" },
  { label: "Roles", href: "#roles" },
  { label: "Projects", href: "#projects" },
  { label: "Join", href: "#join" },
];

type WhyCard = {
  title: string;
  problem: string;
  solution: string;
  icon: LucideIcon;
};

const WHY_CARDS: WhyCard[] = [
  {
    title: "Talent is scattered",
    problem:
      "Great builders are spread across feeds and job boards with little context about what they want to build.",
    solution:
      "H+ lets people signal real intent, depth, and long-term commitment from day one.",
    icon: Network,
  },
  {
    title: "Projects lose momentum",
    problem:
      "Promising ideas stall because founders cannot find aligned people fast enough.",
    solution:
      "Mission-first matching surfaces contributors who fit the stage, domain, and velocity required.",
    icon: Rocket,
  },
  {
    title: "Noise over signal",
    problem:
      "Most platforms optimize for reach, not execution quality or meaningful collaboration.",
    solution:
      "H+ prioritizes credibility, clear goals, and serious teams that actually ship.",
    icon: ShieldCheck,
  },
];

type Role = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const ROLES: Role[] = [
  {
    title: "Builders",
    description: "Turn rough ideas into tangible systems, prototypes, and working products.",
    icon: Hammer,
  },
  {
    title: "Architects",
    description: "Design the technical and product structures that can scale over time.",
    icon: Layers3,
  },
  {
    title: "Programmers",
    description: "Ship production-grade code across core product, tooling, and infrastructure.",
    icon: Blocks,
  },
  {
    title: "Designers",
    description: "Craft experiences people trust through clarity, usability, and visual precision.",
    icon: DraftingCompass,
  },
  {
    title: "Researchers",
    description: "Ground decisions in evidence, experiments, and rigorous domain understanding.",
    icon: FlaskConical,
  },
  {
    title: "Founders",
    description: "Define mission, direction, and execution culture around meaningful outcomes.",
    icon: Compass,
  },
];

type Step = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const STEPS: Step[] = [
  {
    title: "Create your identity",
    description:
      "Show what you have built, how you think, and what standards you work at.",
    icon: BadgeCheck,
  },
  {
    title: "Share your mission or skills",
    description:
      "Publish a concrete project mission or make your capabilities discoverable to teams.",
    icon: Lightbulb,
  },
  {
    title: "Discover aligned people and projects",
    description:
      "Filter by role, stage, ambition, and domain to meet collaborators with matching intent.",
    icon: Search,
  },
  {
    title: "Start building together",
    description:
      "Move from discovery to execution with focused teams assembled around real work.",
    icon: Target,
  },
];

type Project = {
  title: string;
  mission: string;
  stage: string;
  roles: string[];
};

const PROJECTS: Project[] = [
  {
    title: "Open Clinical Intelligence",
    mission:
      "Build a privacy-first diagnostics knowledge layer for underserved health systems.",
    stage: "Prototype",
    roles: ["Researcher", "Programmer", "Designer"],
  },
  {
    title: "Resilient Learning Grid",
    mission:
      "Create decentralized learning infrastructure for communities with unstable connectivity.",
    stage: "Early Team",
    roles: ["Founder", "Architect", "Builder"],
  },
  {
    title: "Adaptive Civic Simulator",
    mission:
      "Model local policy scenarios so cities can test outcomes before real-world rollout.",
    stage: "Validation",
    roles: ["Researcher", "Programmer", "Architect"],
  },
  {
    title: "Carbon Flow Ledger",
    mission:
      "Track and verify emissions reduction claims across distributed industrial partners.",
    stage: "MVP Build",
    roles: ["Founder", "Programmer", "Designer"],
  },
];

const TRUST_POINTS = [
  {
    title: "Quality over noise",
    text: "Profiles and projects are built for depth, not vanity metrics.",
  },
  {
    title: "Mission-driven collaboration",
    text: "Teams form around outcomes that matter, not random networking.",
  },
  {
    title: "Serious builders only",
    text: "H+ is designed for people ready to commit and execute.",
  },
];

type EarlyAccessApiResponse = {
  ok: boolean;
  message: string;
};

type EarlyAccessSubmissionState = {
  status: "idle" | "loading" | "success" | "error";
  message: string | null;
};

const INITIAL_SUBMISSION_STATE: EarlyAccessSubmissionState = {
  status: "idle",
  message: null,
};

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/80">
        {eyebrow}
      </p>
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-slate-300">{description}</p>
    </motion.div>
  );
}

function MotionWrap({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="relative overflow-x-clip bg-[#040816] text-slate-100" id="home">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-18rem] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-cyan-400/18 blur-[160px]" />
        <div className="absolute -left-40 top-[28rem] h-80 w-80 rounded-full bg-blue-500/10 blur-[140px]" />
        <div className="absolute -right-40 top-[48rem] h-[22rem] w-[22rem] rounded-full bg-indigo-500/14 blur-[140px]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#040816]/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#home" className="font-heading text-2xl font-semibold tracking-tight text-white">
            H+
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors duration-200 hover:text-cyan-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a href="/auth/signin" className={buttonVariants({ variant: "ghost", size: "sm" })}>
              Sign In
            </a>
            <a href="#join" className={buttonVariants({ size: "sm" })}>
              Join Early
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-14 px-4 pb-24 pt-16 sm:px-6 md:pb-28 md:pt-20 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:px-8" id="vision">
          <MotionWrap className="space-y-8">
            <Badge className="w-fit" variant="default">
              Future-facing builder network
            </Badge>

            <div className="space-y-5">
              <h1 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Find the people to build what matters.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                H+ connects founders, builders, architects, programmers, designers,
                and researchers around real missions so teams can form faster and
                ship with intent.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" className="group">
                Join Early
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="secondary">
                Explore Vision
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-slate-300/90">
              <div>
                <p className="font-heading text-2xl text-white">12k+</p>
                <p>Builders onboarding queue</p>
              </div>
              <div>
                <p className="font-heading text-2xl text-white">340+</p>
                <p>Early missions drafted</p>
              </div>
              <div>
                <p className="font-heading text-2xl text-white">57</p>
                <p>Domains represented</p>
              </div>
            </div>
          </MotionWrap>

          <MotionWrap className="relative mx-auto w-full max-w-xl lg:mx-0" delay={0.1}>
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-300/20 via-blue-500/10 to-transparent blur-2xl" />
            <Card className="relative border-cyan-300/20 bg-slate-950/65 p-5 shadow-[0_30px_90px_rgba(2,8,23,0.75)]">
              <div className="grid gap-4">
                <Card className="border-white/15 bg-slate-900/70">
                  <CardHeader className="pb-4">
                    <div className="mb-2 flex items-center justify-between">
                      <Badge variant="muted">Project</Badge>
                      <Badge>Validation Stage</Badge>
                    </div>
                    <CardTitle className="font-heading text-xl">Distributed Care OS</CardTitle>
                    <CardDescription>
                      Build an interoperable care coordination platform for low-resource hospitals.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="mb-2 text-xs uppercase tracking-[0.16em] text-slate-400">Needed roles</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="muted">Architect</Badge>
                      <Badge variant="muted">Programmer</Badge>
                      <Badge variant="muted">Researcher</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-white/15 bg-slate-900/70">
                  <CardHeader>
                    <div className="mb-2 flex items-center gap-2 text-cyan-100">
                      <Users2 className="h-4 w-4" />
                      <span className="text-xs uppercase tracking-[0.16em]">Builder Profile</span>
                    </div>
                    <CardTitle className="font-heading">Systems Designer / Researcher</CardTitle>
                    <CardDescription>
                      Mission interest: resilient public infrastructure and health intelligence.
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </Card>
          </MotionWrap>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 md:pb-28 lg:px-8">
          <SectionHeading
            eyebrow="Why H+ Exists"
            title="The current ecosystem is fragmented for serious project formation"
            description="H+ is built to reduce friction between intent, capability, and execution so meaningful projects can attract the right teams."
          />

          <div className="grid gap-4 md:grid-cols-3">
            {WHY_CARDS.map((item, index) => {
              const Icon = item.icon;

              return (
                <MotionWrap key={item.title} delay={index * 0.05}>
                  <Card className="h-full border-white/12 bg-slate-900/55">
                    <CardHeader>
                      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-100">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="font-heading">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm leading-relaxed text-slate-300">{item.problem}</p>
                      <div className="h-px bg-white/10" />
                      <p className="text-sm leading-relaxed text-cyan-100/90">{item.solution}</p>
                    </CardContent>
                  </Card>
                </MotionWrap>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 md:pb-28 lg:px-8" id="roles">
          <SectionHeading
            eyebrow="Roles"
            title="Designed for multidisciplinary teams"
            description="Every high-impact mission needs different kinds of experts. H+ helps each role find where they can contribute best."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ROLES.map((role, index) => {
              const Icon = role.icon;

              return (
                <MotionWrap key={role.title} delay={index * 0.04}>
                  <Card className="h-full border-white/12 bg-slate-900/50 transition-colors hover:border-cyan-300/35">
                    <CardHeader>
                      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-100">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="font-heading">{role.title}</CardTitle>
                      <CardDescription>{role.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </MotionWrap>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 md:pb-28 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="From identity to execution in four clear steps"
            description="The path is simple by design: establish credibility, show intent, connect with alignment, and begin building."
          />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;

              return (
                <MotionWrap key={step.title} delay={index * 0.05}>
                  <Card className="h-full border-white/12 bg-slate-900/45">
                    <CardHeader>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/80">
                        Step {index + 1}
                      </p>
                      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-100">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="font-heading text-base">{step.title}</CardTitle>
                      <CardDescription>{step.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </MotionWrap>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 md:pb-28 lg:px-8" id="projects">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Examples of mission-driven work on H+"
            description="Early collaborators are already framing high-stakes projects with clear outcomes and role requirements."
          />

          <div className="grid gap-4 lg:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <MotionWrap key={project.title} delay={index * 0.05}>
                <Card className="h-full border-white/12 bg-slate-900/55">
                  <CardHeader>
                    <div className="mb-3 flex items-center justify-between">
                      <Badge variant="muted">Project</Badge>
                      <Badge>{project.stage}</Badge>
                    </div>
                    <CardTitle className="font-heading text-xl">{project.title}</CardTitle>
                    <CardDescription>{project.mission}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-2 text-xs uppercase tracking-[0.16em] text-slate-400">Needed roles</p>
                    <div className="flex flex-wrap gap-2">
                      {project.roles.map((role) => (
                        <Badge key={role} variant="muted">
                          {role}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </MotionWrap>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 md:pb-28 lg:px-8">
          <MotionWrap>
            <Card className="border-white/12 bg-gradient-to-br from-slate-900/70 via-slate-900/45 to-cyan-900/20">
              <CardHeader className="lg:flex-row lg:items-start lg:justify-between lg:space-y-0">
                <div className="max-w-2xl">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/80">
                    Trust & Quality
                  </p>
                  <h3 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Built for signal, standards, and meaningful collaboration
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    H+ is not another social feed. It is infrastructure for forming teams that care
                    about impact, craft, and long-term execution.
                  </p>
                </div>
                <Atom className="mt-6 h-10 w-10 text-cyan-200 lg:mt-1" />
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  {TRUST_POINTS.map((point) => (
                    <div
                      key={point.title}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <p className="font-heading text-lg text-white">{point.title}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{point.text}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </MotionWrap>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 md:pb-28 lg:px-8" id="join">
          <MotionWrap>
            <Card className="border-cyan-300/20 bg-slate-950/70 shadow-[0_0_80px_rgba(34,211,238,0.08)]">
              <CardHeader className="text-center">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/80">
                  Early Access
                </p>
                <h3 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Join the first cohort of H+
                </h3>
                <CardDescription className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
                  Tell us who you are and what you want to build. We are curating a focused,
                  mission-driven early community.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <EarlyAccessForm />
              </CardContent>
            </Card>
          </MotionWrap>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-4 text-sm text-slate-400 sm:px-6 md:flex-row md:items-center lg:px-8">
          <p>2026 H+ (Humanity Plus). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            {[
              "About",
              "Vision",
              "Privacy",
              "Contact",
              "Roadmap",
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="transition-colors hover:text-cyan-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function EarlyAccessForm() {
  const [submission, setSubmission] = useState<EarlyAccessSubmissionState>(
    INITIAL_SUBMISSION_STATE
  );

  const isLoading = submission.status === "loading";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isLoading) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      role: String(formData.get("role") ?? ""),
      interest: String(formData.get("interest") ?? ""),
      missionNote: String(formData.get("missionNote") ?? ""),
    };

    setSubmission({ status: "loading", message: null });

    try {
      const response = await fetch("/api/early-access", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as EarlyAccessApiResponse;

      if (!response.ok || !result.ok) {
        setSubmission({
          status: "error",
          message: result.message || "Unable to submit right now. Please try again.",
        });
        return;
      }

      setSubmission({
        status: "success",
        message: result.message,
      });
      form.reset();
    } catch {
      setSubmission({
        status: "error",
        message: "Network issue detected. Please try again in a moment.",
      });
    }
  }

  return (
    <form className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
      <Field label="Name">
        <Input
          name="name"
          placeholder="Your full name"
          autoComplete="name"
          disabled={isLoading}
          required
        />
      </Field>

      <Field label="Email">
        <Input
          name="email"
          type="email"
          placeholder="you@domain.com"
          autoComplete="email"
          disabled={isLoading}
          required
        />
      </Field>

      <Field label="Role">
        <Select name="role" defaultValue="" disabled={isLoading} required>
          <option value="" disabled>
            Select your primary role
          </option>
          <option value="founder">Founder</option>
          <option value="builder">Builder</option>
          <option value="architect">Architect</option>
          <option value="programmer">Programmer</option>
          <option value="designer">Designer</option>
          <option value="researcher">Researcher</option>
        </Select>
      </Field>

      <Field label="Interest">
        <Input
          name="interest"
          placeholder="e.g. climate, health, infrastructure"
          disabled={isLoading}
          required
        />
      </Field>

      <div className="md:col-span-2">
        <Field label="Mission note (optional)">
          <Textarea
            name="missionNote"
            placeholder="Describe the kind of project you want to contribute to or lead."
            className="min-h-32"
            disabled={isLoading}
          />
        </Field>
      </div>

      <div className="md:col-span-2 min-h-5 text-center">
        {submission.message ? (
          <p
            className={cn(
              "text-sm",
              submission.status === "success" ? "text-emerald-300" : "text-rose-300"
            )}
          >
            {submission.message}
          </p>
        ) : null}
      </div>

      <div className="mt-1 flex justify-center md:col-span-2">
        <Button size="lg" className="w-full max-w-xs" disabled={isLoading}>
          {isLoading ? (
            <span className="inline-flex items-center gap-2">
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Submitting...
            </span>
          ) : (
            "Request Early Access"
          )}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block space-y-2 text-left", className)}>
      <span className="text-sm font-medium text-slate-200">{label}</span>
      {children}
    </label>
  );
}
