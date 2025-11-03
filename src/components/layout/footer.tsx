
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Button } from '../ui/button';
import Logo from '@/components/logo';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-3">
                        <div className="bg-primary-foreground text-primary p-2 rounded-lg">
                           <Logo />
                        </div>
                    </div>
                </div>
                <p className="max-w-md mt-4 text-sm text-primary-foreground/80">
                    Empowering the next generation of entrepreneurs with top-tier business courses.
                </p>
                <p className="mt-4 text-sm text-primary-foreground/80">
                    <strong>Office Address:</strong><br/>
                    🏢 Growth Passives<br/>
                    Office no 6, Pusta Road, Near By DAV school, Greater Noida 201306
                </p>
            </div>
             <div>
                <h3 className="font-bold font-headline">Quick Links</h3>
                <nav className="flex flex-col mt-4 space-y-2 text-sm text-primary-foreground/80">
                    <Link href="/" className="hover:text-primary-foreground">Home</Link>
                    <Link href="/courses" className="hover:text-primary-foreground">Courses</Link>
                    <Link href="/faq" className="hover:text-primary-foreground">FAQ</Link>
                    <Link href="/about" className="hover:text-primary-foreground">About Us</Link>
                    <Link href="/contact" className="hover:text-primary-foreground">Contact Us</Link>
                </nav>
             </div>
             <div>
                <h3 className="font-bold font-headline">Legal</h3>
                <nav className="flex flex-col mt-4 space-y-2 text-sm text-primary-foreground/80">
                    <Link href="/terms-and-conditions" className="hover:text-primary-foreground">Terms & Conditions</Link>
                    <Link href="/privacy-policy" className="hover:text-primary-foreground">Privacy Policy</Link>
                    <Link href="/refund-policy" className="hover:text-primary-foreground">Refund Policy</Link>
                </nav>
             </div>
        </div>
        <hr className="my-8 border-primary-foreground/30" />
        <div className="flex flex-col items-center sm:flex-row sm:justify-between">
          <p className="text-sm text-primary-foreground/80">Copyright © {new Date().getFullYear()} growthpassivesllp. All Rights Reserved.</p>
          <div className="flex mt-4 sm:mt-0 space-x-2">
            <Button asChild size="icon" variant="ghost" className="text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link href="#">
                    <Facebook />
                    <span className="sr-only">Facebook</span>
                </Link>
            </Button>
            <Button asChild size="icon" variant="ghost" className="text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link href="#">
                    <Twitter />
                    <span className="sr-only">Twitter</span>
                </Link>
            </Button>
            <Button asChild size="icon" variant="ghost" className="text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground">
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
