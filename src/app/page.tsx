// src/app/page.tsx
type Project = {
  title: string;
  blurb: string;
  stack: string[];
  code: string;
};

const PROFILE = {
  name: "Siddharth Bandaru",
  title: "Computer Science @ University of Florida",
  tagline: "Building AI/ML systems, full-stack apps, and clean developer tools.",
  email: "siddharthbandaru9@gmail.com",
  phone: "+1 904 404 6652",
  github: "https://github.com/dinopapaya",
  linkedin: "https://www.linkedin.com/in/siddharth-bandaru-676048321/",
  resumeUrl: "/Siddharth_Bandaru_Resume.pdf",
};

const PROJECTS: Project[] = [
  {
    title: "JobFit — Resume ↔ JD Matcher",
    blurb:
      "Embedding-powered matcher that scores resume ↔ job description alignment and surfaces skill gaps.",
    stack: ["Python", "FastAPI", "Transformers", "FAISS/pgvector", "React"],
  code: "https://github.com/dinopapaya/jobfit",
  },
  {
    title: "Minesweeper (C++)",
    blurb:
      "Classic CLI Minesweeper with flood-fill reveal, win detection, and leaderboard.",
    stack: ["C++14"],
    code: "https://github.com/dinopapaya/minesweeper",
  },
];

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border px-2 py-1 text-[11px] leading-none">
      {children}
    </span>
  );
}

function ButtonLink({
  href,
  children,
  variant = "outline",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "outline" | "solid";
}) {
  const base =
    "inline-block rounded-xl px-4 py-2 text-sm transition";
  const styles =
    variant === "solid"
      ? "bg-gray-900 text-white hover:opacity-90"
      : "border hover:bg-gray-100";
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`${base} ${styles}`}>
      {children}
    </a>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-900">
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-16 pb-10 text-center">
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight">
          {PROFILE.name}
        </h1>
        <p className="mt-3 text-xl font-medium">{PROFILE.title}</p>
        <p className="mx-auto mt-3 max-w-2xl text-gray-700">{PROFILE.tagline}</p>

        <div className="mt-4 text-base text-gray-700">
          <div className="mx-auto flex max-w-md items-center justify-center gap-8 text-left sm:max-w-xl">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-500">Email:</span>
              <a className="underline text-sm text-gray-700" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-500">Phone:</span>
              <a className="underline text-sm text-gray-700" href={`tel:${PROFILE.phone}`}>{PROFILE.phone}</a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <ButtonLink href={PROFILE.github}>
            <span className="text-base">GitHub</span>
          </ButtonLink>
          <ButtonLink href={PROFILE.linkedin}>
            <span className="text-base">LinkedIn</span>
          </ButtonLink>
          <ButtonLink href={PROFILE.resumeUrl} variant="solid">
            <span className="text-base">Resume</span>
          </ButtonLink>
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="mb-6 text-2xl font-bold">Featured Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className="rounded-2xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{p.blurb}</p>
                </div>
                <a
                  href={p.code}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 text-sm underline"
                >
                  Code
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} {PROFILE.name}
      </footer>
    </main>
  );
}
