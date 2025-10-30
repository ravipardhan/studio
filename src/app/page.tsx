import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import placeholderImages from '@/lib/placeholder-images.json';

const features = [
    {
        title: 'Platform to empower entrepreneurs',
        description: 'Build business leaders who drive innovation, create jobs, and shape the future through scalable, sustainable ventures.',
    },
    {
        title: 'Access to a leadership ecosystem',
        description: 'Join a powerful network of emerging entrepreneurs, mentors, and leaders transforming ideas into action.',
    },
    {
        title: 'Transition to an impactful career',
        description: 'Immerse yourself in India’s growth story, developing the skills and perspective needed to lead change across sectors.',
    },
    {
        title: 'Capacity Building',
        description: 'Strengthen your foundation in governance, policy design, and implementation to drive meaningful change in public systems.',
    },
]

const coursePlans = [
    {
        duration: '1 Month',
        title: 'Bassic Business course',
        price: '₹ 999',
        period: 'Complete Course',
        features: [
            '24 Lessons (30 Minutes Each)',
            'All One to One Lessons',
            'Easy-to-Follow Recorded Classes',
            'Free Startup Material',
            'Beginner-Friendly',
            'Flexible Timing',
            'Certificate of Completion',
            'Incl. All Taxes',
        ],
    },
    {
        duration: '3 Month',
        title: 'Bassic Business course',
        price: '₹ 999',
        period: 'Per Month',
        features: [
            '90 Lessons (30 Minutes Each)',
            'All One to One Lessons',
            'Easy-to-Follow Recorded Classes',
            'Free Startup Material',
            'Beginner-Friendly',
            'Flexible Timing',
            'Certificate of Completion',
            'Incl. All Taxes',
        ],
    },
    {
        duration: '6 Month',
        title: 'Advanced Business Course',
        price: '₹ 2999',
        period: 'Per Month',
        features: [
            '180 Lessons (30 Minutes Each)',
            'All One to One Lessons',
            'Easy-to-Follow Recorded Classes',
            'Free Startup Material',
            'Beginner-Friendly',
            'Flexible Timing',
            'Certificate of Completion',
            'Incl. All Taxes',
        ],
    },
]

const testimonials = [
  {
    name: 'kumar',
    username: '@username',
    quote: 'I completed a 6-month intensive entrepreneurship accelerator course, and I can confidently say it transformed the way I think about business. The course structure was rigorous but incredibly rewarding. We worked on everything from market validation to business finance, team building, and digital branding. The one-on-one mentorship and pitch sessions really stood out. It not only helped sharpen my skills but also helped me prepare to seek funding. Highly recommended for passionate entrepreneurs ready to go all in.',
    avatarId: 'avatar-1'
  },
  {
    name: 'Meenakshi Mishra',
    username: '@username',
    quote: 'I joined a 3-month basic Business Entrepreneurship course to understand the fundamentals of running a business, and it exceeded my expectations. The sessions were beginner-friendly yet insightful, covering everything from business structure and customer research to budgeting and branding. The instructors were supportive, and the learning environment was encouraging. This course gave me a strong foundation and direction for my entrepreneurial journey.',
    avatarId: 'avatar-2'
  },
  {
    name: 'Himanshu Jain',
    username: '@username',
    quote: 'The 4-month advanced entrepreneurship course helped me move beyond the basics and focus on real business growth strategies. I learned how to validate a business idea, build a sustainable model, and market effectively. It also included sessions on leadership and operations, which added a lot of value. What I appreciated most was the hands-on approach and live case studies that gave me practical knowledge. Definitely recommended for anyone ready to level up their business mindset.',
    avatarId: 'avatar-1'
  },
  {
    name: 'Priya Singh',
    username: '@username',
    quote: 'The 6-month entrepreneurship program I attended was a game-changer. It went deep into strategic planning, competitive analysis, marketing funnels, investor pitching, and scaling operations. There were guest lectures from real entrepreneurs and investors, which added a real-world perspective. I built strong networks, learned modern tools, and even launched the first phase of my business by the end of the program. It’s perfect for someone who is serious about turning their idea into a real business.',
    avatarId: 'avatar-2'
  }
];


