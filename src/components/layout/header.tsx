
'use client';

import Link from 'next/link';
import { Menu, ShoppingCart, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { useCart } from '@/context/cart-provider';
import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/courses', label: 'Courses' },
  { href: '/about', label: 'About Us' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/ai-recommender', label: 'AI Recommender' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const { cart } = useCart();
  const [isMenuOpen, setMenuOpen] = useState(false);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        {/* Mobile Menu Trigger */}
        <div className="flex items-center md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>
                    <Link href="/" onClick={() => setMenuOpen(false)}>
                      <Logo />
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col space-y-4 mt-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-lg"
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                   <hr/>
                   <Link href="/dashboard" className="text-lg" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                </div>
              </SheetContent>
            </Sheet>
        </div>
        
        {/* Desktop Logo */}
        <div className="hidden md:flex">
          <Link href="/">
            <Logo />
          </Link>
        </div>

        {/* Centered Desktop Navigation */}
        <nav className="hidden md:flex flex-1 justify-center items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-primary text-foreground/60"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        
        {/* Mobile Logo (center) */}
        <div className="md:hidden">
            <Link href="/">
                <Logo />
            </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
            <Button asChild variant="ghost" size="icon" className="relative">
                <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                    {totalItems}
                    </span>
                )}
                <span className="sr-only">Shopping Cart</span>
                </Link>
            </Button>
            <div className="hidden sm:flex items-center space-x-2">
                <Button variant="ghost" asChild>
                    <Link href="/login">Log In</Link>
                </Button>
                <Button asChild>
                    <Link href="/signup">Sign Up</Link>
                </Button>
            </div>
            <div className="sm:hidden">
                 <Button asChild size="sm">
                    <Link href="/signup">Sign Up</Link>
                </Button>
            </div>
        </div>
      </div>
    </header>
  );
}
