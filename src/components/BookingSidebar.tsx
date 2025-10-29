import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, MapPin, Calendar as CalendarIcon, Home, Building2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface BookingSidebarProps {
  startingPrice: number;
  services: Array<{
    name: string;
    description: string;
    price: number;
    features: string[];
  }>;
  phone: string;
}

const BookingSidebar = ({ startingPrice, services, phone }: BookingSidebarProps) => {
  const navigate = useNavigate();
  const [serviceType, setServiceType] = useState<"onsite" | "home">("onsite");
  const [selectedService, setSelectedService] = useState("");
  const [date, setDate] = useState<Date>();
  const [timeSlot, setTimeSlot] = useState("");

  const timeSlots = [
    "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", 
    "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", 
    "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"
  ];

  const handleQuickBooking = () => {
    if (!selectedService || !date || !timeSlot) {
      alert("Please select service, date, and time slot");
      return;
    }

    const bookingData = {
      serviceType,
      selectedService: services.find(s => s.name === selectedService),
      date: format(date, "yyyy-MM-dd"),
      timeSlot,
    };

    // Navigate to booking page with state
    navigate("/booking", { state: bookingData });
  };

  return (
    <div className="lg:sticky lg:top-24 space-y-4">
      <Card className="border-2">
        <CardHeader className="pb-4">
          <CardTitle>Quick Booking</CardTitle>
          <p className="text-sm text-muted-foreground">
            Starting from ₦{startingPrice.toLocaleString()}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Service Type */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Service Type</Label>
            <RadioGroup value={serviceType} onValueChange={(value: any) => setServiceType(value)}>
              <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer">
                <RadioGroupItem value="onsite" id="onsite" />
                <Label htmlFor="onsite" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Building2 className="h-4 w-4 text-primary" />
                  <span>On-site Service</span>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer">
                <RadioGroupItem value="home" id="home" />
                <Label htmlFor="home" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Home className="h-4 w-4 text-primary" />
                  <span>Home Service</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Select Service */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Select Service</Label>
            <Select value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a service" />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service.name} value={service.name}>
                    <div className="flex items-center justify-between w-full">
                      <span>{service.name}</span>
                      <span className="ml-2 text-primary font-semibold">
                        ₦{service.price.toLocaleString()}
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date Picker */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Select Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time Slot */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Time Slot</Label>
            <Select value={timeSlot} onValueChange={setTimeSlot}>
              <SelectTrigger>
                <SelectValue placeholder="Choose time" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((slot) => (
                  <SelectItem key={slot} value={slot}>
                    {slot}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button 
            className="w-full" 
            size="lg"
            onClick={handleQuickBooking}
          >
            Continue to Booking
          </Button>
        </CardContent>
      </Card>

      {/* Contact Card */}
      <Card>
        <CardContent className="pt-6 space-y-3">
          <Button variant="outline" className="w-full gap-2" asChild>
            <a href={`tel:${phone}`}>
              <Phone className="h-4 w-4" />
              Call Us
            </a>
          </Button>
          <Button variant="outline" className="w-full gap-2">
            <MapPin className="h-4 w-4" />
            Get Directions
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default BookingSidebar;
