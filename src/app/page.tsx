

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Star, Briefcase, Users, TrendingUp, BrainCircuit, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import placeholderImages from '@/lib/placeholder-images.json';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const features = [
    {
        icon: Briefcase,
        title: 'Empower Entrepreneurs',
        description: 'Build business leaders who drive innovation, create jobs, and shape the future through scalable, sustainable ventures.',
    },
    {
        icon: Users,
        title: 'Leadership Ecosystem',
        description: 'Join a powerful network of emerging entrepreneurs, mentors, and leaders transforming ideas into action.',
    },
    {
        icon: TrendingUp,
        title: 'Impactful Career Transition',
        description: 'Immerse yourself in India’s growth story, developing the skills and perspective needed to lead change across sectors.',
    },
    {
        icon: BrainCircuit,
        title: 'Capacity Building',
        description: 'Strengthen your foundation in governance, policy design, and implementation to drive meaningful change.',
    },
]

const coursePlans = [
    {
        duration: '1 Month',
        title: 'Basic Business Course',
        price: '₹4999',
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
        popular: true,
    },
    {
        duration: '3 Months',
        title: 'Basic Business Course',
        price: '₹4999',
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
        popular: false,
    },
    {
        duration: '6 Months',
        title: 'Advanced Business Course',
        price: '₹9999',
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
        popular: false,
    },
]

const testimonials = [
  {
    name: 'Kumar S.',
    quote: 'I completed a 6-month intensive entrepreneurship accelerator course, and it transformed the way I think about business. The one-on-one mentorship and pitch sessions were invaluable. Highly recommended for passionate entrepreneurs.',
    avatarId: 'avatar-kumar-s'
  },
  {
    name: 'Meenakshi Mishra',
    quote: 'I joined a 3-month basic Business Entrepreneurship course to understand the fundamentals, and it exceeded my expectations. The sessions were beginner-friendly yet insightful. This course gave me a strong foundation for my journey.',
    avatarId: 'avatar-2'
  },
  {
    name: 'Himanshu Jain',
    quote: 'The advanced course helped me move beyond the basics and focus on real growth strategies. What I appreciated most was the hands-on approach and live case studies that gave me practical knowledge. Definitely recommended!',
    avatarId: 'avatar-1'
  },
  {
    name: 'Priya Singh',
    quote: 'The 6-month program was a game-changer. It went deep into strategic planning, marketing funnels, and investor pitching. I built strong networks and even launched the first phase of my business by the end of the program.',
    avatarId: 'avatar-2'
  },
  {
    name: 'Rohan Verma',
    quote: 'The 1-month course was the perfect starting point. It was concise, practical, and gave me the confidence to take the next step. The mentors were incredibly supportive and always available to answer questions.',
    avatarId: 'avatar-1'
  },
    {
    name: 'Anjali Sharma',
    quote: 'I enrolled in the 3-month program while juggling a full-time job, and the flexible schedule was a lifesaver. The content was top-notch, and I was able to apply what I learned directly to my side business. I\'ve already seen a significant increase in sales!',
    avatarId: 'avatar-2'
  }
];

const faqs = [
    {
        question: "Who are these courses for?",
        answer: "Our courses are designed for aspiring entrepreneurs, startup founders, students, and professionals who want to start a business from scratch and develop a strong business acumen and entrepreneurial mindset. Whether you have a new idea or want to grow an existing business, our programs are for you."
    },
    {
        question: "What is the format of the classes?",
        answer: "Our entrepreneurship course is designed for flexible and practical learning. You will get step-by-step recorded lessons to learn at your own pace, along with comprehensive course materials including guides, templates, and resources. You can also join live interactive sessions to clarify doubts and engage with instructors and peers. The course offers flexible timing, allowing you to learn anytime, anywhere. Through practical assignments and real-world projects, you will apply your knowledge and gain the confidence to start or grow your own business."
    },
    {
        question: "Will I get a certificate?",
        answer: "Yes, upon successful completion of any of our courses, you will receive a Certificate of Completion from Growth Passives LLP, which you can add to your LinkedIn profile and resume."
    },
    {
        question: "Is there any support available after I complete the course?",
        answer: "Absolutely! When you enroll, you become part of our leadership ecosystem. You'll have access to a network of fellow entrepreneurs, mentors, and resources to support you even after you finish your course."
    }
]


