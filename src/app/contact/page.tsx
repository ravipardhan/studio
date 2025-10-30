'use client';

import Image from 'next/image';
import { useActionState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { submitContactForm, type ContactFormState } from '@/lib/actions';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import placeholderImages from '@/lib/placeholder-images.json';

function SubmitButton() {
  const [isPending, startTransition] = useTransition();
  return (
    <Button type="submit" className="w-full" disabled={isPending}>
      {isPending ? 'Sending...' : 'Send Message'}
    </Button>
  );
}

export default function ContactPage() {
  const initialState: ContactFormState = { message: '', success: false };
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? 'Success!' : 'Error',
        description: state.message,
        variant: state.success ? 'default' : 'destructive',
      });
    }
  }, [state, toast]);
  
  const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'contact-hero');

  return (
    <div>
       <section className="relative w-full h-64 bg-primary">
          {heroImage && 
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                layout="fill"
                objectFit="cover"
                className="opacity-20"
              />
          }
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-primary-foreground">
          <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Contact Us</h1>
          <p className="mt-4 text-lg">We&apos;d love to hear from you. Get in touch with us.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:px-6 md:py-20">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold font-headline mb-6">Get in Touch</h2>
            <form action={formAction}>
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" placeholder="Your Name" />
                    {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name.join(', ')}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="you@example.com" />
                     {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email.join(', ')}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" placeholder="Question about a course" />
                  {state.errors?.subject && <p className="text-sm text-destructive">{state.errors.subject.join(', ')}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" placeholder="Your message..." rows={5} />
                  {state.errors?.message && <p className="text-sm text-destructive">{state.errors.message.join(', ')}</p>}
                </div>
                <SubmitButton />
              </div>
            </form>
          </div>

          <div className="space-y-8">
             <h2 className="text-3xl font-bold font-headline">Contact Information</h2>
             <p className="text-muted-foreground">
                Have questions? We&apos;re here to help. Reach out to us via phone, email, or visit our office.
            </p>
            <div className="space-y-4">
                <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Email</h3>
                        <p className="text-muted-foreground">Our support team is available 24/7.</p>
                        <a href="mailto:support@coursecraft.com" className="text-primary hover:underline">support@coursecraft.com</a>
                    </div>
                </div>
                <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Phone</h3>
                        <p className="text-muted-foreground">Our team is available from 9am to 5pm, Mon-Fri.</p>
                        <a href="tel:+1234567890" className="text-primary hover:underline">+1 (234) 567-890</a>
                    </div>
                </div>
                 <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Office</h3>
                        <p className="text-muted-foreground">Come say hello at our headquarters.</p>
                        <p className="text-primary">123 Business Rd, Suite 100, Entrepreneur City, 12345</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
