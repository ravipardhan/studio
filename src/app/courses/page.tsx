import CourseCard from '@/components/course-card';
import { courses } from '@/lib/data';

export default function CoursesPage() {
  return (
    <div className="bg-white dark:bg-card">
      <div className="container mx-auto px-4 py-12 md:px-6 lg:py-20">
        <div className="space-y-4 text-center mb-12">
          <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Our Courses</h1>
          <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">
            Find the perfect course to launch your career or take your business to the next level.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}
