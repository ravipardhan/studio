import Image from 'next/image';
import { Check, TrendingUp, Users, RadioTower, Target, BadgeCheck } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const topReasons = [
    { icon: Check, text: 'Practical Business Training from Scratch' },
    { icon: Users, text: 'One-to-One Mentorship & Guidance' },
    { icon: RadioTower, text: 'Real Business Projects & Launch Support' },
    { icon: BadgeCheck, text: 'Affordable for Every Budget (Start from ₹0 to ₹1 Cr)' },
    { icon: Target, text: 'Lifetime Access to Premium Content & Community' }
];

const coreAreas = [
    'Business Planning & Strategy',
    'Sales & Digital Marketing',
    'Personal Branding',
    'Financial Management',
    'Business Model Design',
    'E-Commerce Basics',
    'Leadership & Communication',
    'Soft Skills & Personality Development'
];

const learningOutcomes = [
    'Discover your passion & niche',
    'Understand how real businesses run',
    'Build a strong entrepreneurial mindset',
    'Craft a step-by-step action plan',
    'Gain high-value, practical skills',
    'Become financially confident & independent'
];

export default function AboutPage() {
    const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'about-hero');

    return (
        <div>
            <section className="relative w-full h-72 bg-primary">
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
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">About Growth Passives LLP</h1>
                    <p className="mt-4 text-lg max-w-3xl">We help you turn passion into profit and profit into smart passive income.</p>
                </div>
            </section>

            <section className="py-16 md:py-24 bg-background">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold font-headline">Why Do People Love Us?</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            We empower future entrepreneurs with India’s Top 5 Business Training Services, carefully designed to build real-world skills and confidence. Whether you’re a student, job-seeker, or aspiring founder, you can learn from anywhere, anytime — and turn ideas into income with Growth Passives.
                        </p>
                    </div>

                    <div className="mt-12 max-w-5xl mx-auto">
                        <Card className="shadow-lg">
                            <CardHeader>
                                <CardTitle className="flex items-center justify-center text-2xl font-headline">
                                    <TrendingUp className="w-7 h-7 mr-2 text-accent" />
                                    Top 5 Reasons People Choose Us
                                 </CardTitle>
                            </CardHeader>
                            <CardContent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {topReasons.map((reason, index) => (
                                    <div key={index} className="flex items-start space-x-3">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1">
                                            <reason.icon className="w-5 h-5 text-primary" />
                                        </div>
                                        <p className="flex-1">{reason.text}</p>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                     <div className="text-center mt-12">
                        <Button asChild size="lg">
                            <Link href="/contact">Connect with Us</Link>
                        </Button>
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24 bg-card">
                 <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                     <div className="space-y-4">
                        <h2 className="text-3xl font-bold font-headline">Who We Are</h2>
                        <p className="text-muted-foreground">
                            Growth Passives LLP is a modern learning platform dedicated to business entrepreneurship education. We offer a structured, step-by-step learning experience designed to help aspiring entrepreneurs understand the core principles of building and growing a business.
                        </p>
                         <p className="text-muted-foreground">
                            Whether you’re a student, a working professional, a homemaker, or someone with a dream to start your own business—our course is built to support your journey from idea to execution.
                        </p>
                    </div>
                     <div>
                        {heroImage &&
                            <Image
                                src={heroImage.imageUrl}
                                alt={heroImage.description}
                                data-ai-hint={heroImage.imageHint}
                                width={600}
                                height={400}
                                className="rounded-lg shadow-xl"
                            />
                        }
                    </div>
                </div>
            </section>
            
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                     <div className="text-center max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold font-headline">What We Offer</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Our flagship program delivers real-world business knowledge that’s easy to understand, highly actionable, and relevant in today’s fast-changing economy. You’ll master 8 core areas:
                        </p>
                    </div>
                    <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {coreAreas.map((area, index) => (
                            <Card key={index} className="p-4 shadow-sm hover:shadow-lg transition-shadow">
                                <p className="font-semibold">{area}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24 bg-primary/5">
                <div className="container mx-auto px-4 max-w-4xl">
                     <div className="text-center">
                         <h2 className="text-3xl font-bold font-headline">
                            <Target className="inline-block w-8 h-8 mr-2 text-primary" />
                             Learn with Purpose
                        </h2>
                         <p className="mt-4 text-lg text-muted-foreground">
                            We don’t teach just theories—we prepare you for real success in business and freelancing.
                        </p>
                     </div>
                     <ul className="mt-10 space-y-4 max-w-2xl mx-auto">
                        {learningOutcomes.map((item, index) => (
                            <li key={index} className="flex items-center text-lg">
                                <Check className="w-6 h-6 text-green-500 mr-4 flex-shrink-0" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
}
