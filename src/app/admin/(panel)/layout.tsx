import { Suspense } from 'react';
import { getAdminSession } from '@/lib/auth/admin';

async function AdminGate({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();

  if (!session) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <p className="text-neutral-300">
          Bạn không có quyền truy cập trang này.
        </p>
        <a
          href="/admin/login"
          className="mt-4 inline-block text-cyan-400 underline"
        >
          Đăng nhập lại
        </a>
      </div>
    );
  }

  return <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>;
}

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-neutral-400">Đang kiểm tra quyền...</div>
      }
    >
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}
