export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#040816] px-4 py-14 text-slate-100 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-14rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-cyan-400/16 blur-[140px]" />
      </div>
      <div className="mx-auto w-full max-w-lg">{children}</div>
    </main>
  );
}
