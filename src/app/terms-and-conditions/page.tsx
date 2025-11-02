
import { Mail, Phone } from "lucide-react";
import Link from "next/link";

export default function TermsAndConditionsPage() {
    return (
        <div className="bg-background py-12 md:py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Terms & Conditions</h1>
                    <p className="mt-4 text-lg text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="bg-card p-6 sm:p-10 rounded-lg shadow-lg prose dark:prose-invert max-w-none">
                    <p>These Terms & Conditions (“Terms”) govern your enrollment and participation in the Business Entrepreneurship Course offered by Growth Passives LLP (“we,” “us,” or “our”). By purchasing, accessing, or using our course, you agree to these Terms.</p>

                    <h2>1. Course Access</h2>
                    <ul>
                        <li>Upon successful payment, you will receive access to the recorded course materials through our online platform.</li>
                        <li>Access is granted for 24 months access from the date of purchase, unless otherwise stated.</li>
                        <li>Sharing your login credentials or course materials with others is strictly prohibited and may result in account termination without refund.</li>
                    </ul>

                    <h2>2. Intellectual Property Rights</h2>
                    <ul>
                        <li>All course content, including videos, PDFs, templates, worksheets, and other materials, is owned by Growth Passives LLP.</li>
                        <li>You are granted a limited, non-transferable license to view and use the content for personal learning only.</li>
                        <li>Reproduction, distribution, resale, or public sharing of our content without permission is strictly prohibited.</li>
                    </ul>

                    <h2>3. Payment Terms</h2>
                    <ul>
                        <li>All payments must be made in full before course access is granted.</li>
                        <li>Prices are listed in Indian Rupee and may be subject to applicable taxes or processing fees.</li>
                        <li>Discounts, offers, or promotional prices are valid only during the stated period and cannot be applied retroactively.</li>
                    </ul>
                    
                    <h2>4. Refund Policy</h2>
                    <p>Refunds are available only under the conditions stated in our <Link href="https://growthpassives.com/1866-2/">Refund Policy</Link>.</p>
                    <p>Once you have accessed 10% or more of the course content, downloaded any materials, or passed the refund period, no refunds will be issued.</p>
                    
                    <h2>5. Disclaimer</h2>
                    <ul>
                        <li>Our course is designed to provide educational and informational content. We do not guarantee any specific income, business success, or results.</li>
                        <li>Your success depends on your personal effort, dedication, and application of the skills learned.</li>
                    </ul>

                    <h2>6. Limitation of Liability</h2>
                    <ul>
                        <li>To the maximum extent permitted by law Growth Passives LLP will not be liable for any loss, damages, or expenses arising from your participation in the course.</li>
                        <li>We are not responsible for any technical issues, internet failures, or disruptions that may prevent you from accessing the course.</li>
                    </ul>

                    <h2>7. Account Termination</h2>
                    <p>We reserve the right to suspend or terminate your account without refund if you:</p>
                    <ul>
                        <li>Violate these Terms.</li>
                        <li>Engage in plagiarism, piracy, or unauthorized sharing of our course materials.</li>
                        <li>Use the course in a way that may harm our brand or reputation.</li>
                    </ul>

                    <h2>8. Changes to Terms</h2>
                    <p>We may update or modify these Terms at any time. The latest version will be posted on our website, and continued use of the course indicates your acceptance of the updated Terms.</p>

                    <h2>9. Governing Law</h2>
                    <p>These Terms are governed by and construed under the laws of Uttar Pardesh. Any disputes will be subject to the exclusive jurisdiction of the courts in Aligarh, Uttar Pardesh, India,”</p>
                    
                    <h2>10. Contact Us</h2>
                    <p>If you have any questions regarding these Terms, please contact us at:</p>
                    <div className="not-prose space-y-4 text-foreground">
                        <div className="flex items-start space-x-4">
                            <Mail className="w-5 h-5 text-primary mt-1" />
                            <div>
                               <a href="mailto:growthpassives@gmail.com" className="text-primary hover:underline">growthpassives@gmail.com</a>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <Phone className="w-5 h-5 text-primary mt-1" />
                            <div>
                               <a href="tel:+91971182969" className="text-primary hover:underline">+91 97118 2969</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
