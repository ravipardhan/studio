'use client';

import Image from 'next/image';
import { Mail, Phone, MapPin, Handshake } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';

export default function ContactPage() {
  const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'contact-hero');

  return (
    <div>
      <section className="relative w-full h-64 bg-primary">
        {heroImage && 
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            objectFit="cover"
            className="opacity-20"
          />
        }
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-primary-foreground">
          <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Contact Us</h1>
          <p className="mt-4 text-lg max-w-2xl">We’re here to help you take the first step toward your business journey.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:px-6 md:py-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-lg text-muted-foreground mb-12">
            Whether you have questions about our course, need guidance choosing the right program, or want to collaborate — we’d love to hear from you.
          </p>

          <div className="space-y-8">
            <h2 className="text-3xl font-bold font-headline text-center">📬 Get in Touch</h2>
            <div className="grid md:grid-cols-2 gap-8">

              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Email Us</h3>
                  <a href="mailto:support@growthpassives.com" className="text-primary hover:underline">support@growthpassives.com</a>
                  <p className="text-muted-foreground text-sm">(We respond within 24 hours)</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Call or WhatsApp</h3>
                  <a href="tel:+91971182969" className="text-primary hover:underline">+91-97118 2969</a>
                  <p className="text-muted-foreground text-sm">(Available Mon–Sat | 10 AM – 7 PM)</p>
                </div>
              </div>
            </div>

             <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold">Office Address</h3>
                    <p className="text-muted-foreground">
                        Growth Passives<br/>
                        Office no 6, Pusta Road, Near By DAV school, Greater Noida 201306
                    </p>
                </div>
            </div>
            
            <div className="border-t pt-8 mt-8">
                 <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Handshake className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Partnership or Media Enquiries?</h3>
                        <p className="text-muted-foreground">
                            If you’re interested in partnerships, guest speaking, or media collaborations, please write to us directly at:
                        </p>
                         <a href="mailto:collab@growthpassives.com" className="text-primary hover:underline">collab@growthpassives.com</a>
                    </div>
                </div>
            </div>
          </div>

          <div className="text-center mt-16">
            <h3 className="text-2xl font-bold font-headline">💡 Let’s Build Something Great Together</h3>
            <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
                At Growth Passives, we believe every aspiring entrepreneur deserves a strong foundation. Connect with us — let’s turn your ideas into action.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
