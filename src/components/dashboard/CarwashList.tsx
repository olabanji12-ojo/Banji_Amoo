import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CarwashFilters } from "./CarwashFilters";
import { CarwashCard } from "./CarwashCard";
import { CarwashMap } from "./CarwashMap";
import { MapPin } from "lucide-react";

const carwashes = [
  {
    id: 1,
    name: "Sparkle Clean Auto Spa",
    location: "123 Oak St, Cityville",
    rating: 4.8,
    status: "Open Now",
    price: "$25",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Elite Detail Carwash",
    location: "456 Pine Ave, Townsville",
    rating: 4.5,
    status: "Open Now",
    price: "$35",
    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Supreme Shine Wash",
    location: "789 Elm Dr, Villagetown",
    rating: 4.7,
    status: "Closed",
    price: "$30",
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=400&h=300&fit=crop",
  },
];

export const CarwashList = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Carwashes Near You</h2>
          <div className="flex items-center gap-2 text-muted-foreground mt-1">
            <MapPin className="h-4 w-4" />
            <span>Lagos, Alimosho</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <CarwashFilters />
        </div>

        <div className="lg:col-span-3 space-y-6">
          <CarwashMap />
          
          <div className="space-y-4">
            {carwashes.map((carwash) => (
              <CarwashCard key={carwash.id} carwash={carwash} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
