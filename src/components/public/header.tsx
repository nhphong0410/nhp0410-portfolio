import Link from 'next/link';
import { getProfile } from '@/lib/queries';
import { PUBLIC_ROUTES } from '@/constants/route';

const links = [
  { href: PUBLIC_ROUTES.HOME, label: 'Giới thiệu' },
  { href: PUBLIC_ROUTES.EXPERIENCES, label: 'Kinh nghiệm' },
  { href: PUBLIC_ROUTES.PROJECTS, label: 'Dự án' },
  { href: PUBLIC_ROUTES.SKILLS, label: 'Kỹ năng' },
];

export async function Header() {
  const profile = await getProfile();

  return (
    <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 pt-6 md:px-14 md:pt-10">
      <Link href="/" className="flex items-center gap-2 font-bold">
        <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
        {profile?.fullNameVi ?? ''}
      </Link>

      <nav className="order-3 flex w-full gap-5 overflow-x-auto text-sm font-medium md:order-none md:w-auto md:gap-7 md:text-base">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="whitespace-nowrap hover:text-cyan-400"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
