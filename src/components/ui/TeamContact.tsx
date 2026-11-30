import Image from "next/image";
import Button from "@/components/ui/Button";
import { owner } from "@/data/owner";
import { photos } from "@/data/photos";
import { siteConfig } from "@/data/site";

interface TeamContactProps {
  topic: string;
  className?: string;
}

export default function TeamContact({ topic, className = "" }: TeamContactProps) {
  return (
    <div
      className={`grid overflow-hidden rounded-panel bg-white shadow-deep ring-1 ring-line lg:grid-cols-[1.05fr_1fr] ${className}`}
    >
      <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]">
        <Image
          src={photos.teamGroup.src}
          alt={photos.teamGroup.alt}
          fill
          sizes="(min-width: 1024px) 40rem, 100vw"
          className="object-cover"
          style={{ objectPosition: "center 30%" }}
        />
      </div>
      <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
          <span aria-hidden="true" className="brand-tick text-brand-400" />
          Persönlicher Kontakt
        </p>
        <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-pretty text-brand-900 sm:text-3xl">
          Ihr Ansprechpartner für {topic}
        </h2>
        <p className="mt-5 text-base leading-relaxed text-ink-soft">
          {owner.name} führt Glanzwerk und beantwortet Ihre Anfrage selbst. Er sieht sich Ihr Objekt
          vor Ort an und bleibt Ihr Ansprechpartner, solange unser Team bei Ihnen reinigt.
        </p>
        {owner.photo && (
          <div className="mt-7 flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-brand-100">
              <Image
                src={owner.photo}
                alt={owner.photoAlt}
                fill
                sizes="4rem"
                className="object-cover"
                style={{ objectPosition: "center 20%" }}
              />
            </div>
            <div>
              <p className="font-display text-lg font-medium text-brand-900">{owner.name}</p>
              <p className="text-sm text-ink-soft">
                {owner.role} · Antwort {owner.responseTime} {owner.responseTimeQualifier}
              </p>
            </div>
          </div>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <Button href="/kontakt">Angebot erhalten</Button>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-500 hover:text-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          >
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
