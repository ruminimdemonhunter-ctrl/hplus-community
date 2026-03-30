"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type SignUpState = {
  status: "idle" | "loading" | "success" | "error";
  message: string | null;
};

type ApiResponse = {
  ok: boolean;
  message: string;
};

const initialState: SignUpState = {
  status: "idle",
  message: null,
};

export function SignUpForm({ callbackUrl }: { callbackUrl: string }) {
  const router = useRouter();
  const [state, setState] = useState<SignUpState>(initialState);
  const isBusy = state.status === "loading" || state.status === "success";
  const target = callbackUrl || "/auth/continue";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isBusy) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      confirmPassword: String(formData.get("confirmPassword") ?? ""),
    };

    setState({ status: "loading", message: null });

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.ok) {
        setState({
          status: "error",
          message: result.message || "Unable to create account right now.",
        });
        return;
      }

      const signInResult = await signIn("credentials", {
        email: payload.email,
        password: payload.password,
        callbackUrl: target,
        redirect: false,
      });

      if (!signInResult || signInResult.error) {
        setState({
          status: "success",
          message: "Account created successfully. Redirecting to sign in...",
        });
        router.replace(
          `/auth/signin?created=1&email=${encodeURIComponent(payload.email)}&callbackUrl=${encodeURIComponent(target)}`
        );
        return;
      }

      setState({
        status: "success",
        message: "Account created. Redirecting...",
      });
      router.replace(signInResult.url ?? target);
      router.refresh();
    } catch {
      setState({
        status: "error",
        message: "Network issue detected. Please try again.",
      });
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Field label="Full Name">
        <Input
          name="name"
          autoComplete="name"
          placeholder="Your full name"
          required
          disabled={isBusy}
        />
      </Field>

      <Field label="Email">
        <Input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@domain.com"
          required
          disabled={isBusy}
        />
      </Field>

      <Field label="Password">
        <Input
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          required
          minLength={8}
          disabled={isBusy}
        />
      </Field>

      <Field label="Confirm Password">
        <Input
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter password"
          required
          minLength={8}
          disabled={isBusy}
        />
      </Field>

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

      <Button className="w-full" size="lg" disabled={isBusy}>
        {state.status === "loading" ? (
          <span className="inline-flex items-center gap-2">
            <LoaderCircle className="h-4 w-4 animate-spin" />
            Creating account...
          </span>
        ) : state.status === "success" ? (
          "Redirecting..."
        ) : (
          "Create Account"
        )}
      </Button>

      <p className="text-center text-sm text-slate-300">
        Already have an account?{" "}
        <Link
          href={`/auth/signin?callbackUrl=${encodeURIComponent(callbackUrl)}`}
          className={cn("text-cyan-200 transition-colors hover:text-cyan-100")}
        >
          Sign in
        </Link>
      </p>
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
