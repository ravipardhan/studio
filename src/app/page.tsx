import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Star, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import CourseCard from '@/components/course-card';
import { courses, testimonials } from '@/lib/data';
import placeholderImages from '@/lib/placeholder-images.json';
import CourseRecommender from '@/components/ai/course-recommender';

export default function Home() {
  const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'hero');
  const featuredCourses = courses.slice(0, 3);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative w-full py-20 md:py-32 lg:py-40">
        <div className="container px-4 md:px-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-6 z-10">
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
              Craft Your Entrepreneurial Future
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              Unlock your potential with expert-led courses in business and entrepreneurship. Start your journey with CourseCraft today.
            </p>
            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                <Link href="/courses">
                  Browse Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#recommendations">
                  Get a Recommendation
                </Link>
              </Button>
            </div>
          </div>
        </div>
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover z-0"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/50 to-transparent z-0"></div>
      </section>

      <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-card">
        <div className="container px-4 md:px-6">
          <div className="grid items-center gap-6 lg:grid-cols-3 lg:gap-12">
            <div className="flex flex-col justify-center items-center text-center space-y-4">
              <div className="rounded-full bg-primary/10 p-4 text-primary">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold font-headline">Expert-Led Courses</h3>
              <p className="text-muted-foreground">Learn from seasoned industry professionals and successful entrepreneurs.</p>
            </div>
            <div className="flex flex-col justify-center items-center text-center space-y-4">
              <div className="rounded-full bg-primary/10 p-4 text-primary">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold font-headline">Practical Skills</h3>
              <p className="text-muted-foreground">Gain actionable insights and skills you can apply to your business immediately.</p>
            </div>
            <div className="flex flex-col justify-center items-center text-center space-y-4">
              <div className="rounded-full bg-primary/10 p-4 text-primary">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold font-headline">Community Access</h3>
              <p className="text-muted-foreground">Connect with a network of like-minded peers and mentors.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-courses" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Featured Courses</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore our most popular courses designed to accelerate your entrepreneurial journey.
            </p>
          </div>
          <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="flex justify-center">
            <Button asChild variant="link" className="text-lg text-primary">
              <Link href="/courses">
                View All Courses <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="recommendations" className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-card">
         <CourseRecommender />
      </section>

      <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold font-headline tracking-tighter text-center sm:text-5xl">What Our Students Say</h2>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
            {testimonials.map((testimonial, index) => {
              const avatar = placeholderImages.placeholderImages.find(p => p.id === testimonial.avatarId);
              return (
              <Card key={index} className="shadow-lg">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    {avatar && 
                      <Avatar className="h-12 w-12 border">
                        <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    }
                    <div>
                      <CardTitle className="font-headline">{testimonial.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">&quot;{testimonial.quote}&quot;</p>
                </CardContent>
                <CardFooter>
                  <div className="flex gap-0.5 text-accent">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'fill-current' : ''}`} />
                      ))}
                  </div>
                </CardFooter>
              </Card>
            )})}
          </div>
        </div>
      </section>
    </div>
  );
}
