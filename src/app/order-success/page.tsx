import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function OrderSuccessPage() {
    return (
        <div className="container mx-auto flex items-center justify-center min-h-[calc(100vh-10rem)] py-12">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
                    <CardTitle className="mt-4 text-3xl font-headline">Thank You for Your Order!</CardTitle>
                    <CardDescription className="mt-2 text-lg">
                        Your purchase was successful.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        You can now access your new courses in your dashboard. An email confirmation has been sent to you.
                    </p>
                    <Button asChild className="mt-8 w-full">
                        <Link href="/dashboard">Go to My Dashboard</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
