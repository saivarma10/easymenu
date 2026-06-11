type MenuFooterProps = {
  name: string;
  themeColor: string;
};

export function MenuFooter({ name, themeColor }: MenuFooterProps) {
  return (
    <footer
      className="border-t border-orange-100 bg-white/70"
      style={{
        background: `linear-gradient(180deg, transparent, ${themeColor}08)`,
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-2xl font-semibold text-stone-900">{name}</p>
          <p className="mt-2 text-sm text-stone-600">100 Feet Road, Indiranagar, Bengaluru 560038</p>
          <p className="mt-1 text-sm text-stone-500">Dinner: 6 PM – 11 PM · All prices in INR</p>
        </div>
        <div className="rounded-2xl border border-orange-100 bg-orange-50/60 px-5 py-4 text-sm text-stone-600">
          <p className="font-medium text-stone-800">Planning a visit?</p>
          <p className="mt-1">Walk-ins welcome. Reserve for groups of 6+.</p>
        </div>
      </div>
    </footer>
  );
}
