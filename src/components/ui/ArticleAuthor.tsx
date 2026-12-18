import Image from "next/image";
import Link from "next/link";
import { owner } from "@/data/owner";

export function formatGermanDate(iso: string) {
  return new Date(iso).toLocaleDateString("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

interface BylineProps {
  publishedOn: string;
  updatedOn?: string;
  className?: string;
}

function OwnerPortrait({ size, sizes }: { size: string; sizes: string }) {
  if (!owner.photo) return null;
  return (
    <div className={`relative ${size} shrink-0 overflow-hidden rounded-full ring-2 ring-brand-100`}>
      <Image
        src={owner.photo}
        alt={owner.photoAlt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: "center 20%" }}
      />
    </div>
  );
}

export function AuthorByline({ publishedOn, updatedOn, className = "" }: BylineProps) {
  const date = updatedOn ?? publishedOn;
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <OwnerPortrait size="h-14 w-14" sizes="3.5rem" />
      <div className="text-sm leading-snug">
        <p className="text-ink-soft">
          Von{" "}
          <Link
            href="/ueber-uns"
            className="font-semibold text-brand-900 hover:text-brand-500 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          >
            {owner.name}
          </Link>
          , {owner.role} von Glanzwerk
        </p>
        <p className="mt-0.5 text-ink-soft">
          {updatedOn ? "Aktualisiert am" : "Veröffentlicht am"}{" "}
          <time dateTime={date}>{formatGermanDate(date)}</time>
        </p>
      </div>
    </div>
  );
}

export function AuthorBox({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label={`Über den Autor ${owner.name}`}
      className={`flex flex-col gap-6 rounded-card border border-line bg-white p-6 shadow-raise sm:flex-row sm:items-start sm:p-8 ${className}`}
    >
      <OwnerPortrait size="h-24 w-24" sizes="6rem" />
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Über den Autor</p>
        <p className="mt-2 font-display text-xl font-medium text-brand-900">{owner.name}</p>
        <p className="text-sm text-ink-soft">{owner.role}, Glanzwerk Reinigungsservice Berlin</p>
        <p className="mt-4 text-base leading-relaxed text-ink-soft">{owner.bio.join(" ")}</p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          <Link
            href="/ueber-uns"
            className="text-brand-500 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          >
            Mehr über Glanzwerk
          </Link>
          <Link
            href="/kontakt"
            className="text-brand-500 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          >
            {owner.name} direkt fragen
          </Link>
        </div>
      </div>
    </aside>
  );
}
