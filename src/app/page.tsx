import { BookOpen, Building2, GraduationCap, Mail, ScrollText } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PublicationCard } from "@/components/PublicationCard";
import { Section } from "@/components/Section";
import { profile } from "@/data/profile";

const navItems = [
  { id: "biography", label: "Biography" },
  { id: "research", label: "Research" },
  { id: "museum", label: "Muzeul Universitatii" },
  { id: "publications", label: "Publications" },
  { id: "teaching", label: "Teaching" },
  { id: "contact", label: "Contact" },
];

export default function Home() {
  const groupedPublications = {
    books: profile.publications.filter((item) => item.type === "Book"),
    articles: profile.publications.filter((item) => item.type === "Article"),
    conferences: profile.publications.filter((item) => item.type === "Conference"),
  };

  return (
    <div className="bg-white">
      <Navbar items={navItems} />
      <main>
        <Hero
          name={profile.name}
          role={profile.role}
          affiliation={profile.affiliation}
          specialization={profile.specialization}
          museumRole={profile.museumRole}
          email={profile.email}
          office={profile.office}
        />

        <Section
          id="biography"
          title="Biography"
          subtitle="Academic trajectory and professional profile"
        >
          <div className="space-y-4 text-slate-700">
            {profile.biography.map((paragraph) => (
              <p key={paragraph} className="leading-8">
                {paragraph}
              </p>
            ))}
          </div>
        </Section>

        <Section
          id="research"
          title="Research"
          subtitle="Bronze Age archaeology and heritage-centered methodologies"
        >
          <ul className="grid gap-4 md:grid-cols-2">
            {profile.researchFocus.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-lg border border-[var(--border)] p-4 text-slate-700"
              >
                <BookOpen className="mt-1 h-4 w-4 shrink-0 text-[#002147]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="museum"
          title={profile.museum.title}
          subtitle="Institutional leadership and public-facing heritage engagement"
        >
          <div className="rounded-lg border border-[var(--border)] p-6">
            <div className="flex items-center gap-2 text-[#002147]">
              <Building2 className="h-5 w-5" />
              <p className="text-lg font-medium">{profile.museumRole}</p>
            </div>
            <p className="mt-4 max-w-3xl leading-8 text-slate-700">{profile.museum.description}</p>
            <a
              href={profile.museum.link}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#002147] hover:underline"
            >
              Visit museum page
              <ScrollText className="h-4 w-4" />
            </a>
          </div>
        </Section>

        <Section
          id="publications"
          title="Publications"
          subtitle="Selected works; complete list available in the official CV and research profiles"
        >
          <div className="space-y-10">
            <div className="space-y-4">
              <h3 className="text-2xl text-[#002147]">Books</h3>
              {groupedPublications.books.length === 0 ? (
                <p className="text-slate-600">Book entries will be added here.</p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {groupedPublications.books.map((publication) => (
                    <PublicationCard key={publication.title} publication={publication} />
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl text-[#002147]">Articles</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {groupedPublications.articles.map((publication) => (
                  <PublicationCard key={publication.title} publication={publication} />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl text-[#002147]">Conferences</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {groupedPublications.conferences.map((publication) => (
                  <PublicationCard key={publication.title} publication={publication} />
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="teaching"
          title="Students and Teaching"
          subtitle="Course portfolio and student support materials"
        >
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-xl text-[#002147]">
                <GraduationCap className="h-5 w-5" />
                Courses
              </h3>
              <ul className="space-y-3 text-slate-700">
                {profile.courses.map((course) => (
                  <li key={course} className="rounded-lg border border-[var(--border)] p-3">
                    {course}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-xl text-[#002147]">Student Resources</h3>
              <ul className="space-y-3 text-slate-700">
                {profile.studentResources.map((resource) => (
                  <li key={resource} className="rounded-lg border border-dashed border-[var(--border)] p-3">
                    {resource}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="contact" title="Contact" subtitle="Academic and professional communication channels">
          <div className="grid gap-5 text-slate-700 md:grid-cols-2">
            <div className="rounded-lg border border-[var(--border)] p-5">
              <p className="text-sm uppercase tracking-wide text-slate-500">Email</p>
              <a href={`mailto:${profile.email}`} className="mt-2 inline-flex items-center gap-2 text-[#002147] hover:underline">
                <Mail className="h-4 w-4" />
                {profile.email}
              </a>
              <p className="mt-4 text-sm uppercase tracking-wide text-slate-500">Office</p>
              <p className="mt-1">{profile.office}</p>
            </div>
            <div className="rounded-lg border border-[var(--border)] p-5">
              <p className="text-sm uppercase tracking-wide text-slate-500">Academic Profiles</p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a className="text-[#002147] hover:underline" href={profile.orcid} target="_blank" rel="noreferrer">
                    ORCID
                  </a>
                </li>
                <li>
                  <a className="text-[#002147] hover:underline" href={profile.researchGate} target="_blank" rel="noreferrer">
                    ResearchGate
                  </a>
                </li>
                <li>
                  <a className="text-[#002147] hover:underline" href={profile.scholar} target="_blank" rel="noreferrer">
                    Google Scholar
                  </a>
                </li>
                <li>
                  <a className="text-[#002147] hover:underline" href={profile.academia} target="_blank" rel="noreferrer">
                    Academia.edu
                  </a>
                </li>
                <li>
                  <a className="text-[#002147] hover:underline" href={profile.cvLink} target="_blank" rel="noreferrer">
                    Official CV (PDF)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Section>
      </main>
      <Footer name={profile.name} />
    </div>
  );
}
