import { Card } from "@/components/ui/card";
import { ArrowDown, Car, Train, Bus, Bike, MapPin } from "lucide-react";

interface CommuteLineProps {
  duration: string;
  distance: string;
  mode: "car" | "train" | "bus" | "bike" | "walk";
  cost?: number;
}

export default function CommuteLine({ 
  duration = "15 min", 
  distance = "2.5 km", 
  mode = "car",
  cost = 5
}: CommuteLineProps) {
  const getIcon = () => {
    switch (mode) {
      case "car": return <Car className="w-4 h-4" />;
      case "train": return <Train className="w-4 h-4" />;
      case "bus": return <Bus className="w-4 h-4" />;
      case "bike": return <Bike className="w-4 h-4" />;
      case "walk": return <MapPin className="w-4 h-4" />;
    }
  };

  const getModeColor = () => {
    switch (mode) {
      case "car": return "text-blue-600 bg-blue-50";
      case "train": return "text-purple-600 bg-purple-50";
      case "bus": return "text-green-600 bg-green-50";
      case "bike": return "text-orange-600 bg-orange-50";
      case "walk": return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div className="flex items-center justify-center py-3 relative">
      {/* Vertical Line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-300" />
      
      {/* Commute Info Card */}
      <Card className="relative z-10 bg-white border-2 border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="px-4 py-2 flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full ${getModeColor()} flex items-center justify-center`}>
            {getIcon()}
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5">
              <ArrowDown className="w-3.5 h-3.5 text-gray-400" />
              <span className="font-medium text-gray-700">{duration}</span>
            </div>
            <div className="text-gray-500">•</div>
            <span className="text-gray-600">{distance}</span>
            {cost > 0 && (
              <>
                <div className="text-gray-500">•</div>
                <span className="font-semibold text-gray-700">${cost}</span>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
