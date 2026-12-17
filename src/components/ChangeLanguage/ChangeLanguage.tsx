"use client";

import { ChevronDownIcon, GlobeIcon } from "@/assets/icons/UiIcons";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";

const languages = [
  { value: "en", label: "ENG", name: "English" },
  { value: "ru", label: "РУС", name: "Русский" },
  { value: "kz", label: "ҚАЗ", name: "Қазақша" },
];

const ChangeLanguage = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const currentLocale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const current = languages.find((l) => l.value === currentLocale) ?? languages[0];

  // Close on outside click and on Escape
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const select = (value: string) => {
    setOpen(false);
    if (value !== currentLocale) router.replace(pathname, { locale: value });
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/4 px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/8"
      >
        <GlobeIcon width={15} height={15} />
        {current.label}
        <ChevronDownIcon width={14} height={14} className={`text-slate-400 transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border border-white/10 bg-surface/95 p-1 shadow-2xl shadow-black/50 backdrop-blur-xl"
        >
          {languages.map((l) => {
            const active = l.value === currentLocale;
            return (
              <li key={l.value} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => select(l.value)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                    active ? "bg-secondary/15 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {l.name}
                  <span className="font-mono text-[11px] text-slate-500">{l.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default ChangeLanguage;
