import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Heart, Car, Award } from "lucide-react";

const stats = [
  {
    title: "Upcoming Bookings",
    value: "3",
    icon: Calendar,
  },
  {
    title: "Favorite Carwashes",
    value: "7",
    icon: Heart,
  },
  {
    title: "Total Visits",
    value: "24",
    icon: Car,
  },
  {
    title: "Rewards Points",
    value: "450 pts",
    icon: Award,
  },
];

export const DashboardStats = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
