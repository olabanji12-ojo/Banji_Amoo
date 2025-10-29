import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import BookingSidebar from "@/components/BookingSidebar";
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Phone, 
  Clock,
  Share2,
  Heart,
  CheckCircle2
} from "lucide-react";

// Mock data - in real app this would come from API/database
const carwashData: Record<string, any> = {
  "1": {
    id: 1,
    name: "Premium Auto Spa Lagos",
    location: "123 Carwash Avenue, Lekki Phase 1, Lagos, Nigeria",
    rating: 4.8,
    reviewCount: 1203,
    status: "Open Now",
    phone: "+234 801 234 5678",
    images: [
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&h=600&fit=crop",
    ],
    about: "Welcome! Premium Auto Spa is your premier destination for exceptional car care. We specialize in providing a flawless cleaning experience, from meticulous vehicle washes to comprehensive interior cleaning that restores quality products and services while maintaining strict safety protocols. Our highly trained professionals ensure customer satisfaction, efficiency, and delivering a pristine finish every visit.",
    features: [
      "State-of-the-Art Equipment",
      "Experienced Technicians",
      "Fast & Efficient Service",
      "Eco-Friendly Products",
      "Comfortable Waiting Area",
      "Satisfaction Guaranteed"
    ],
    services: [
      {
        name: "Exterior Wash",
        description: "A thorough exterior cleaning including foam wash, high-pressure rinse, and drying for a sparkling finish.",
        price: 6000,
        features: ["Foam Pre Soak", "High-Pressure Rinse", "Spot-Free Dry", "Hand Dry Polish"]
      },
      {
        name: "Interior Detail",
        description: "Complete interior vacuum, surface wipe-down, and freshener application.",
        price: 10000,
        features: ["Full Interior Vacuum", "Dashboard & Console Wipe", "Window Cleaning", "Air Freshener"]
      },
      {
        name: "Full Spa Package",
        description: "The ultimate care for your vehicle, combining our exterior wash and comprehensive interior detailing.",
        price: 18000,
        features: ["Exterior Wash", "Interior Detail", "Engine Cleaning", "Tire Shine Application"]
      }
    ],
    addons: [
      { name: "Tire Shine", price: 2000, description: "Make your tires gleam, giving them a fresh and polished look." },
      { name: "Engine Bay Cleaning", price: 7500, description: "Make sure that you enhance its lifespan by cleaning up the engine bay to perfection." }
    ],
    hours: [
      { day: "Monday", hours: "8:00 AM - 8:00 PM", status: "open" },
      { day: "Tuesday", hours: "8:00 AM - 8:00 PM", status: "open" },
      { day: "Wednesday", hours: "8:00 AM - 7:30 PM", status: "open" },
      { day: "Thursday", hours: "8:00 AM - 8:00 PM", status: "open" },
      { day: "Friday", hours: "8:00 AM - 7:00 PM", status: "open" },
      { day: "Saturday", hours: "10:00 AM - 5:00 PM", status: "open" },
      { day: "Sunday", hours: "Closed - Closed", status: "closed" }
    ],
    reviews: [
      {
        id: 1,
        name: "John Bosco",
        rating: 5,
        date: "July 28, 2025",
        comment: "Fantastic! This service delivered my car. My Bode Berekla was every time. The staff are friendly and very professional.",
        verified: true
      },
      {
        id: 2,
        name: "Kunle A.",
        rating: 4,
        date: "July 25, 2025",
        comment: "Solid service! I appreciate the attention to the smaller bits. A tad pricey, but solid work. I love them. My car definitely looks way back for my next wash.",
        verified: true
      },
      {
        id: 3,
        name: "Fatima H.",
        rating: 5,
        date: "July 22, 2025",
        comment: "The best car wash I fought! All car interior detailing done flawlessly detailing. They were very efficient, and the prices are fair. My attention service was job!",
        verified: true
      },
      {
        id: 4,
        name: "Chidi P.",
        rating: 5,
        date: "July 16, 2025",
        comment: "Excellent work! The cleaning was impeccable. My SUV is offer a fantastic program for frequent customers. Highly Recommend!",
        verified: true
      },
      {
        id: 5,
        name: "Zara B.",
        rating: 5,
        date: "July 12, 2025",
        comment: "Absolutely fantastic! My car looks cleaner for new visit today! The staff were attentive and patient. I'm calling all my friends about them! Pure 5/5!",
        verified: true
      }
    ]
  }
};

const CarwashDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  
  const carwash = carwashData[id || "1"] || carwashData["1"];
  const startingPrice = Math.min(...carwash.services.map((s: any) => s.price));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Share2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Image Gallery */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid gap-4">
          <div className="relative aspect-video md:aspect-[21/9] rounded-lg overflow-hidden">
            <img
              src={carwash.images[selectedImage]}
              alt={carwash.name}
              className="w-full h-full object-cover"
            />
            <Badge className="absolute top-4 left-4">
              {carwash.status}
            </Badge>
          </div>
          
          <div className="grid grid-cols-4 gap-2 md:gap-4">
            {carwash.images.map((image: string, index: number) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImage === index ? "border-primary" : "border-transparent"
                }`}
              >
                <img
                  src={image}
                  alt={`View ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Business Info */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">{carwash.name}</h1>
              
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-foreground">{carwash.rating}</span>
                  <span className="text-sm">({carwash.reviewCount} reviews)</span>
                </div>
                
                <Badge variant="outline">{carwash.status}</Badge>
              </div>

              <div className="space-y-2 text-muted-foreground">
                <div className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <span>{carwash.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  <a href={`tel:${carwash.phone}`} className="hover:text-primary">
                    {carwash.phone}
                  </a>
                </div>
              </div>
            </div>

            <Separator />

            {/* About Us */}
            <div>
              <h2 className="text-2xl font-bold mb-4">About Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {carwash.about}
              </p>
              
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                {carwash.features.map((feature: string, index: number) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Our Services */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Our Services</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {carwash.services.map((service: any, index: number) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {service.description}
                      </p>
                      <div className="text-2xl font-bold text-primary mb-4">
                        ₦{service.price.toLocaleString()}
                      </div>
                      <ul className="space-y-2">
                        {service.features.map((feature: string, idx: number) => (
                          <li key={idx} className="text-sm flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Add-ons & Extras */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Add-ons & Extras</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {carwash.addons.map((addon: any, index: number) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-semibold">{addon.name}</h3>
                        <div className="text-xl font-bold text-primary">
                          ₦{addon.price.toLocaleString()}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{addon.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Separator />

            {/* Opening Hours */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Opening Hours</h2>
              <Card>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {carwash.hours.map((schedule: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                        <span className="font-medium">{schedule.day}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-muted-foreground">{schedule.hours}</span>
                          {schedule.status === "closed" ? (
                            <Badge variant="destructive">Closed</Badge>
                          ) : (
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              Open
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Separator />

            {/* Location */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Location</h2>
              <div className="flex items-start gap-2 text-muted-foreground mb-4">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>{carwash.location}</span>
              </div>
              <div className="aspect-video rounded-lg overflow-hidden border bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop"
                  alt="Map location"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <Separator />

            {/* Customer Reviews */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
              <div className="space-y-4">
                {carwash.reviews.map((review: any) => (
                  <Card key={review.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold">
                            {review.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold">{review.name}</div>
                            <div className="text-sm text-muted-foreground">{review.date}</div>
                          </div>
                        </div>
                        {review.verified && (
                          <Badge variant="outline" className="gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            Verified
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted"
                            }`}
                          />
                        ))}
                      </div>
                      
                      <p className="text-muted-foreground">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
           <BookingSidebar startingPrice={startingPrice} services={carwash.services} phone={carwash.phone} />
        </div>
      </div>
    </div>
  );
};

export default CarwashDetails;
