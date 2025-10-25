import { useState } from "react";
import ActivityCard from "./ActivityCard";
import CommuteLine from "./CommuteLine";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface Activity {
  id: string;
  type: "attraction" | "restaurant" | "transportation";
  name: string;
  time: string;
  duration: string;
  cost: number;
  description: string;
}

interface Day {
  day: number;
  date: Date;
  activities: Activity[];
}

interface DayTimelineProps {
  day: Day;
  dayIndex: number;
  isEditMode: boolean;
  onRemoveActivity: (dayIndex: number, activityId: string) => void;
  onEditActivity: (dayIndex: number, activityId: string) => void;
  onReorderActivity: (dayIndex: number, fromIndex: number, toIndex: number) => void;
}

export default function DayTimeline({
  day,
  dayIndex,
  isEditMode,
  onRemoveActivity,
  onEditActivity,
  onReorderActivity
}: DayTimelineProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    
    onReorderActivity(dayIndex, draggedIndex, index);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  // Mock commute data between activities
  const getCommute = (index: number) => {
    const modes: Array<"car" | "train" | "bus" | "bike" | "walk"> = ["car", "train", "bus", "bike", "walk"];
    const durations = ["10 min", "15 min", "20 min", "25 min", "5 min"];
    const distances = ["1.5 km", "2.3 km", "3.1 km", "0.8 km", "4.2 km"];
    
    return {
      mode: modes[index % modes.length],
      duration: durations[index % durations.length],
      distance: distances[index % distances.length],
      cost: Math.floor(Math.random() * 10) + 3
    };
  };

  const totalDayCost = day.activities.reduce((sum, activity) => sum + activity.cost, 0);

  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Day {day.day} Schedule
          </h2>
          <p className="text-gray-600 mt-1">
            {day.activities.length} activities • ${totalDayCost.toLocaleString()} estimated
          </p>
        </div>
        {isEditMode && (
          <Button variant="outline" className="gap-2">
            <Plus className="w-4 h-4" />
            Add Activity
          </Button>
        )}
      </div>

      <div className="space-y-0">
        {day.activities.map((activity, index) => (
          <div key={activity.id}>
            <div
              draggable={isEditMode}
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              className={`transition-opacity ${draggedIndex === index ? "opacity-50" : "opacity-100"}`}
            >
              <ActivityCard
                activity={activity}
                isEditMode={isEditMode}
                isDraggable={isEditMode}
                onEdit={() => onEditActivity(dayIndex, activity.id)}
                onRemove={() => onRemoveActivity(dayIndex, activity.id)}
              />
            </div>
            
            {/* Show commute line between activities (except after last activity) */}
            {index < day.activities.length - 1 && activity.type !== "transportation" && (
              <CommuteLine {...getCommute(index)} />
            )}
          </div>
        ))}
      </div>

      {day.activities.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <p className="text-lg">No activities scheduled for this day</p>
          {isEditMode && (
            <Button variant="outline" className="mt-4 gap-2">
              <Plus className="w-4 h-4" />
              Add First Activity
            </Button>
          )}
        </div>
      )}
    </div>
  );
}