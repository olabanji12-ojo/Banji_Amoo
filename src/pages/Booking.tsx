import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Car, 
  MapPin, 
  Calendar,
  Clock,
  Phone,
  MessageSquare,
  CreditCard,
  Wallet,
  ShieldCheck,
  RefreshCcw,
  CheckCircle2,
  Home,
  Building2
} from "lucide-react";
import { toast } from "sonner";

interface BookingData {
  serviceType: "onsite" | "home";
  selectedService: {
    name: string;
    description: string;
    price: number;
    features: string[];
  };
  date: string;
  timeSlot: string;
}

interface Addon {
  id: string;
  name: string;
  price: number;
}

const availableAddons: Addon[] = [
  { id: "tire-shine", name: "Tire Shine", price: 2000 },
  { id: "engine-bay", name: "Engine Bay Cleaning", price: 7500 },
  { id: "wax", name: "Wax Protection", price: 5000 },
  { id: "air-freshener", name: "Air Freshener", price: 1500 },
];

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state as BookingData;

  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<"after" | "card" | "mobile">("after");
  const [specialInstructions, setSpecialInstructions] = useState("");
  
  // Vehicle details
  const [vehicleMake, setVehicleMake] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [vehicleYear, setVehicleYear] = useState("");
  const [vehicleColor, setVehicleColor] = useState("");
  
  // Location for home service
  const [clientAddress, setClientAddress] = useState("");

  // Card details
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvc, setCvc] = useState("");

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="container mx-auto px-4 text-center space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold">No Booking Selected</h1>
            <p className="text-muted-foreground">
              Please select a carwash and service first to continue booking.
            </p>
          </div>
          <Button onClick={() => navigate("/carwash/1")} size="lg">
            Browse Carwash Services
          </Button>
        </div>
      </div>
    );
  }

  const handleAddonToggle = (addonId: string) => {
    setSelectedAddons(prev =>
      prev.includes(addonId)
        ? prev.filter(id => id !== addonId)
        : [...prev, addonId]
    );
  };

  const calculateTotal = () => {
    const servicePrice = bookingData.selectedService.price;
    const addonsPrice = selectedAddons.reduce((total, addonId) => {
      const addon = availableAddons.find(a => a.id === addonId);
      return total + (addon?.price || 0);
    }, 0);
    return servicePrice + addonsPrice;
  };

  const handleConfirmBooking = () => {
    if (!vehicleMake || !vehicleModel || !vehicleYear || !vehicleColor) {
      toast.error("Please fill in all vehicle details");
      return;
    }

    if (bookingData.serviceType === "home" && !clientAddress) {
      toast.error("Please provide your address for home service");
      return;
    }

    if (paymentMethod === "card" && (!cardNumber || !expiryDate || !cvc)) {
      toast.error("Please fill in all card details");
      return;
    }

    toast.success("Booking confirmed successfully!");
    // Here you would typically send the booking data to your backend
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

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
            Back
          </Button>
          <h1 className="text-lg font-semibold">Complete Your Booking</h1>
          <div className="w-20" />
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Booking Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Booking Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Booking Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground text-sm">Service Type</Label>
                    <div className="flex items-center gap-2 mt-1">
                      {bookingData.serviceType === "onsite" ? (
                        <>
                          <Building2 className="h-4 w-4 text-primary" />
                          <span className="font-medium">On-site Service</span>
                        </>
                      ) : (
                        <>
                          <Home className="h-4 w-4 text-primary" />
                          <span className="font-medium">Home Service</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground text-sm">Selected Service</Label>
                    <p className="font-medium mt-1">{bookingData.selectedService.name}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground text-sm">Date</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="font-medium">{bookingData.date}</span>
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground text-sm">Time</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="font-medium">{bookingData.timeSlot}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Vehicle Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-5 w-5 text-primary" />
                  Vehicle Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="make">Make</Label>
                    <Input
                      id="make"
                      placeholder="e.g., Honda"
                      value={vehicleMake}
                      onChange={(e) => setVehicleMake(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="model">Model</Label>
                    <Input
                      id="model"
                      placeholder="e.g., Civic"
                      value={vehicleModel}
                      onChange={(e) => setVehicleModel(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year">Year</Label>
                    <Input
                      id="year"
                      placeholder="e.g., 2020"
                      value={vehicleYear}
                      onChange={(e) => setVehicleYear(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="color">Color</Label>
                    <Input
                      id="color"
                      placeholder="e.g., Black"
                      value={vehicleColor}
                      onChange={(e) => setVehicleColor(e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Location (for home service) */}
            {bookingData.serviceType === "home" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Service Location
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Label htmlFor="address">Your Address</Label>
                    <Textarea
                      id="address"
                      placeholder="Enter your complete address"
                      value={clientAddress}
                      onChange={(e) => setClientAddress(e.target.value)}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Add-ons */}
            <Card>
              <CardHeader>
                <CardTitle>Add-ons & Extras</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Enhance your service with these optional add-ons
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {availableAddons.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex items-start space-x-3 p-4 rounded-lg border hover:border-primary transition-colors cursor-pointer"
                      onClick={() => handleAddonToggle(addon.id)}
                    >
                      <Checkbox
                        id={addon.id}
                        checked={selectedAddons.includes(addon.id)}
                        onCheckedChange={() => handleAddonToggle(addon.id)}
                      />
                      <div className="flex-1">
                        <Label
                          htmlFor={addon.id}
                          className="font-medium cursor-pointer"
                        >
                          {addon.name}
                        </Label>
                        <p className="text-sm text-primary font-semibold mt-1">
                          +₦{addon.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Special Instructions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Special Instructions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Any special requests or instructions for the service team..."
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  rows={4}
                />
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={paymentMethod} onValueChange={(value: any) => setPaymentMethod(value)}>
                  <div className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-muted/50 cursor-pointer">
                    <RadioGroupItem value="after" id="after" />
                    <Label htmlFor="after" className="flex items-center gap-2 cursor-pointer flex-1">
                      <Wallet className="h-4 w-4 text-primary" />
                      <span>Pay After Service</span>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-muted/50 cursor-pointer">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                      <CreditCard className="h-4 w-4 text-primary" />
                      <span>Credit/Debit Card</span>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-muted/50 cursor-pointer">
                    <RadioGroupItem value="mobile" id="mobile" />
                    <Label htmlFor="mobile" className="flex items-center gap-2 cursor-pointer flex-1">
                      <Phone className="h-4 w-4 text-primary" />
                      <span>Mobile Payment</span>
                    </Label>
                  </div>
                </RadioGroup>

                {/* Card Details */}
                {paymentMethod === "card" && (
                  <div className="space-y-4 pt-4 border-t">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvc">CVC</Label>
                        <Input
                          id="cvc"
                          placeholder="123"
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:sticky lg:top-24 space-y-4 h-fit">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service</span>
                    <span className="font-medium">
                      ₦{bookingData.selectedService.price.toLocaleString()}
                    </span>
                  </div>
                  
                  {selectedAddons.length > 0 && (
                    <>
                      <Separator />
                      <div className="space-y-2">
                        <span className="text-sm font-medium">Add-ons:</span>
                        {selectedAddons.map((addonId) => {
                          const addon = availableAddons.find(a => a.id === addonId);
                          return addon ? (
                            <div key={addonId} className="flex justify-between text-sm">
                              <span className="text-muted-foreground">{addon.name}</span>
                              <span>+₦{addon.price.toLocaleString()}</span>
                            </div>
                          ) : null;
                        })}
                      </div>
                    </>
                  )}
                  
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">₦{calculateTotal().toLocaleString()}</span>
                  </div>
                </div>

                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={handleConfirmBooking}
                >
                  Confirm Booking
                </Button>

                <div className="grid grid-cols-2 gap-2 pt-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-success" />
                    <span>Secure Booking</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <RefreshCcw className="h-4 w-4 text-success" />
                    <span>Easy Refunds</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Help Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full gap-2" size="sm">
                  <Phone className="h-4 w-4" />
                  Call Us
                </Button>
                <Button variant="outline" className="w-full gap-2" size="sm">
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp Us
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
