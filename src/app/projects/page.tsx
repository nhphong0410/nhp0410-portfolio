import { projects } from '@/data/projects';
// import { getProjects } from '@/lib/queries';

export default function ProjectsPage() {
  // const projects = await getProjects();

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-10 md:px-14 md:py-16">
      <h1 className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-3xl font-extrabold text-transparent md:text-5xl">
        Dự án đã tham gia
      </h1>

      <section className="flex flex-col">
        {projects.map((p) => (
          <div
            key={p.name}
            className="grid grid-cols-1 gap-3 border-b border-neutral-800 py-6 transition-transform hover:translate-x-1.5 md:grid-cols-[260px_1fr] md:gap-8 md:py-7"
          >
            <div className="flex flex-col gap-1.5">
              <h2 className="text-lg font-bold md:text-xl">{p.name}</h2>
              <p className="text-sm font-medium text-fuchsia-400">
                {p.role} · {p.company}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-sm leading-relaxed md:text-[15px]">
                {p.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 px-2.5 py-0.5 text-xs text-neutral-400"
                  >
                    <span className="inline-block h-2.5 w-2.5 bg-current [mask:url('/icons/default.svg')_center/contain_no-repeat]" />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
