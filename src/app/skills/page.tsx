import { skillGroups } from '@/data/skills';
// import { getSkillGroups } from '@/lib/queries';

export default function SkillsPage() {
  // const groups = await getSkillGroups();

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-10 md:px-14 md:py-16">
      <h1 className="text-3xl font-extrabold md:text-5xl">Kỹ năng</h1>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {skillGroups.map((group) => (
          <div
            key={group.name}
            className="flex flex-col gap-4 rounded-2xl border border-neutral-800 bg-neutral-900 p-5 md:p-7"
          >
            <h2 className={`text-lg font-bold ${group.color}`}>{group.name}</h2>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-neutral-700 px-3.5 py-1.5 text-sm transition-colors hover:border-fuchsia-400 hover:text-fuchsia-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
