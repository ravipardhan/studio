import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import placeholderImages from '@/lib/placeholder-images.json';

export default function DashboardPage() {
    const userAvatar = placeholderImages.placeholderImages.find(p => p.id === 'avatar-1');
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-headline">My Profile</CardTitle>
        <CardDescription>Manage your personal information and account settings.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center space-x-4">
            {userAvatar && 
                <Avatar className="h-20 w-20">
                    <AvatarImage src={userAvatar.imageUrl} alt="Alex Johnson" data-ai-hint={userAvatar.imageHint} />
                    <AvatarFallback>AJ</AvatarFallback>
                </Avatar>
            }
          <div className="space-y-2">
             <h3 className="text-xl font-semibold">Alex Johnson</h3>
             <p className="text-muted-foreground">alex.johnson@example.com</p>
          </div>
        </div>
        <form className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input id="first-name" defaultValue="Alex" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input id="last-name" defaultValue="Johnson" />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="alex.johnson@example.com" disabled />
            </div>
            <Button>Save Changes</Button>
        </form>
      </CardContent>
    </Card>
  );
}
