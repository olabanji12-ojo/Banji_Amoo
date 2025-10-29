import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { 
  Car, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle2,
  ArrowLeft,
  X,
  Save
} from "lucide-react";
import { toast } from "sonner";

interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: string;
  plateNumber: string;
  color: string;
  isDefault: boolean;
}

// Mock data - in real app this would come from API/database
const mockVehicles: Vehicle[] = [
  {
    id: "1",
    make: "Toyota",
    model: "Camry",
    year: "2020",
    plateNumber: "ABC-123-XY",
    color: "Silver",
    isDefault: true
  },
  {
    id: "2",
    make: "Honda",
    model: "Accord",
    year: "2019",
    plateNumber: "DEF-456-ZW",
    color: "Black",
    isDefault: false
  }
];

const carMakes = [
  "Toyota", "Honda", "Mercedes-Benz", "BMW", "Audi", "Lexus", 
  "Ford", "Chevrolet", "Nissan", "Hyundai", "Kia", "Mazda",
  "Volkswagen", "Peugeot", "Renault", "Other"
];

const carColors = [
  "Black", "White", "Silver", "Gray", "Red", "Blue", 
  "Green", "Brown", "Gold", "Orange", "Yellow", "Purple"
];

const Vehicles = () => {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState<Vehicle[]>(mockVehicles);
  const [isEditing, setIsEditing] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [vehicleToDelete, setVehicleToDelete] = useState<string | null>(null);
  
  // Form state
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [color, setColor] = useState("");
  const [setAsDefault, setSetAsDefault] = useState(false);

  // Generate years (current year down to 30 years ago)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 31 }, (_, i) => (currentYear - i).toString());

  const resetForm = () => {
    setMake("");
    setModel("");
    setYear("");
    setPlateNumber("");
    setColor("");
    setSetAsDefault(vehicles.length === 0); // Auto-check if first vehicle
    setIsEditing(false);
    setEditingVehicle(null);
  };

  const handleAddVehicle = () => {
    if (!make || !model || !year || !plateNumber) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newVehicle: Vehicle = {
      id: Date.now().toString(),
      make,
      model,
      year,
      plateNumber: plateNumber.toUpperCase(),
      color,
      isDefault: setAsDefault || vehicles.length === 0
    };

    // If setting as default, remove default from others
    const updatedVehicles = newVehicle.isDefault
      ? vehicles.map(v => ({ ...v, isDefault: false }))
      : vehicles;

    setVehicles([newVehicle, ...updatedVehicles]);
    toast.success("Vehicle added successfully!");
    resetForm();
  };

  const handleEditVehicle = () => {
    if (!make || !model || !year || !plateNumber || !editingVehicle) {
      toast.error("Please fill in all required fields");
      return;
    }

    const updatedVehicle: Vehicle = {
      ...editingVehicle,
      make,
      model,
      year,
      plateNumber: plateNumber.toUpperCase(),
      color,
      isDefault: setAsDefault
    };

    const updatedVehicles = vehicles.map(v => {
      if (v.id === editingVehicle.id) {
        return updatedVehicle;
      }
      // If updating to default, remove default from others
      if (setAsDefault && v.isDefault) {
        return { ...v, isDefault: false };
      }
      return v;
    });

    setVehicles(updatedVehicles);
    toast.success("Vehicle updated successfully!");
    resetForm();
  };

  const startEditVehicle = (vehicle: Vehicle) => {
    setIsEditing(true);
    setEditingVehicle(vehicle);
    setMake(vehicle.make);
    setModel(vehicle.model);
    setYear(vehicle.year);
    setPlateNumber(vehicle.plateNumber);
    setColor(vehicle.color);
    setSetAsDefault(vehicle.isDefault);
    
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteVehicle = () => {
    if (!vehicleToDelete) return;

    const vehicleToRemove = vehicles.find(v => v.id === vehicleToDelete);
    const updatedVehicles = vehicles.filter(v => v.id !== vehicleToDelete);

    // If deleting default vehicle and others exist, make first one default
    if (vehicleToRemove?.isDefault && updatedVehicles.length > 0) {
      updatedVehicles[0].isDefault = true;
    }

    setVehicles(updatedVehicles);
    toast.success("Vehicle deleted successfully");
    setDeleteDialogOpen(false);
    setVehicleToDelete(null);
  };

  const confirmDelete = (vehicleId: string) => {
    setVehicleToDelete(vehicleId);
    setDeleteDialogOpen(true);
  };

  const handleSetDefault = (vehicleId: string) => {
    const updatedVehicles = vehicles.map(v => ({
      ...v,
      isDefault: v.id === vehicleId
    }));
    setVehicles(updatedVehicles);
    toast.success("Default vehicle updated");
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
            <span className="hidden sm:inline">Back</span>
          </Button>
          <h1 className="text-lg font-semibold">My Vehicles</h1>
          <div className="w-20" />
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Vehicle List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Your Vehicles</h2>
                <p className="text-muted-foreground">
                  Manage your saved vehicles for faster bookings
                </p>
              </div>
              {vehicles.length > 0 && (
                <Badge variant="secondary">
                  {vehicles.length} {vehicles.length === 1 ? 'vehicle' : 'vehicles'}
                </Badge>
              )}
            </div>

            {/* Empty State */}
            {vehicles.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="rounded-full bg-muted p-6 mb-4">
                    <Car className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No vehicles added yet</h3>
                  <p className="text-muted-foreground mb-6 max-w-sm">
                    Add your first vehicle to speed up your booking process and manage multiple cars easily
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Use the form on the right to add a vehicle</span>
                    <span className="hidden lg:inline">→</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Vehicle Cards */}
            {vehicles.length > 0 && (
              <div className="space-y-4">
                {vehicles.map((vehicle) => (
                  <Card 
                    key={vehicle.id}
                    className={`transition-all hover:shadow-md ${
                      vehicle.isDefault ? 'border-l-4 border-l-primary' : ''
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        {/* Vehicle Icon */}
                        <div className="rounded-full bg-primary/10 p-3">
                          <Car className="h-6 w-6 text-primary" />
                        </div>

                        {/* Vehicle Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <div>
                              <h3 className="text-lg font-semibold">
                                {vehicle.year} {vehicle.make} {vehicle.model}
                              </h3>
                              {vehicle.isDefault && (
                                <Badge variant="default" className="mt-1">
                                  <CheckCircle2 className="h-3 w-3 mr-1" />
                                  Default Vehicle
                                </Badge>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
                            <div>
                              <span className="font-medium">Plate Number:</span>
                              <p className="text-foreground font-mono mt-0.5">
                                {vehicle.plateNumber}
                              </p>
                            </div>
                            {vehicle.color && (
                              <div>
                                <span className="font-medium">Color:</span>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <div 
                                    className="w-4 h-4 rounded-full border-2"
                                    style={{ 
                                      backgroundColor: vehicle.color.toLowerCase() 
                                    }}
                                  />
                                  <span className="text-foreground">{vehicle.color}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => startEditVehicle(vehicle)}
                            title="Edit vehicle"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => confirmDelete(vehicle.id)}
                            title="Delete vehicle"
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>

                      {/* Set as Default Button */}
                      {!vehicle.isDefault && (
                        <div className="mt-4 pt-4 border-t">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSetDefault(vehicle.id)}
                            className="w-full sm:w-auto"
                          >
                            <CheckCircle2 className="h-4 w-4 mr-2" />
                            Set as Default
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Add/Edit Vehicle Form */}
          <div className="lg:sticky lg:top-24 h-fit">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>
                    {isEditing ? 'Edit Vehicle' : 'Add New Vehicle'}
                  </span>
                  {isEditing && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={resetForm}
                      title="Cancel editing"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Make */}
                <div className="space-y-2">
                  <Label htmlFor="make">
                    Make <span className="text-destructive">*</span>
                  </Label>
                  <Select value={make} onValueChange={setMake}>
                    <SelectTrigger id="make">
                      <SelectValue placeholder="Select make" />
                    </SelectTrigger>
                    <SelectContent>
                      {carMakes.map((carMake) => (
                        <SelectItem key={carMake} value={carMake}>
                          {carMake}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Model */}
                <div className="space-y-2">
                  <Label htmlFor="model">
                    Model <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="model"
                    placeholder="e.g., Camry, Accord, C-Class"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                  />
                </div>

                {/* Year */}
                <div className="space-y-2">
                  <Label htmlFor="year">
                    Year <span className="text-destructive">*</span>
                  </Label>
                  <Select value={year} onValueChange={setYear}>
                    <SelectTrigger id="year">
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((y) => (
                        <SelectItem key={y} value={y}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Plate Number */}
                <div className="space-y-2">
                  <Label htmlFor="plateNumber">
                    Plate Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="plateNumber"
                    placeholder="ABC-123-XY"
                    value={plateNumber}
                    onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                    className="font-mono"
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter your license plate number
                  </p>
                </div>

                {/* Color */}
                <div className="space-y-2">
                  <Label htmlFor="color">Color (Optional)</Label>
                  <Select value={color} onValueChange={setColor}>
                    <SelectTrigger id="color">
                      <SelectValue placeholder="Select color" />
                    </SelectTrigger>
                    <SelectContent>
                      {carColors.map((carColor) => (
                        <SelectItem key={carColor} value={carColor}>
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-4 h-4 rounded-full border-2"
                              style={{ backgroundColor: carColor.toLowerCase() }}
                            />
                            {carColor}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Set as Default Checkbox */}
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="default"
                    checked={setAsDefault}
                    onChange={(e) => setSetAsDefault(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300"
                    disabled={vehicles.length === 0 && !isEditing}
                  />
                  <Label htmlFor="default" className="cursor-pointer">
                    Set as default vehicle
                  </Label>
                </div>

                {/* Submit Button */}
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={isEditing ? handleEditVehicle : handleAddVehicle}
                >
                  {isEditing ? (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Update Vehicle
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Vehicle
                    </>
                  )}
                </Button>

                {isEditing && (
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={resetForm}
                  >
                    Cancel
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Vehicle?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this vehicle
              from your saved vehicles.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteVehicle}
              className="bg-destructive hover:bg-destructive/90"
            >
              Yes, Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Vehicles;