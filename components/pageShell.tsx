export default function PageShell({
  title,
  intro,
  wide = false,
  children,
}: {
  title: string;
  intro?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <main className={`flex-1 w-full mx-auto px-4 sm:px-6 py-12 ${wide ? 'max-w-5xl' : 'max-w-3xl'}`}>
      <div className="bg-deep/90 backdrop-blur-md border border-butter/25 rounded-t-[3rem] rounded-b-xl px-5 py-10 sm:px-10">
        <header className="text-center mb-10">
          <h1 className="font-display text-5xl sm:text-7xl leading-tight">{title}</h1>
          {intro && <p className="mt-4 mx-auto max-w-xl text-neutral-100">{intro}</p>}
        </header>
        {children}
      </div>
    </main>
  );
}
