'use client';
import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { menuItems } from '@/app/lib/navigation';

export default function AppHeader() {
  const pathname = usePathname();
  const currentItem = menuItems.find(
    (item) =>
      item.href === pathname || (pathname.startsWith(item.href) && item.href !== '/')
  );

  const title = currentItem ? currentItem.label : 'Health Assistant';

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-white/50 backdrop-blur-sm px-4 sm:h-16 sm:px-6 dark:bg-slate-900/50">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-lg font-semibold md:text-xl">{title}</h1>
    </header>
  );
}
