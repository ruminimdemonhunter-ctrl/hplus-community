import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AuthShell({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <Card className="border-cyan-300/20 bg-slate-950/70 shadow-[0_0_80px_rgba(34,211,238,0.08)]">
      <CardHeader className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200/80">
          H+ Member Access
        </p>
        <CardTitle className="font-heading mt-1 text-3xl font-semibold text-white">
          {title}
        </CardTitle>
        <CardDescription className="mx-auto max-w-md text-base text-slate-300">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {children}
        {footer ? <div className="pt-2 text-center text-sm text-slate-300">{footer}</div> : null}
      </CardContent>
    </Card>
  );
}
