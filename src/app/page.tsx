import { profile } from '@/data/profile';

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-12 px-4 py-10 md:px-14 md:py-16">
      <section className="flex flex-col gap-4">
        <p className="text-base font-semibold text-cyan-400">
          Xin chào, tôi là
        </p>
        <h1 className="text-4xl font-extrabold md:text-6xl">{profile.name}</h1>
        <p className="text-lg text-neutral-400">{profile.title}</p>
        <p className="max-w-xl text-base leading-relaxed">{profile.intro}</p>
      </section>

      <section className="grid grid-cols-2 gap-4 md:gap-5">
        {profile.stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-neutral-800 bg-neutral-900 p-5 md:p-6"
          >
            <div className="text-3xl font-extrabold text-fuchsia-400 md:text-4xl">
              {s.value}
            </div>
            <div className="mt-1 text-sm text-neutral-400">{s.label}</div>
          </div>
        ))}
      </section>
    </main>
  );
}
