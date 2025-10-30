import Link from 'next/link';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import Logo from '@/components/logo';

export default function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center text-center">
          <Logo />
          <p className="max-w-md mx-auto mt-4 text-sm text-muted-foreground">
            Empowering the next generation of entrepreneurs with top-tier business courses.
          </p>
          <div className="flex justify-center mt-6 space-x-4">
            <Link href="#" className="text-muted-foreground hover:text-primary">
              <Facebook />
              <span className="sr-only">Facebook</span>
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary">
              <Twitter />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary">
              <Instagram />
              <span className="sr-only">Instagram</span>
            </Link>
          </div>
        </div>
        <hr className="my-6 border-border" />
        <div className="flex flex-col items-center sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} CourseCraft. All Rights Reserved.</p>
          <div className="flex mt-3 -mx-2 sm:mt-0">
            <Link href="#" className="mx-2 text-sm text-muted-foreground hover:text-primary">
              Terms of Service
            </Link>
            <Link href="#" className="mx-2 text-sm text-muted-foreground hover:text-primary">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
