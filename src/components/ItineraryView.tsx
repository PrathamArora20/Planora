import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Calendar, DollarSign, MapPin, Edit3 } from "lucide-react";
import { format } from "date-fns";
import DayTimeline from "./DayTimeline";
import EditActivityDialog from "./EditActivityDialog";

export default function ItineraryView({ itinerary, onBack }) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [days, setDays] = useState(itinerary.days);
  const [selectedDay, setSelectedDay] = useState(0);
  const [editingActivity, setEditingActivity] = useState<{ dayIndex: number; activity: any } | null>(null);

  const totalCost = days.reduce((sum, day) => 
    sum + day.activities.reduce((daySum, activity) => daySum + activity.cost, 0), 0
  );

  const handleRemoveActivity = (dayIndex: number, activityId: string) => {
    const newDays = [...days];
    newDays[dayIndex].activities = newDays[dayIndex].activities.filter(
      activity => activity.id !== activityId
    );
    setDays(newDays);
  };

  const handleEditActivity = (dayIndex: number, activityId: string) => {
    const activity = days[dayIndex].activities.find(a => a.id === activityId);
    if (activity) {
      setEditingActivity({ dayIndex, activity });
    }
  };

  const handleSaveActivity = (updatedActivity: any) => {
    if (editingActivity) {
      const newDays = [...days];
      const activityIndex = newDays[editingActivity.dayIndex].activities.findIndex(
        a => a.id === updatedActivity.id
      );
      if (activityIndex !== -1) {
        newDays[editingActivity.dayIndex].activities[activityIndex] = updatedActivity;
        setDays(newDays);
      }
      setEditingActivity(null);
    }
  };

  const handleReorderActivity = (dayIndex: number, fromIndex: number, toIndex: number) => {
    const newDays = [...days];
    const [removed] = newDays[dayIndex].activities.splice(fromIndex, 1);
    newDays[dayIndex].activities.splice(toIndex, 0, removed);
    setDays(newDays);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 hover:bg-white/50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Planning
          </Button>

          <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  {itinerary.location}
                </h1>
                <div className="flex flex-wrap gap-4 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {format(itinerary.dateRange.from, "MMM dd")} - {format(itinerary.dateRange.to, "MMM dd, yyyy")}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    <span>Budget: ${itinerary.budget.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{days.length} Days</span>
                  </div>
                </div>
              </div>
              <Button
                onClick={() => setIsEditMode(!isEditMode)}
                variant={isEditMode ? "default" : "outline"}
                className="gap-2"
              >
                <Edit3 className="w-4 h-4" />
                {isEditMode ? "Done Editing" : "Edit Itinerary"}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <div className="text-sm text-blue-700 font-medium mb-1">Total Activities</div>
                <div className="text-3xl font-bold text-blue-900">
                  {days.reduce((sum, day) => sum + day.activities.length, 0)}
                </div>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                <div className="text-sm text-purple-700 font-medium mb-1">Estimated Cost</div>
                <div className="text-3xl font-bold text-purple-900">
                  ${totalCost.toLocaleString()}
                </div>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <div className="text-sm text-green-700 font-medium mb-1">Budget Remaining</div>
                <div className="text-3xl font-bold text-green-900">
                  ${(itinerary.budget - totalCost).toLocaleString()}
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Day Tabs */}
        <Tabs value={selectedDay.toString()} onValueChange={(v) => setSelectedDay(parseInt(v))}>
          <TabsList className="bg-white/80 backdrop-blur p-1 h-auto flex-wrap justify-start mb-6">
            {days.map((day, index) => (
              <TabsTrigger
                key={index}
                value={index.toString()}
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white px-6 py-3"
              >
                <div className="text-left">
                  <div className="font-semibold">Day {day.day}</div>
                  <div className="text-xs opacity-80">{format(day.date, "MMM dd")}</div>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {days.map((day, dayIndex) => (
            <TabsContent key={dayIndex} value={dayIndex.toString()} className="mt-0">
              <DayTimeline
                day={day}
                dayIndex={dayIndex}
                isEditMode={isEditMode}
                onRemoveActivity={handleRemoveActivity}
                onEditActivity={handleEditActivity}
                onReorderActivity={handleReorderActivity}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <EditActivityDialog
        open={editingActivity !== null}
        onOpenChange={(open) => !open && setEditingActivity(null)}
        activity={editingActivity?.activity || null}
        onSave={handleSaveActivity}
        location={itinerary.location}
      />
    </div>
  );
}