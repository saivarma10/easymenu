import Image from "next/image";
import { formatPrice } from "@/lib/format";

type MenuItemCardProps = {
  name: string;
  description?: string | null;
  price: number;
  imageUrl?: string | null;
  themeColor: string;
};

export function MenuItemCard({
  name,
  description,
  price,
  imageUrl,
  themeColor,
}: MenuItemCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-orange-100/80 bg-white shadow-[0_10px_40px_-20px_rgba(194,65,12,0.35)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-20px_rgba(194,65,12,0.45)]">
      <div className="relative aspect-[5/4] overflow-hidden bg-gradient-to-br from-orange-100 to-amber-50">
        {imageUrl ? (
          <>
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover transition duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          </>
        ) : (
          <div
            className="flex h-full items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${themeColor}, #7c2d12 70%, #1c1917)`,
            }}
          >
            <span className="font-serif text-6xl text-white/90">{name.charAt(0)}</span>
          </div>
        )}

        <div
          className="absolute right-4 top-4 rounded-full px-3 py-1.5 text-sm font-bold text-white shadow-lg backdrop-blur-sm"
          style={{ backgroundColor: `${themeColor}ee` }}
        >
          {formatPrice(price)}
        </div>
      </div>

      <div className="space-y-3 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold leading-snug text-stone-900">{name}</h3>
        </div>
        {description ? (
          <p className="text-sm leading-relaxed text-stone-600">{description}</p>
        ) : null}
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs uppercase tracking-[0.2em] text-stone-400">Chef&apos;s pick</span>
          <span className="text-sm font-semibold" style={{ color: themeColor }}>
            {formatPrice(price)}
          </span>
        </div>
      </div>
    </article>
  );
}