export default function Home() {
  const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'hero');

  return (
    <div className="flex flex-col min-h-[100dvh] bg-background">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-primary/10">
        <div className="container px-4 md:px-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-6 z-10">
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
              Online Business Entrepreneurship Courses
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              We Provide The Best Professional Business Entrepreneurship Courses, from 1 to 6 months long.
            </p>
            <div className="bg-accent text-accent-foreground p-4 rounded-lg flex items-center justify-center space-x-4">
                <Tag className="h-8 w-8 -rotate-45" />
                <div>
                    <p className="font-bold text-xl">Up to 80% off</p>
                    <p className="text-sm">Starting at just ₹999 per Month</p>
                </div>
            </div>
            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                <Link href="/courses">
                  Click Here
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
           <div className="hidden lg:flex items-center justify-center">
             <div className="aspect-video w-full max-w-2xl">
                <iframe
                    className="w-full h-full rounded-xl shadow-2xl"
                    src="https://www.youtube.com/embed/_ReDEzhW5mQ"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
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
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader className="items-center">
                    <div className="rounded-full bg-primary/10 p-4 text-primary">
                        <Icon className="h-8 w-8" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="text-xl font-bold font-headline">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm mt-2">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Course Plans Section */}
       <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-card">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Our Course Plans</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Choose the plan that's right for you.
            </p>
          </div>
          <div className="mx-auto grid max-w-sm grid-cols-1 gap-8 py-12 md:max-w-4xl md:grid-cols-3">
             {coursePlans.map((plan, index) => (
              <Card key={index} className={`flex flex-col border-2 ${plan.popular ? 'border-primary' : ''} shadow-lg hover:shadow-2xl transition-shadow`}>
                {plan.popular && <div className="bg-primary text-primary-foreground text-center py-1 text-sm font-bold rounded-t-lg">Most Popular</div>}
                <CardHeader className="items-center text-center">
                  <p className="text-lg font-medium bg-primary/10 text-primary px-4 py-1 rounded-full">{plan.duration}</p>
                  <CardTitle className="text-2xl font-headline">{plan.title}</CardTitle>
                  <div className="text-4xl font-bold text-primary">{plan.price}</div>
                  <p className="text-sm text-primary font-bold">{plan.period}</p>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                   <Button className="w-full bg-accent hover:bg-accent/90">Add to Cart</Button>
                   <Button variant="link" size="sm">Course Details</Button>
                </CardFooter>
              </Card>
             ))}
          </div>
        </div>
      </section>

      {/* Course Overview Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container grid items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-4">
                 <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">COURSE OVERVIEW</h2>
                 <p className="text-muted-foreground">
                    Turn Your Ideas Into a Successful Business! If you dream of starting your own business but don’t know where to begin — this course is for you. Our Business Entrepreneurship Program is designed to guide aspiring entrepreneurs step-by-step from idea to launch. Whether you’re a student, working professional, homemaker, or retiree, this program helps you build, grow, and manage your own business confidently.
                 </p>
                 <p className="text-muted-foreground">
                    Join our Business Entrepreneurship Course and create your path to success and financial independence.
                 </p>
            </div>
            <div className="space-y-4 rounded-lg bg-card p-6 shadow-md">
                <h3 className="text-2xl font-bold font-headline">Learning Outcomes</h3>
                <ul className="space-y-3">
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" /><span>How to turn your business idea into a real, profitable venture</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" /><span>Create a complete business plan and model from scratch</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" /><span>Master marketing, sales, and branding strategies</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" /><span>Learn financial management and funding options</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" /><span>Build leadership, confidence, and communication skills</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" /><span>Gain insights into e-commerce, digital marketing, and business growth</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" /><span>Understand legal setup and business registration</span></li>
                    <li className="flex items-start"><CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" /><span>Access 150+ business ideas — start with ₹10,000 and scale up to ₹1 crore</span></li>
                </ul>
            </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-primary/10">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold font-headline tracking-tighter text-center sm:text-5xl">What Our Students Say</h2>
          <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-2 lg:gap-12">
            {testimonials.map((testimonial, index) => {
              const avatar = placeholderImages.placeholderImages.find(p => p.id === testimonial.avatarId);
              return (
              <Card key={index} className="shadow-lg bg-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    {avatar && 
                      <Avatar className="h-12 w-12 border-2 border-primary">
                        <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />
                        <AvatarFallback>{testimonial.name.slice(0,2)}</AvatarFallback>
                      </Avatar>
                    }
                    <div>
                      <CardTitle className="font-headline text-lg">{testimonial.name}</CardTitle>
                    </div>
                  </div>
                   <p className="text-muted-foreground italic mt-4">&quot;{testimonial.quote}&quot;</p>
                </CardContent>
              </Card>
            )})}
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6 max-w-3xl mx-auto">
           <h2 className="text-3xl font-bold font-headline tracking-tighter text-center sm:text-5xl mb-12">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index+1}`}>
                        <AccordionTrigger className="text-lg font-semibold hover:no-underline">{faq.question}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-base">
                        {faq.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container text-center px-4 md:px-6">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Join Us Today</h2>
            <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl/relaxed mt-4">
                Ready to invest in yourself? Start your entrepreneurial journey with us and unlock your true potential. Let’s grow—together.
            </p>
            <Button asChild size="lg" className="mt-8 bg-background text-primary hover:bg-background/90">
                <Link href="/signup">
                  Sign Up Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
        </div>
      </section>
    </div>
  );
}
