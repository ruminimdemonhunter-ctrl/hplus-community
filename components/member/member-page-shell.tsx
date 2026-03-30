import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function MemberPageShell({
  eyebrow,
  title,
  description,
  ctaHref,
  ctaLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <main className="min-h-screen bg-[#040816] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-4xl">
        <Card className="border-white/12 bg-slate-900/55">
          <CardHeader>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/80">
              {eyebrow}
            </p>
            <CardTitle className="font-heading text-3xl text-white sm:text-4xl">{title}</CardTitle>
            <CardDescription className="max-w-2xl text-base text-slate-300">
              {description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {ctaHref && ctaLabel ? (
              <Link href={ctaHref} className={cn(buttonVariants({ variant: "secondary" }))}>
                {ctaLabel}
              </Link>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
