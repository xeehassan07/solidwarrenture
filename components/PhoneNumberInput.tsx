"use client";

/* eslint-disable @next/next/no-img-element -- tiny external flagcdn images;
   next/image is unnecessary overhead for 20x15 country flags. */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { countries, getPhonePlaceholder } from "@/lib/countries";

/**
 * Combined phone field, matching the campaign reference implementation:
 * [ flag + dial code | phone number ] in one bordered control. The country
 * list is searchable, renders in a portal (so it can never be clipped by an
 * ancestor) and flips upward when there is not enough room below the field.
 *
 * Flags are real images from flagcdn.com - emoji flags render as plain
 * letters on Windows, so they are not used.
 */
const flagSrc = (code: string) =>
  `https://flagcdn.com/w20/${code.toLowerCase()}.png`;

/** Pinned above the full list, like intl-tel-input's preferred countries. */
const preferredCodes = ["US", "GB"];

/** Gap between trigger and dropdown + conservative dropdown height (flip-up). */
const GAP = 6;
const DROP_H = 340;

export default function PhoneNumberInput({
  id,
  name,
  required = false,
  autoComplete,
  placeholder,
}: {
  id: string;
  name: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  const [code, setCode] = useState("AU");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [pos, setPos] = useState<{ top: number; left: number; width: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const pickedRef = useRef(false);

  const selected = countries.find((c) => c.code === code) ?? countries[0];

  // Silent IP-based pre-selection with a browser-locale fallback. Once the
  // visitor picks a country manually, a late detection response is ignored.
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    async function detectCountry() {
      try {
        const res = await fetch("https://ipwho.is/", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("lookup failed");
        const data = await res.json();
        const detected =
          typeof data?.country_code === "string"
            ? data.country_code.toUpperCase()
            : null;
        if (
          !cancelled &&
          !pickedRef.current &&
          detected &&
          countries.some((c) => c.code === detected)
        ) {
          setCode(detected);
        }
      } catch {
        const region = (navigator.language || "en-US").split("-")[1];
        const fallback = region?.toUpperCase();
        if (
          !cancelled &&
          !pickedRef.current &&
          fallback &&
          countries.some((c) => c.code === fallback)
        ) {
          setCode(fallback);
        }
      } finally {
        clearTimeout(timer);
      }
    }

    detectCountry();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  // Close on outside click or Escape. The list lives in a portal on <body>,
  // so clicks inside either the field or the portal count as "inside".
  useEffect(() => {
    if (!open) return;
    function onDoc(event: MouseEvent) {
      const inside =
        (rootRef.current && rootRef.current.contains(event.target as Node)) ||
        (dropRef.current && dropRef.current.contains(event.target as Node));
      if (!inside) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Anchor the dropdown to the trigger with viewport coordinates; re-anchor
  // on resize/scroll and flip upward when space below is tight. Runs in a
  // layout effect so the first position is computed before paint.
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const btn = btnRef.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const width = Math.min(320, vw - 40);
      const spaceBelow = vh - r.bottom - GAP;
      const up = spaceBelow < DROP_H && r.top > spaceBelow;
      const top = up
        ? Math.max(8, r.top - GAP - DROP_H)
        : Math.min(r.bottom + GAP, Math.max(8, vh - DROP_H - 8));
      const left = Math.min(Math.max(8, r.left), vw - width - 8);
      setPos((prev) =>
        prev && prev.top === top && prev.left === left && prev.width === width
          ? prev
          : { top, left, width },
      );
    };
    place();
    const raf = requestAnimationFrame(() => searchRef.current?.focus());
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.dial.includes(q.replace("+", "")),
    );
  }, [query]);

  const preferred = useMemo(
    () =>
      query.trim()
        ? []
        : preferredCodes
            .map((c) => countries.find((x) => x.code === c))
            .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    [query],
  );

  const select = (c: { code: string }) => {
    pickedRef.current = true;
    setCode(c.code);
    setOpen(false);
    setQuery("");
  };

  const onSearchKey = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" && filtered.length) select(filtered[0]);
  };

  const dropdown = open && pos && (
    <div
      ref={dropRef}
      className="fixed z-[70] overflow-hidden rounded-xl border border-border bg-white shadow-lg"
      style={{
        top: pos.top,
        left: pos.left,
        width: pos.width,
        maxHeight: window.innerHeight - pos.top - 8,
      }}
    >
      <div className="border-b border-border p-2">
        <div className="flex items-center gap-2 rounded-lg bg-surface-2 px-3 py-2">
          <svg
            className="h-4 w-4 shrink-0 text-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            ref={searchRef}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls="country-list"
            aria-label="Search country"
            placeholder="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onSearchKey}
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted/50"
          />
        </div>
      </div>

      <ul id="country-list" role="listbox" aria-label="List of countries" className="max-h-64 overflow-y-auto p-1">
        {preferred.map((c) => (
          <li key={c.code}>
            <button
              type="button"
              role="option"
              aria-selected={c.code === code}
              onClick={() => select(c)}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-surface-2 ${
                c.code === code ? "bg-accent/5 text-foreground" : "text-foreground"
              }`}
            >
              <img className="h-[15px] w-5" src={flagSrc(c.code)} alt="" width={20} height={15} />
              <span className="flex-1 truncate">{c.name}</span>
              <span className="text-muted">{c.dial}</span>
            </button>
          </li>
        ))}
        {preferred.length > 0 ? (
          <li className="my-1 border-t border-border" role="separator" aria-hidden />
        ) : null}
        {filtered.map((c) => (
          <li key={c.code}>
            <button
              type="button"
              role="option"
              aria-selected={c.code === code}
              onClick={() => select(c)}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-surface-2 ${
                c.code === code ? "bg-accent/5 text-foreground" : "text-foreground"
              }`}
            >
              <img className="h-[15px] w-5" src={flagSrc(c.code)} alt="" width={20} height={15} />
              <span className="flex-1 truncate">{c.name}</span>
              <span className="text-muted">{c.dial}</span>
            </button>
          </li>
        ))}
        {filtered.length === 0 ? (
          <li className="px-3 py-6 text-center text-sm text-muted">No results found</li>
        ) : null}
      </ul>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className="flex w-full items-stretch rounded-xl border border-border bg-white transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20"
    >
      <input type="hidden" name="country_code" value={code} />

      <button
        ref={btnRef}
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          setQuery("");
        }}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Selected country ${selected.name} (${selected.dial})`}
        className="flex shrink-0 items-center gap-1.5 pl-3.5 pr-3 text-sm font-medium text-foreground outline-none transition hover:bg-surface-2"
      >
        <img
          className="h-[15px] w-5"
          src={flagSrc(selected.code)}
          alt={selected.name}
          width={20}
          height={15}
        />
        <span>{selected.dial}</span>
        <svg
          className={`h-2.5 w-2.5 text-muted transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 10 6"
          fill="none"
          aria-hidden
        >
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <span className="my-3 w-px shrink-0 bg-border" aria-hidden />

      <input
        className="w-full min-w-0 bg-transparent px-4 py-3.5 text-[15px] text-foreground outline-none placeholder:text-muted/50"
        type="tel"
        id={id}
        name={name}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder ?? getPhonePlaceholder(code)}
      />

      {open ? createPortal(dropdown, document.body) : null}
    </div>
  );
}
