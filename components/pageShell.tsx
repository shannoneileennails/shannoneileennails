// components/pageShell.tsx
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
    <main
      className={`flex-1 w-full mx-auto px-4 sm:px-8 py-12 sm:py-16 ${wide ? "max-w-6xl" : "max-w-3xl"}`}
    >
      <div className="bg-trench/95 backdrop-blur-md border border-butter/20 px-6 py-12 sm:px-14 sm:py-16 shadow-2xl shadow-black/40">
        <header className="text-center mb-14 pb-8 border-b border-butter/15">
          <h1 className="font-display text-4xl sm:text-6xl leading-tight text-butter tracking-wide">
            {title}
          </h1>
          {intro && (
            <p className="mt-4 mx-auto max-w-lg text-sm sm:text-base text-white/75 font-light tracking-wide">
              {intro}
            </p>
          )}
        </header>
        {children}
      </div>
    </main>
  );
}
