"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type CategoryNavProps = {
  categories: Array<{ id: string; name: string }>;
  themeColor: string;
};

export function CategoryNav({ categories, themeColor }: CategoryNavProps) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");

  useEffect(() => {
    const sections = categories
      .map((category) => document.getElementById(category.id))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [categories]);

  if (categories.length === 0) {
    return null;
  }

  return (
    <nav
      className="sticky top-0 z-30 border-b border-orange-100/80 bg-[#fff8f0]/90 shadow-sm backdrop-blur-xl"
      style={{ ["--theme-color" as string]: themeColor }}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6">
        {categories.map((category) => {
          const isActive = activeId === category.id;

          return (
            <a
              key={category.id}
              href={`#${category.id}`}
              className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "text-white shadow-md"
                  : "bg-white/70 text-stone-700 ring-1 ring-stone-200/80 hover:bg-white"
              }`}
              style={isActive ? { backgroundColor: themeColor } : undefined}
            >
              {category.name}
            </a>
          );
        })}
        <Link
          href="/admin"
          className="ml-auto whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium text-stone-500 transition hover:text-stone-800"
        >
          Admin
        </Link>
      </div>
    </nav>
  );
}
