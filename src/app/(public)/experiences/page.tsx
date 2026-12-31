import { experiences } from '@/data/experiences';
// import { getExperiences } from '@/lib/queries';

export default function ExperiencePage() {
  // const experiences = await getExperiences();

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-10 md:px-14 md:py-16">
      <h1 className="text-3xl font-extrabold md:text-5xl">
        Kinh nghiệm làm việc
      </h1>

      <section className="relative flex flex-col gap-8">
        <div className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-cyan-400/40 md:left-[189px]" />

        {experiences.map((exp) => (
          <div
            key={exp.role}
            className="grid grid-cols-1 gap-2 md:grid-cols-[180px_1fr] md:gap-8"
          >
            <div className="pl-7 text-sm font-semibold text-cyan-400 md:pl-0 md:pt-1">
              {exp.period}
            </div>

            <div className="relative ml-7 flex flex-col gap-2 rounded-xl border border-neutral-800 bg-neutral-900 p-5 md:ml-0 md:p-6">
              <span className="absolute -left-[22px] top-5 h-3 w-3 rounded-full bg-cyan-400 md:-left-7 md:top-6" />
              <h2 className="text-lg font-bold md:text-xl">{exp.role}</h2>
              <p className="text-sm font-medium text-fuchsia-400">
                {exp.company}
              </p>
              <ul className="mt-1 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
