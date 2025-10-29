import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Clock,
  CheckCircle2,
  XCircle,
  Calendar,
  MapPin,
  Car,
  Star,
  MessageSquare,
  Phone,
  Search,
} from "lucide-react";

type BookingStatus = "Pending" | "Upcoming" | "Completed" | "Cancelled";

interface Booking {
  id: string;
  carwashName: string;
  bookingId: string;
  status: BookingStatus;
  service: string;
  date: string;
  time: string;
  type: "Home Service" | "Slot Booking";
  address?: string;
  price: number;
  carwashPhotoUrl: string;
}

const bookings: Booking[] = [
  {
    id: "1",
    carwashName: "Sparkle Clean",
    bookingId: "#BR12345",
    status: "Pending",
    service: "Premium Detail",
    date: "Oct 25, 2025",
    time: "2:00 PM",
    type: "Home Service",
    address: "123, Main Street, Ikeja, Lagos",
    price: 5500,
    carwashPhotoUrl: "/src/assets/real-time.jpg",
  },
  {
    id: "2",
    carwashName: "Auto Gleam",
    bookingId: "#BR12346",
    status: "Upcoming",
    service: "Full Body Wash",
    date: "Oct 28, 2025",
    time: "10:00 AM",
    type: "Slot Booking",
    price: 3000,
    carwashPhotoUrl: "/src/assets/home-service.jpg",
  },
  {
    id: "3",
    carwashName: "CarLovers",
    bookingId: "#BR12347",
    status: "Completed",
    service: "Interior Deep Clean",
    date: "Sep 15, 2025",
    time: "1:00 PM",
    type: "Slot Booking",
    price: 8000,
    carwashPhotoUrl: "/src/assets/trusted-verified.jpg",
  },
  {
    id: "4",
    carwashName: "Quick Wash",
    bookingId: "#BR12348",
    status: "Cancelled",
    service: "Basic Wash",
    date: "Oct 20, 2025",
    time: "4:00 PM",
    type: "Home Service",
    address: "45, Allen Avenue, Ikeja, Lagos",
    price: 2500,
    carwashPhotoUrl: "/src/assets/flexible-booking.jpg",
  },
  {
    id: "5",
    carwashName: "Auto Gleam",
    bookingId: "#BR12349",
    status: "Upcoming",
    service: "Full Body Wash",
    date: "Oct 28, 2025",
    time: "10:00 AM",
    type: "Slot Booking",
    price: 3000,
    carwashPhotoUrl: "/src/assets/home-service.jpg",
  },
];

const statusConfig = {
  Pending: {
    icon: <Clock className="h-4 w-4" />,
    textColor: "text-orange-500",
    bgColor: "bg-orange-100",
    borderColor: "border-orange-500",
    badgeText: "⏳ PENDING",
  },
  Upcoming: {
    icon: <CheckCircle2 className="h-4 w-4" />,
    textColor: "text-blue-500",
    bgColor: "bg-blue-100",
    borderColor: "border-blue-500",
    badgeText: "✓ CONFIRMED",
  },
  Completed: {
    icon: <CheckCircle2 className="h-4 w-4" />,
    textColor: "text-gray-500",
    bgColor: "bg-gray-100",
    borderColor: "border-gray-500",
    badgeText: "✓ COMPLETED",
  },
  Cancelled: {
    icon: <XCircle className="h-4 w-4" />,
    textColor: "text-red-500",
    bgColor: "bg-red-100",
    borderColor: "border-red-500",
    badgeText: "✗ DECLINED",
  },
};

