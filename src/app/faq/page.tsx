import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Image from "next/image";
import placeholderImages from '@/lib/placeholder-images.json';

const faqs = [
    {
        question: "Who are these courses for?",
        answer: "Our courses are designed for aspiring entrepreneurs, startup founders, students, and professionals who want to develop a strong business acumen and entrepreneurial mindset. Whether you have a new idea or want to grow an existing business, our programs are for you."
    },
    {
        question: "What is the format of the classes?",
        answer: "We offer a blend of live one-on-one sessions with mentors, easy-to-follow recorded classes that you can watch at your own pace, and practical assignments. This hybrid model ensures you get personalized guidance while having the flexibility to learn anytime, anywhere."
    },
    {
        question: "Will I get a certificate?",
        answer: "Yes, upon successful completion of any of our courses, you will receive a Certificate of Completion from Growth Passives LLP, which you can add to your LinkedIn profile and resume."
    },
    {
        question: "Is there any support available after I complete the course?",
        answer: "Absolutely! When you enroll, you become part of our leadership ecosystem. You'll have access to a network of fellow entrepreneurs, mentors, and resources to support you even after you finish your course."
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards, debit cards, UPI, and other popular online payment methods. All payments are processed securely through our payment gateway."
    },
    {
        question: "Can I get a refund if I'm not satisfied?",
        answer: "We offer a 7-day money-back guarantee. If you're not satisfied with the course for any reason, you can request a full refund within the first 7 days of your purchase. Please refer to our Refund Policy for more details."
    }
];

export default function FAQPage() {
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
                <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Frequently Asked Questions</h1>
                <p className="mt-4 text-lg">Find answers to common questions about our courses and platform.</p>
                </div>
            </section>

            <section className="container mx-auto px-4 py-12 md:px-6 md:py-20 max-w-4xl">
                 <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index+1}`} className="mb-4 border-b">
                            <AccordionTrigger className="text-xl text-left font-bold hover:no-underline py-4">{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground text-base pb-4">
                            {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </section>
        </div>
    );
}