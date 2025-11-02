
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Button } from '../ui/button';
import Logo from '@/components/logo';

export default function Footer() {
  return (
    <footer className="bg-card text-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-2">
                    <Logo />
                </div>
                <p className="max-w-md mt-4 text-sm text-muted-foreground">
                    Empowering the next generation of entrepreneurs with top-tier business courses.
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                    <strong>Office Address:</strong><br/>
                    🏢 Growth Passives<br/>
                    Office no 6, Pusta Road, Near By DAV school, Greater Noida 201306
                </p>
            </div>
             <div>
                <h3 className="font-bold font-headline">Quick Links</h3>
                <nav className="flex flex-col mt-4 space-y-2 text-sm text-muted-foreground">
                    <Link href="/" className="hover:text-primary">Home</Link>
                    <Link href="/courses" className="hover:text-primary">Courses</Link>
                    <Link href="/faq" className="hover:text-primary">FAQ</Link>
                    <Link href="/about" className="hover:text-primary">About Us</Link>
                    <Link href="/contact" className="hover:text-primary">Contact Us</Link>
                </nav>
             </div>
             <div>
                <h3 className="font-bold font-headline">Legal</h3>
                <nav className="flex flex-col mt-4 space-y-2 text-sm text-muted-foreground">
                    <Link href="/terms-and-conditions" className="hover:text-primary">Terms & Conditions</Link>
                    <Link href="/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
                    <Link href="/refund-policy" className="hover:text-primary">Refund Policy</Link>
                </nav>
             </div>
        </div>
        <hr className="my-8" />
        <div className="flex flex-col items-center sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">Copyright © {new Date().getFullYear()} growthpassivesllp. All Rights Reserved.</p>
          <div className="flex mt-4 sm:mt-0 space-x-2">
            <Button asChild size="icon" variant="ghost" className="text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                <Link href="#">
                    <Facebook />
                    <span className="sr-only">Facebook</span>
                </Link>
            </Button>
            <Button asChild size="icon" variant="ghost" className="text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                <Link href="#">
                    <Twitter />
                    <span className="sr-only">Twitter</span>
                </Link>
            </Button>
            <Button asChild size="icon" variant="ghost" className="text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                <Link href="#">
                    <Youtube />
                    <span className="sr-only">Youtube</span>
                </Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
