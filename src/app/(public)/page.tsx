import { getProfile, getStats } from '@/lib/queries';

export default async function Home() {
  const [profile, stats] = await Promise.all([getProfile(), getStats()]);

  if (!profile) {
    return <main className="p-10">Chưa có dữ liệu. Chạy seed trước.</main>;
  }

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-12 px-4 py-10 md:px-14 md:py-16">
      <section className="flex flex-col gap-4">
        <p className="text-base font-semibold text-cyan-400">
          Xin chào, tôi là
        </p>
        <h1 className="text-4xl font-extrabold md:text-6xl">
          {profile.fullNameVi}
        </h1>
        <p className="text-lg text-neutral-400">{profile.titleVi}</p>
        <p className="max-w-xl text-base leading-relaxed">{profile.introVi}</p>
      </section>

      <section className="grid grid-cols-2 gap-4 md:gap-5">
        {stats.map((s) => (
          <div
            key={s.id}
            className="rounded-xl border border-neutral-800 bg-neutral-900 p-5 md:p-6"
          >
            <div className="text-3xl font-extrabold text-fuchsia-400 md:text-4xl">
              {s.valueVi}
            </div>
            <div className="mt-1 text-sm text-neutral-400">{s.labelVi}</div>
          </div>
        ))}
      </section>
    </main>
  );
}
