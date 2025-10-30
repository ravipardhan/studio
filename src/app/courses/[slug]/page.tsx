'use client';

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { courses } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatPrice } from '@/lib/utils';
import { Clock, BarChart, CheckCircle, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '@/context/cart-provider';
import { useToast } from '@/hooks/use-toast';
import placeholderImages from '@/lib/placeholder-images.json';

export default function CourseDetailPage({ params }: { params: { slug: string } }) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const course = courses.find((c) => c.slug === params.slug);

  if (!course) {
    notFound();
  }

  const instructorAvatar = placeholderImages.placeholderImages.find(p => p.id === course.instructor.avatarId);

  const handleAddToCart = () => {
    addToCart({
      id: course.id,
      title: course.title,
      price: course.price,
      imageUrl: course.imageUrl,
      quantity: 1,
    });
    toast({
      title: "Added to cart",
      description: `"${course.title}" has been added to your cart.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <Badge variant="secondary" className="mb-2">{course.category}</Badge>
          <h1 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl mb-4">{course.title}</h1>
          <p className="text-lg text-muted-foreground mb-6">{course.description}</p>
          
          <div className="flex items-center mb-6 space-x-6 text-sm text-muted-foreground">
             <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-accent fill-accent" />
                <span className="font-bold">{course.rating.toFixed(1)} rating</span>
              </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart className="w-5 h-5" />
              <span>{course.level}</span>
            </div>
          </div>
          
          <div className="relative aspect-video rounded-lg overflow-hidden mb-8 shadow-lg">
            <Image src={course.imageUrl} alt={course.title} data-ai-hint={course.imageHint} fill className="object-cover" />
          </div>

          <div className="prose dark:prose-invert max-w-none">
            <h2 className="text-2xl font-bold font-headline mb-4">About this course</h2>
            <p>{course.longDescription}</p>

            <h2 className="text-2xl font-bold font-headline mt-8 mb-4">What you&apos;ll learn</h2>
            <ul className="space-y-3">
              {course.whatYoullLearn.map((item, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24 shadow-xl">
            <CardContent className="p-6">
              <p className="text-4xl font-bold font-headline mb-4 text-primary">{formatPrice(course.price)}</p>
              <Button size="lg" className="w-full text-lg bg-accent hover:bg-accent/90" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Separator className="my-6" />
              <h3 className="text-lg font-bold font-headline mb-4">Instructor</h3>
              <div className="flex items-center space-x-4">
                {instructorAvatar && (
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={instructorAvatar.imageUrl} alt={course.instructor.name} data-ai-hint={instructorAvatar.imageHint} />
                      <AvatarFallback>{course.instructor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                )}
                <div>
                  <p className="font-bold">{course.instructor.name}</p>
                  <p className="text-sm text-muted-foreground">{course.category} Expert</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4">{course.instructor.bio}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