const BookingCard = ({ booking }: { booking: Booking }) => {
  const config = statusConfig[booking.status];

  const getActionButtons = (status: BookingStatus) => {
    switch (status) {
      case "Pending":
        return (
          <>
            <Button variant="outline" size="sm" className="flex-1 sm:flex-none">View Details</Button>
            <Button variant="ghost" size="sm" className="flex-1 sm:flex-none text-red-600 hover:text-red-700">Cancel</Button>
          </>
        );
      case "Upcoming":
        return (
          <>
            <Button variant="outline" size="sm" className="flex-1 sm:flex-none">View Details</Button>
            <Button variant="outline" size="sm" className="hidden sm:inline-flex">Get Directions</Button>
            <Button variant="ghost" size="sm" className="flex-1 sm:flex-none text-red-600 hover:text-red-700">Cancel</Button>
          </>
        );
      case "Completed":
        return (
          <>
            <Button variant="default" size="sm" className="flex-1 sm:flex-none">Leave Review</Button>
            <Button variant="outline" size="sm" className="flex-1 sm:flex-none">Book Again</Button>
          </>
        );
      case "Cancelled":
        return (
          <>
            <Button variant="outline" size="sm" className="flex-1 sm:flex-none">Request Again</Button>
            <Button variant="default" size="sm" className="flex-1 sm:flex-none">Find Another</Button>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow duration-300 rounded-xl">
      <CardContent className="p-3 sm:p-5">
        {/* Mobile: Stack layout, Desktop: Row layout */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-5">
          {/* Image and Header Section */}
          <div className="flex gap-3 sm:w-auto">
            <img
              src={booking.carwashPhotoUrl}
              alt={booking.carwashName}
              className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg flex-shrink-0"
            />
            <div className="flex-1 sm:hidden">
              <div className="flex justify-between items-start gap-2">
                <div className="min-w-0">
                  <h3 className="font-bold text-base truncate">{booking.carwashName}</h3>
                  <p className="text-xs text-muted-foreground">{booking.bookingId}</p>
                </div>
                <Badge className={cn("text-xs font-bold whitespace-nowrap flex-shrink-0", config.bgColor, config.textColor)}>
                  {config.badgeText}
                </Badge>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1">
            {/* Desktop Header */}
            <div className="hidden sm:flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-lg">{booking.carwashName}</h3>
                <p className="text-sm text-muted-foreground">{booking.bookingId}</p>
              </div>
              <Badge className={cn("text-xs font-bold", config.bgColor, config.textColor)}>
                {config.badgeText}
              </Badge>
            </div>

            {/* Booking Details */}
            <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm mb-3">
              <p><span className="font-semibold">Service:</span> {booking.service}</p>
              <p><span className="font-semibold">Date/Time:</span> {booking.date} at {booking.time}</p>
              <p><span className="font-semibold">Type:</span> {booking.type}</p>
              {booking.type === "Home Service" && booking.address && (
                <p className="line-clamp-1 sm:line-clamp-none"><span className="font-semibold">Address:</span> {booking.address}</p>
              )}
            </div>

            {/* Price and Actions */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
              <p className="text-lg sm:text-xl font-bold text-blue-600">₦{booking.price.toLocaleString()}</p>
              <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                {getActionButtons(booking.status)}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const EmptyState = ({ status }: { status: BookingStatus }) => {
  const messages = {
    Pending: {
      icon: <Clock size={60} className="sm:w-20 sm:h-20 text-gray-400" />,
      heading: "No pending bookings",
      text: "You have no booking requests awaiting a response.",
    },
    Upcoming: {
      icon: <Calendar size={60} className="sm:w-20 sm:h-20 text-gray-400" />,
      heading: "No upcoming bookings",
      text: "You have no confirmed bookings right now.",
    },
    Completed: {
      icon: <CheckCircle2 size={60} className="sm:w-20 sm:h-20 text-gray-400" />,
      heading: "No completed bookings",
      text: "You haven't completed any bookings yet.",
    },
    Cancelled: {
      icon: <XCircle size={60} className="sm:w-20 sm:h-20 text-gray-400" />,
      heading: "No cancelled bookings",
      text: "You have no cancelled or declined bookings.",
    },
  };
  const message = messages[status];

  return (
    <div className="text-center py-12 sm:py-16 px-4 sm:px-6 border-2 border-dashed rounded-xl">
      <div className="flex justify-center mb-4">{message.icon}</div>
      <h2 className="text-lg sm:text-xl font-semibold mb-2">{message.heading}</h2>
      <p className="text-sm sm:text-base text-muted-foreground mb-6">{message.text}</p>
      <Button>
        <Search className="mr-2 h-4 w-4" /> Find a Carwash
      </Button>
    </div>
  );
};

const MyBookingsPage = () => {
  const [activeTab, setActiveTab] = useState<BookingStatus>("Pending");

  const tabs: BookingStatus[] = ["Pending", "Upcoming", "Completed", "Cancelled"];
  
  const filteredBookings = bookings.filter(b => b.status === activeTab);
  const bookingCounts = tabs.reduce((acc, tab) => {
    acc[tab] = bookings.filter(b => b.status === tab).length;
    return acc;
  }, {} as Record<BookingStatus, number>);

  return (
    <div className="bg-gray-50/50 min-h-screen">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold">My Bookings</h1>
          <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground mt-2 overflow-x-auto pb-1">
            <span className="whitespace-nowrap">Pending ({bookingCounts.Pending})</span>
            <span className="text-blue-600 whitespace-nowrap">Upcoming ({bookingCounts.Upcoming})</span>
            <span className="whitespace-nowrap">Completed ({bookingCounts.Completed})</span>
          </div>
        </div>

        {/* Tab Navigation - Horizontal scroll on mobile */}
        <div className="border-b mb-4 sm:mb-6 -mx-3 sm:mx-0 px-3 sm:px-0">
          <div className="flex space-x-4 sm:space-x-8 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "pb-2 border-b-2 font-semibold flex items-center gap-2 whitespace-nowrap flex-shrink-0 text-sm sm:text-base",
                  activeTab === tab
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                )}
              >
                {tab}
                <Badge className={cn(
                  "text-xs",
                  activeTab === tab ? "bg-blue-100 text-blue-600" : "bg-gray-200 text-gray-600"
                )}>
                  {bookingCounts[tab]}
                </Badge>
              </button>
            ))}
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-3 sm:space-y-4">
          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))
          ) : (
            <EmptyState status={activeTab} />
          )}
        </div>
      </div>
    </div>
  );
};

export default MyBookingsPage;