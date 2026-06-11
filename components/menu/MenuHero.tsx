type MenuHeroProps = {
  name: string;
  description?: string | null;
  logoUrl?: string | null;
  themeColor: string;
  itemCount: number;
  categoryCount: number;
};

export function MenuHero({
  name,
  description,
  logoUrl,
  themeColor,
  itemCount,
  categoryCount,
}: MenuHeroProps) {
  return (
    <header className="relative overflow-hidden text-white">
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 85% 15%, ${themeColor}66, transparent 35%),
            radial-gradient(circle at 10% 80%, #f59e0b44, transparent 40%),
            linear-gradient(145deg, #1a0f0a 0%, #431407 45%, ${themeColor} 100%)
          `,
        }}
      />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -right-16 top-10 h-64 w-64 rounded-full border border-white/20" />
        <div className="absolute -left-10 bottom-0 h-48 w-48 rounded-full border border-white/10" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white/80 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Open for dinner
              </span>
              <span className="rounded-full border border-white/15 bg-black/20 px-4 py-1.5 text-xs text-white/75">
                Indiranagar, Bengaluru
              </span>
            </div>

            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logoUrl} alt={`${name} logo`} className="h-16 w-16 rounded-2xl object-cover ring-2 ring-white/20" />
            ) : null}

            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-orange-200/80">Tonight&apos;s Menu</p>
              <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                {name}
              </h1>
            </div>

            {description ? (
              <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{description}</p>
            ) : null}
          </div>

          <div className="grid w-full max-w-md grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <p className="text-3xl font-semibold">{itemCount}</p>
              <p className="mt-1 text-sm text-white/70">Dishes tonight</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <p className="text-3xl font-semibold">{categoryCount}</p>
              <p className="mt-1 text-sm text-white/70">Menu sections</p>
            </div>
            <div className="col-span-2 rounded-2xl border border-white/15 bg-black/20 p-5 backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.25em] text-orange-200/70">Dinner hours</p>
              <p className="mt-2 text-lg font-medium">6:00 PM – 11:00 PM</p>
              <p className="mt-1 text-sm text-white/65">All prices in INR · Taxes extra</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
