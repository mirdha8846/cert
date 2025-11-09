
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">User Profile</h1>
        <p className="text-muted-foreground">
          Manage your account details.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>This is how others will see you on the site.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center space-x-4">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="https://picsum.photos/seed/avatar/200/200" alt="Admin" />
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                    <h2 className="text-xl font-semibold">University of Innovation</h2>
                    <p className="text-muted-foreground">admin@uni-innovation.edu</p>
                    <Button variant="outline" size="sm">Change Photo</Button>
                </div>
            </div>
            <p className="text-sm text-muted-foreground pt-4">Further profile details would be displayed and be editable here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
