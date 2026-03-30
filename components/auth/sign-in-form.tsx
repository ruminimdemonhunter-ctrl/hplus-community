"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type SignInState = {
  status: "idle" | "loading" | "success" | "error";
  message: string | null;
};

const initialState: SignInState = {
  status: "idle",
  message: null,
};

export function SignInForm({
  callbackUrl,
  initialEmail,
  successMessage,
}: {
  callbackUrl: string;
  initialEmail?: string;
  successMessage?: string | null;
}) {
  const router = useRouter();
  const [state, setState] = useState<SignInState>(initialState);
  const isBusy = state.status === "loading" || state.status === "success";
  const target = callbackUrl || "/auth/continue";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isBusy) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    setState({ status: "loading", message: null });

    const result = await signIn("credentials", {
      email,
      password,
      callbackUrl: target,
      redirect: false,
    });

    if (!result || result.error) {
      setState({
        status: "error",
        message: "Invalid email or password. Please try again.",
      });
      return;
    }

    setState({
      status: "success",
      message: "Signed in. Redirecting...",
    });
    router.replace(result.url ?? target);
    router.refresh();
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Field label="Email">
        <Input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@domain.com"
          required
          defaultValue={initialEmail}
          disabled={isBusy}
        />
      </Field>

      <Field label="Password">
        <Input
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="At least 8 characters"
          required
          minLength={8}
          disabled={isBusy}
        />
      </Field>

      <div className="min-h-5 text-center">
        {state.message ? (
          <p className={cn("text-sm", state.status === "error" ? "text-rose-300" : "text-emerald-300")}>
            {state.message}
          </p>
        ) : successMessage ? (
          <p className="text-sm text-emerald-300">{successMessage}</p>
        ) : null}
      </div>

      <Button className="w-full" size="lg" disabled={isBusy}>
        {state.status === "loading" ? (
          <span className="inline-flex items-center gap-2">
            <LoaderCircle className="h-4 w-4 animate-spin" />
            Signing in...
          </span>
        ) : state.status === "success" ? (
          "Redirecting..."
        ) : (
          "Sign In"
        )}
      </Button>

      <p className="text-center text-sm text-slate-300">
        No account yet?{" "}
        <Link
          href={`/auth/signup?callbackUrl=${encodeURIComponent(callbackUrl)}`}
          className={cn("text-cyan-200 transition-colors hover:text-cyan-100")}
        >
          Create one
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
