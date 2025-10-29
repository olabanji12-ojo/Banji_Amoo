import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface CarwashCardProps {
  carwash: {
    id: number;
    name: string;
    location: string;
    rating: number;
    status: string;
    price: string;
    image: string;
  };
}

export const CarwashCard = ({ carwash }: CarwashCardProps) => {
  const navigate = useNavigate();
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-48 h-48 md:h-auto">
            <img
              src={carwash.image}
              alt={carwash.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1 p-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div>
                  <h3 className="font-semibold text-lg">{carwash.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <MapPin className="h-4 w-4" />
                    <span>{carwash.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{carwash.rating}</span>
                  </div>
                  
                  <Badge variant={carwash.status === "Open Now" ? "default" : "secondary"}>
                    {carwash.status}
                  </Badge>
                </div>
              </div>

              <div className="flex md:flex-col items-center md:items-end gap-4 md:gap-2">
                <div className="text-2xl font-bold">{carwash.price}</div>
                 <Button 
                  size="sm"
                  onClick={() => navigate(`/carwash/${carwash.id}`)}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
