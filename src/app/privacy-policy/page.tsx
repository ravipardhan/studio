
import { Mail, MapPin, Phone } from "lucide-react";

export default function PrivacyPolicyPage() {
    return (
        <div className="bg-background py-12 md:py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Privacy Policy</h1>
                    <p className="mt-4 text-lg text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="bg-card p-6 sm:p-10 rounded-lg shadow-lg prose dark:prose-invert max-w-none">
                    <p>At Growth Passives LLP, your privacy is very important to us. This Privacy Policy explains how we collect, use, protect, and share your personal information when you access our website, enroll in our courses, or interact with our services. By using our website or services, you agree to the practices outlined in this policy.</p>

                    <h2>1. Information We Collect</h2>
                    <p>We may collect the following types of information when you visit or use our website:</p>
                    <ul>
                        <li><strong>Personal Information:</strong> Name, email address, phone number, billing address, payment details, and login credentials provided during registration or purchase.</li>
                        <li><strong>Usage Data:</strong> Information about how you use our website, such as pages visited, course content accessed, and interaction patterns.</li>
                        <li><strong>Technical Data:</strong> IP address, browser type, device details, and cookies for site functionality and analytics.</li>
                    </ul>

                    <h2>2. How We Use Your Information</h2>
                    <p>We use your information to:</p>
                    <ul>
                        <li>Provide access to our courses and services.</li>
                        <li>Process payments and send purchase confirmations.</li>
                        <li>Improve website functionality and user experience.</li>
                        <li>Send updates, offers, and relevant course information (you may opt out anytime).</li>
                        <li>Respond to customer support requests.</li>
                    </ul>

                    <h2>3. Sharing of Information</h2>
                    <p>We do not sell or rent your personal data. Information may be shared only with:</p>
                    <ul>
                        <li><strong>Service Providers:</strong> Secure payment gateways, hosting platforms, and communication tools.</li>
                        <li><strong>Legal Requirements:</strong> If required by law, regulation, or legal process.</li>
                    </ul>

                    <h2>4. Data Security</h2>
                    <p>We implement strict security measures to protect your data from unauthorized access, alteration, or disclosure. While we use industry-standard methods, no system is 100% secure, and we cannot guarantee absolute protection.</p>

                    <h2>5. Cookies & Tracking</h2>
                    <p>Our website may use cookies and similar technologies to improve functionality, analyze usage, and personalize content. You can control cookies through your browser settings.</p>

                    <h2>6. Your Rights</h2>
                    <p>You have the right to:</p>
                    <ul>
                        <li>Access and update your personal information.</li>
                        <li>Request deletion of your data, subject to legal obligations.</li>
                        <li>Opt out of marketing communications anytime.</li>
                    </ul>

                    <h2>7. Third-Party Links</h2>
                    <p>Our website or courses may contain links to external sites. We are not responsible for the privacy practices of third-party websites.</p>

                    <h2>8. Children’s Privacy</h2>
                    <p>Our services are intended for individuals 18 years and older. We do not knowingly collect data from children.</p>

                    <h2>9. Changes to This Policy</h2>
                    <p>We may update this Privacy Policy from time to time. The revised version will be posted on our website with the updated effective date.</p>

                    <h2>10. Contact Us</h2>
                    <p>For any questions or concerns about this Privacy Policy, please contact us:</p>
                    
                    <div className="not-prose space-y-4 text-foreground">
                       <div className="flex items-start space-x-4">
                           <MapPin className="w-5 h-5 text-primary mt-1" />
                           <div>
                               <strong>Growth Passives LLP</strong><br/>
                               Office no 6, Pusta Road, Near By DAV school, Greater Noida 201306
                           </div>
                       </div>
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
