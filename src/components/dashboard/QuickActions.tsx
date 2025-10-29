import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin } from "lucide-react";

export const QuickActions = () => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Find Carwashes Near You</CardTitle>
          <CardDescription>
            Discover top-rated carwashes and book services instantly, ensuring a pristine clean every time.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Lagos, Alimosho"
                className="pl-10"
              />
            </div>
            <Button className="w-full">
              <Search className="mr-2 h-4 w-4" />
              Search Nearby
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Book Home Service</CardTitle>
          <CardDescription>
            Enjoy professional carwash services right at your doorstep, convenience redefined.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" variant="secondary">
            Schedule Now
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
