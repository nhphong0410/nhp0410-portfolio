import Link from 'next/link';
import { profile } from '@/data/profile';
import { PalettePicker } from './pallete-picker';

const links = [
  { href: '/', label: 'Giới thiệu' },
  { href: '/experiences', label: 'Kinh nghiệm' },
  { href: '/skills', label: 'Kỹ năng' },
  { href: '/projects', label: 'Dự án' },
];

export function Header() {
  return (
    <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 pt-6 md:px-14 md:pt-10">
      <Link href="/" className="flex items-center gap-2 font-bold">
        <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
        {profile.name}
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
      <PalettePicker />
    </header>
  );
}
