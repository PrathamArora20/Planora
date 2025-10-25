import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import DatePickerWithRange from "@/components/ui/date-picker-with-range";
import { MapPin, Calendar, DollarSign, Sparkles } from "lucide-react";
import { DateRange } from "react-day-picker";
import ItineraryView from "./ItineraryView";

export default function ItineraryGenerator() {
  const [location, setLocation] = useState("");
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [budget, setBudget] = useState([2000]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [itinerary, setItinerary] = useState(null);

  const handleGenerate = async () => {
    if (!location || !dateRange?.from || !dateRange?.to) return;

    setIsGenerating(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock itinerary data
    const mockItinerary = {
      location,
      dateRange,
      budget: budget[0],
      days: generateMockDays(dateRange.from, dateRange.to, budget[0])
    };
    
    setItinerary(mockItinerary);
    setIsGenerating(false);
  };

  const generateMockDays = (from: Date, to: Date, budget: number) => {
    const days = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    const dailyBudget = budget / days;
    
    return Array.from({ length: days }, (_, i) => ({
      day: i + 1,
      date: new Date(from.getTime() + i * 24 * 60 * 60 * 1000),
      activities: [
        {
          id: `${i}-1`,
          type: "attraction",
          name: i === 0 ? "City Walking Tour" : `Popular Landmark ${i + 1}`,
          time: "09:00 AM",
          duration: "2 hours",
          cost: Math.round(dailyBudget * 0.2),
          description: "Explore the historic downtown area with a guided tour"
        },
        {
          id: `${i}-2`,
          type: "restaurant",
          name: `Local Restaurant ${i + 1}`,
          time: "12:30 PM",
          duration: "1.5 hours",
          cost: Math.round(dailyBudget * 0.25),
          description: "Authentic local cuisine in a cozy atmosphere"
        },
        {
          id: `${i}-3`,
          type: "attraction",
          name: `Museum Visit ${i + 1}`,
          time: "02:30 PM",
          duration: "3 hours",
          cost: Math.round(dailyBudget * 0.15),
          description: "Discover art and culture at this renowned museum"
        },
        {
          id: `${i}-4`,
          type: "restaurant",
          name: `Dinner Spot ${i + 1}`,
          time: "07:00 PM",
          duration: "2 hours",
          cost: Math.round(dailyBudget * 0.3),
          description: "Fine dining experience with local specialties"
        },
        {
          id: `${i}-5`,
          type: "transportation",
          name: "Daily Transport Pass",
          time: "All Day",
          duration: "Full day",
          cost: Math.round(dailyBudget * 0.1),
          description: "Unlimited metro and bus access"
        }
      ]
    }));
  };

  if (itinerary) {
    return <ItineraryView itinerary={itinerary} onBack={() => setItinerary(null)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 pt-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
            AI Travel Planner
          </h1>
          <p className="text-lg text-gray-600">
            Create your perfect itinerary in seconds with AI-powered recommendations
          </p>
        </div>

        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl">Plan Your Journey</CardTitle>
            <CardDescription className="text-base">
              Tell us where you want to go and we'll create a personalized itinerary
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-3">
              <Label htmlFor="location" className="text-base font-medium flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                Destination
              </Label>
              <Input
                id="location"
                placeholder="e.g., Paris, Tokyo, New York..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="h-12 text-base border-gray-200 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-base font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                Travel Dates
              </Label>
              <DatePickerWithRange
                date={dateRange}
                setDate={setDateRange}
                className="w-full"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base font-medium flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-blue-600" />
                  Budget
                </Label>
                <span className="text-2xl font-bold text-blue-600">
                  ${budget[0].toLocaleString()}
                </span>
              </div>
              <Slider
                value={budget}
                onValueChange={setBudget}
                min={500}
                max={10000}
                step={100}
                className="py-4"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>$500</span>
                <span>$10,000</span>
              </div>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={!location || !dateRange?.from || !dateRange?.to || isGenerating}
              className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                  Generating Your Itinerary...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Itinerary
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Powered by AI • Personalized recommendations • Fully customizable</p>
        </div>
      </div>
    </div>
  );
}