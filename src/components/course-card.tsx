import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Course } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { Button } from './ui/button';

type CourseCardProps = {
  course: Course;
};

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <Link href={`/courses/${course.slug}`} className="flex flex-col h-full">
        <CardHeader className="p-0 relative">
          <Image
            src={course.imageUrl}
            alt={course.title}
            data-ai-hint={course.imageHint}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
          />
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <Badge variant="secondary" className="mb-2">{course.category}</Badge>
          <CardTitle className="text-lg font-headline font-bold leading-snug mb-2 group-hover:text-primary">
            {course.title}
          </CardTitle>
          <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
          <div className="flex items-center gap-1">
            <div className="flex items-center text-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < course.rating ? 'fill-current' : ''}`} />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({course.rating})</span>
          </div>
          <p className="text-lg font-bold text-primary">{formatPrice(course.price)}</p>
        </CardFooter>
      </Link>
    </Card>
  );
}
