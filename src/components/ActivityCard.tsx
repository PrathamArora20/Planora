import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Utensils, Bus, Clock, DollarSign, X, GripVertical, Pencil } from "lucide-react";

interface Activity {
  id: string;
  type: "attraction" | "restaurant" | "transportation";
  name: string;
  time: string;
  duration: string;
  cost: number;
  description: string;
}

interface ActivityCardProps {
  activity: Activity;
  isEditMode?: boolean;
  onRemove?: () => void;
  onEdit?: () => void;
  isDraggable?: boolean;
}

export default function ActivityCard({ 
  activity, 
  isEditMode = false, 
  onRemove,
  onEdit,
  isDraggable = false 
}: ActivityCardProps) {
  const getIcon = () => {
    switch (activity.type) {
      case "attraction":
        return <MapPin className="w-5 h-5" />;
      case "restaurant":
        return <Utensils className="w-5 h-5" />;
      case "transportation":
        return <Bus className="w-5 h-5" />;
    }
  };

  const getColor = () => {
    switch (activity.type) {
      case "attraction":
        return "from-blue-500 to-blue-600";
      case "restaurant":
        return "from-orange-500 to-orange-600";
      case "transportation":
        return "from-green-500 to-green-600";
    }
  };

  const getBadgeColor = () => {
    switch (activity.type) {
      case "attraction":
        return "bg-blue-100 text-blue-700 hover:bg-blue-100";
      case "restaurant":
        return "bg-orange-100 text-orange-700 hover:bg-orange-100";
      case "transportation":
        return "bg-green-100 text-green-700 hover:bg-green-100";
    }
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 border-gray-200 bg-white overflow-hidden">
      <CardContent className="p-0">
        <div className="flex">
          {/* Color Bar */}
          <div className={`w-1.5 bg-gradient-to-b ${getColor()}`} />
          
          <div className="flex-1 p-5">
            <div className="flex items-start gap-4">
              {/* Drag Handle */}
              {isEditMode && isDraggable && (
                <div className="cursor-move text-gray-400 hover:text-gray-600 pt-1">
                  <GripVertical className="w-5 h-5" />
                </div>
              )}

              {/* Icon */}
              <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${getColor()} flex items-center justify-center text-white shadow-md`}>
                {getIcon()}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">
                      {activity.name}
                    </h3>
                    <Badge variant="secondary" className={`${getBadgeColor()} capitalize text-xs`}>
                      {activity.type}
                    </Badge>
                  </div>
                  <div className="flex gap-1">
                    {onEdit && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={onEdit}
                        className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 -mt-1"
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                    )}
                    {isEditMode && onRemove && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={onRemove}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 -mt-1"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {activity.description}
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{activity.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-medium">Duration:</span>
                    <span>{activity.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold text-gray-700">
                    <DollarSign className="w-4 h-4" />
                    <span>${activity.cost}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}