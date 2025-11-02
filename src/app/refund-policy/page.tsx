
import { Mail } from "lucide-react";

export default function RefundPolicyPage() {
    return (
        <div className="bg-background py-12 md:py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Refund Policy</h1>
                    <p className="mt-4 text-lg text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="bg-card p-6 sm:p-10 rounded-lg shadow-lg prose dark:prose-invert max-w-none">
                    <p>At Growth Passives LLP, we strive to provide valuable, high-quality, and actionable business knowledge through our recorded Business Entrepreneurship Course. Please read this refund policy carefully before purchasing.</p>

                    <h2>1. Eligibility for Refund</h2>
                    <p>We offer refunds only under the following conditions:</p>
                    <ul>
                        <li>The request is made within 3 days of purchase.</li>
                        <li>You have accessed less than 10% of the total course content.</li>
                        <li>You provide a valid reason for the refund request so we can improve our program.</li>
                    </ul>

                    <h2>2. Non-Refundable Situations</h2>
                    <p>Refunds will not be provided if:</p>
                    <ul>
                        <li>More than 3 days have passed since purchase.</li>
                        <li>You have accessed 10% or more of the course videos/materials.</li>
                        <li>You have downloaded any course resources, templates, or bonus materials.</li>
                        <li>You purchased during a special offer, sale, or discount campaign.</li>
                        <li>The dissatisfaction is due to personal preferences after consuming significant content.</li>
                    </ul>

                    <h2>3. Refund Process</h2>
                    <ul>
                        <li>Eligible refund requests must be sent via email to <a href="mailto:growthpassives@gmail.com">growthpassives@gmail.com</a> with your full name, registered email, payment details, and reason for refund.</li>
                        <li>Once approved, refunds will be processed within 7–10 business days to your original payment method.</li>
                        <li>Payment gateway/processing charges may be deducted from the refund amount.</li>
                    </ul>

                    <h2>4. Course Access</h2>
                    <ul>
                        <li>Once a refund is approved, your account access to the course will be permanently removed.</li>
                        <li>If you wish to re-enroll in the future, the purchase will be treated as a new enrollment at the current price.</li>
                    </ul>

                    <h2>5. Policy Updates</h2>
                    <p>We reserve the right to update or modify this Refund Policy at any time. Changes will be posted on our website and will apply to all future purchases.</p>
                </div>
            </div>
        </div>
    );
}
