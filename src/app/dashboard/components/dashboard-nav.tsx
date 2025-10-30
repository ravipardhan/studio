'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { User, BookCopy, Package, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/dashboard', label: 'Profile', icon: User },
  { href: '/dashboard/my-courses', label: 'My Courses', icon: BookCopy },
  { href: '/dashboard/orders', label: 'Order History', icon: Package },
];

export default function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col space-y-2">
      {navItems.map((item) => (
        <Button
          key={item.href}
          asChild
          variant={pathname === item.href ? 'default' : 'ghost'}
          className="justify-start"
        >
          <Link href={item.href}>
            <item.icon className="mr-2 h-4 w-4" />
            {item.label}
          </Link>
        </Button>
      ))}
       <Button
          asChild
          variant='ghost'
          className="justify-start"
        >
          <Link href="/">
            <LogOut className="mr-2 h-4 w-4" />
            Log Out
          </Link>
        </Button>
    </nav>
  );
}
