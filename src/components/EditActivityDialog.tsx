import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Sparkles, MapPin, Utensils, Bus, Clock, DollarSign } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Activity {
  id: string;
  type: "attraction" | "restaurant" | "transportation";
  name: string;
  time: string;
  duration: string;
  cost: number;
  description: string;
}

interface EditActivityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activity: Activity | null;
  onSave: (activity: Activity) => void;
  location: string;
}

export default function EditActivityDialog({
  open,
  onOpenChange,
  activity,
  onSave,
  location
}: EditActivityDialogProps) {
  const [activeTab, setActiveTab] = useState("recommendations");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [editedActivity, setEditedActivity] = useState<Activity | null>(activity);

  // Mock AI recommendations
  const recommendations = activity ? [
    {
      id: "rec-1",
      type: activity.type,
      name: activity.type === "attraction" ? "Alternative Museum" : activity.type === "restaurant" ? "Trendy Bistro" : "Express Train",
      time: activity.time,
      duration: activity.duration,
      cost: activity.cost + 10,
      description: "AI-recommended alternative based on your preferences and budget"
    },
    {
      id: "rec-2",
      type: activity.type,
      name: activity.type === "attraction" ? "Historic Site" : activity.type === "restaurant" ? "Local Cafe" : "Taxi Service",
      time: activity.time,
      duration: activity.duration,
      cost: activity.cost - 5,
      description: "Popular choice among travelers with similar itineraries"
    },
    {
      id: "rec-3",
      type: activity.type,
      name: activity.type === "attraction" ? "Scenic Park" : activity.type === "restaurant" ? "Fine Dining" : "Bike Rental",
      time: activity.time,
      duration: activity.duration,
      cost: activity.cost + 20,
      description: "Highly rated option in the same area"
    }
  ] : [];

  const handleSearch = async () => {
    setIsSearching(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSearching(false);
  };

  const handleSave = () => {
    if (editedActivity) {
      onSave(editedActivity);
      onOpenChange(false);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "attraction": return <MapPin className="w-4 h-4" />;
      case "restaurant": return <Utensils className="w-4 h-4" />;
      case "transportation": return <Bus className="w-4 h-4" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Edit Activity</DialogTitle>
          <DialogDescription>
            Replace with AI recommendations, search for alternatives, or create a custom entry
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="recommendations" className="gap-2">
              <Sparkles className="w-4 h-4" />
              AI Suggestions
            </TabsTrigger>
            <TabsTrigger value="search" className="gap-2">
              <Search className="w-4 h-4" />
              Search
            </TabsTrigger>
            <TabsTrigger value="manual" className="gap-2">
              Manual Entry
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recommendations" className="space-y-4 mt-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">AI-Powered Recommendations</h4>
                  <p className="text-sm text-blue-700">
                    Based on your itinerary, budget, and location in {location}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {recommendations.map((rec) => (
                <Card 
                  key={rec.id} 
                  className="cursor-pointer hover:shadow-md transition-all border-2 hover:border-blue-300"
                  onClick={() => setEditedActivity({ ...rec, id: activity?.id || rec.id })}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white">
                        {getIcon(rec.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-900">{rec.name}</h4>
                            <Badge variant="secondary" className="mt-1 capitalize text-xs">
                              {rec.type}
                            </Badge>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-gray-900">${rec.cost}</div>
                            <div className="text-xs text-gray-500">{rec.duration}</div>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">{rec.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="search" className="space-y-4 mt-4">
            <div className="flex gap-2">
              <Input
                placeholder={`Search for ${activity?.type}s in ${location}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />
              <Button onClick={handleSearch} disabled={isSearching}>
                {isSearching ? "Searching..." : "Search"}
              </Button>
            </div>

            {searchQuery && (
              <div className="text-center py-8 text-gray-500">
                <Search className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Search results will appear here</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="manual" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="type">Activity Type</Label>
                <Select
                  value={editedActivity?.type}
                  onValueChange={(value: any) => 
                    setEditedActivity(prev => prev ? { ...prev, type: value } : null)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="attraction">Attraction</SelectItem>
                    <SelectItem value="restaurant">Restaurant</SelectItem>
                    <SelectItem value="transportation">Transportation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={editedActivity?.name || ""}
                  onChange={(e) => 
                    setEditedActivity(prev => prev ? { ...prev, name: e.target.value } : null)
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    value={editedActivity?.time || ""}
                    onChange={(e) => 
                      setEditedActivity(prev => prev ? { ...prev, time: e.target.value } : null)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    value={editedActivity?.duration || ""}
                    onChange={(e) => 
                      setEditedActivity(prev => prev ? { ...prev, duration: e.target.value } : null)
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cost">Cost ($)</Label>
                <Input
                  id="cost"
                  type="number"
                  value={editedActivity?.cost || 0}
                  onChange={(e) => 
                    setEditedActivity(prev => prev ? { ...prev, cost: parseInt(e.target.value) } : null)
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={editedActivity?.description || ""}
                  onChange={(e) => 
                    setEditedActivity(prev => prev ? { ...prev, description: e.target.value } : null)
                  }
                  rows={3}
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
