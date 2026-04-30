import { ExternalLink } from "lucide-react";
import { Publication } from "@/data/profile";

type PublicationCardProps = {
  publication: Publication;
};

export function PublicationCard({ publication }: PublicationCardProps) {
  return (
    <article className="h-full rounded-lg border border-[var(--border)] bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded border border-[var(--border)] px-2 py-1 text-xs uppercase tracking-wide text-slate-600">
          {publication.type}
        </span>
        <span className="text-sm text-slate-500">{publication.year}</span>
      </div>
      <h3 className="text-xl font-semibold leading-snug text-[#002147]">{publication.title}</h3>
      <p className="mt-3 text-sm text-slate-700">{publication.authors}</p>
      <p className="mt-1 text-sm text-slate-600">{publication.venue}</p>
      {publication.link ? (
        <a
          href={publication.link}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#002147] hover:underline"
        >
          View publication
          <ExternalLink className="h-4 w-4" />
        </a>
      ) : null}
    </article>
  );
}
