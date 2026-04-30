import { Landmark, Mail, MapPin } from "lucide-react";

type HeroProps = {
  name: string;
  role: string;
  affiliation: string;
  specialization: string;
  museumRole: string;
  email: string;
  office: string;
};

export function Hero({
  name,
  role,
  affiliation,
  specialization,
  museumRole,
  email,
  office,
}: HeroProps) {
  return (
    <section id="hero" className="border-b border-[var(--border)] py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1.2fr_2fr]">
        <div className="mx-auto flex h-72 w-56 items-center justify-center border border-[var(--border)] bg-slate-100 text-center text-slate-500">
          Professional Photo Placeholder
        </div>
        <div className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
              Alexandru Ioan Cuza University of Iasi
            </p>
            <h1 className="mt-2 text-4xl font-semibold leading-tight text-[#002147] md:text-5xl">
              {name}
            </h1>
            <p className="mt-4 text-xl text-slate-700">{role}</p>
            <p className="mt-2 text-slate-600">{affiliation}</p>
          </div>
          <p className="max-w-3xl text-lg text-slate-700">{specialization}</p>
          <div className="grid gap-3 text-sm text-slate-700">
            <div className="flex items-center gap-2">
              <Landmark className="h-4 w-4 text-[#002147]" />
              <span>{museumRole}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#002147]" />
              <a className="hover:text-[#002147]" href={`mailto:${email}`}>
                {email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#002147]" />
              <span>{office}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