export default function Home() {
  const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'hero');

  return (
    <div className="flex flex-col min-h-[100dvh]">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 lg:py-40">
        <div className="container px-4 md:px-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-6 z-10">
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
              Online Business Entrepreneurship Courses
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              We Provide Best Professional Business Entrepreneurship 3 – 6 Month Courses.
            </p>
            <div className="bg-accent text-accent-foreground p-4 rounded-lg text-center">
                <p className="font-bold text-lg">Upto 80% off</p>
                <p>Starting at ₹ 999 per Month</p>
            </div>
            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="/courses">
                  Click Hare
                  <ArrowRight className="ml-2 h-5 w-5" />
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
            className="object-cover z-0 opacity-20"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/50 to-transparent z-0"></div>
      </section>

      {/* About Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-card">
        <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold font-headline">At Growth Passives LLP</h2>
            <p className="max-w-3xl mx-auto mt-4 text-muted-foreground md:text-xl/relaxed">
                We harness the power of technology to cut unnecessary costs—so you get high-quality Business Entrepreneurship education without the high price tag. Our expert-designed online course gives you real-world knowledge, practical skills, and the confidence to start or grow your business—all at a price that fits your budget!
            </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid items-start gap-8 sm:grid-cols-2 md:grid-cols-4">
            {features.map((feature) => (
                <div key={feature.title} className="flex flex-col items-center text-center gap-2">
                    <div className="rounded-full bg-primary/10 p-4 text-primary">
                        <Star className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold font-headline">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Plans Section */}
       <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-card">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Our Course Plans</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Choose the plan that's right for you.
            </p>
          </div>
          <div className="mx-auto grid max-w-sm grid-cols-1 gap-8 py-12 md:max-w-4xl md:grid-cols-3">
             {coursePlans.map((plan) => (
              <Card key={plan.duration} className="flex flex-col">
                <CardHeader className="items-center">
                  <p className="text-lg font-medium">{plan.duration}</p>
                  <CardTitle className="text-2xl font-headline">{plan.title}</CardTitle>
                  <div className="text-4xl font-bold">{plan.price}</div>
                  <p className="text-sm text-muted-foreground">{plan.period}</p>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="flex-col gap-4">
                   <Button className="w-full">Add to Cart</Button>
                   <Button variant="link" size="sm">Course Details</Button>
                </CardFooter>
              </Card>
             ))}
          </div>
        </div>
      </section>

      {/* Course Overview Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container grid items-center gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-4">
                 <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">COURSE OVERVIEW</h2>
                 <p className="text-muted-foreground">
                    Growth Passives offers dynamic 1-month, 3-month, and 6-month Business Entrepreneurship Programs designed to empower aspiring entrepreneurs, startup founders, and family business successors to build, scale, and sustain successful ventures. Each program blends practical learning with real-world application, giving you the tools, mindset, and global outlook needed to thrive in today’s competitive business landscape.
                 </p>
                 <p className="text-muted-foreground">
                    Through a combination of interactive sessions, live projects, case studies, mentorship, and business simulations, you will learn how to transform ideas into profitable enterprises and develop strategies for long-term business growth.
                 </p>
            </div>
            <div className="space-y-4">
                <h3 className="text-2xl font-bold font-headline">Learning Outcomes</h3>
                <ul className="space-y-3">
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" /><span>Develop a clear, actionable business growth plan tailored to your goals.</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" /><span>Gain the confidence and skills to launch, manage, or scale your venture successfully.</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" /><span>Understand the core principles of business innovation, finance, and leadership.</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" /><span>Build a strong network of like-minded entrepreneurs, mentors, and industry experts.</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" /><span>Acquire a global perspective and the agility to adapt to changing market dynamics.</span></li>
                </ul>
            </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-card">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold font-headline tracking-tighter text-center sm:text-5xl">What Our Students Say</h2>
          <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-2 lg:gap-12">
            {testimonials.map((testimonial, index) => {
              const avatar = placeholderImages.placeholderImages.find(p => p.id === testimonial.avatarId);
              return (
              <Card key={index} className="shadow-lg">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    {avatar && 
                      <Avatar className="h-12 w-12 border">
                        <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />
                        <AvatarFallback>{testimonial.name.slice(0,2)}</AvatarFallback>
                      </Avatar>
                    }
                    <div>
                      <CardTitle className="font-headline">{testimonial.name}</CardTitle>
                      <CardDescription>{testimonial.username}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">&quot;{testimonial.quote}&quot;</p>
                </CardContent>
              </Card>
            )})}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container text-center px-4 md:px-6">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Join Us Today</h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed mt-4">
                If you’re ready to invest in yourself, gain confidence, and take the first step towards building something of your own—Growth Passives LLP is here to guide you.
            </p>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed mt-4">
                Start your entrepreneurial journey with us and unlock your true potential. Let’s grow—together.
            </p>
        </div>
      </section>
    </div>
  );
}
