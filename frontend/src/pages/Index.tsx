import { WorkoutSection } from "@/components/WorkoutSection";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [warmUpChecked, setWarmUpChecked] = useState<Set<number>>(new Set());
  const [mainWorkoutChecked, setMainWorkoutChecked] = useState<Set<number>>(new Set());

  const toggleWarmUp = (index: number) => {
    const newChecked = new Set(warmUpChecked);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setWarmUpChecked(newChecked);
  };

  const toggleMainWorkout = (index: number) => {
    const newChecked = new Set(mainWorkoutChecked);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setMainWorkoutChecked(newChecked);
  };

  const handleReset = () => {
    setWarmUpChecked(new Set());
    setMainWorkoutChecked(new Set());
    toast({
      title: "Workout reset!",
      description: "All exercises cleared. Ready for your next session.",
    });
  };
  const warmUpExercises = [
    { name: "Jump rope (light pace)", details: "2 min" },
    { name: "Arm circles + leg swings", details: "30 sec each" },
    { name: "High knees", details: "30 sec" },
    { name: "Hip rotations", details: "20 reps" },
  ];

  const mainWorkout = [
    { name: "Push-ups", details: "4 × 10–15 reps" },
    { name: "Bodyweight squats", details: "4 × 20 reps" },
    { name: "Pike push-ups (shoulders)", details: "3 × 10 reps" },
    { name: "Lunges", details: "3 × 12 each leg" },
    { name: "Inverted rows under table / towel rows", details: "3 × 10 reps (optional)" },
    { name: "Plank", details: "3 × 1 min" },
    { name: "Leg raises", details: "3 × 15 reps" },
  ];

  const finisher = [
    { name: "Jump rope (fast pace)", details: "1 min" },
    { name: "Push-ups", details: "10 reps" },
    { name: "Squats", details: "20 reps" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <img src="/fitness.png" alt="Fitness Logo" className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Home Workout</h1>
              <p className="text-muted-foreground text-sm">Your daily training routine</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-12">
          {/* Warm-Up Section */}
          <WorkoutSection 
            title="Warm-Up" 
            exercises={warmUpExercises} 
            icon="🔥"
            checkedExercises={warmUpChecked}
            onToggle={toggleWarmUp}
          />

          {/* Main Workout Section */}
          <WorkoutSection 
            title="Main Workout" 
            exercises={mainWorkout} 
            icon="💪"
            checkedExercises={mainWorkoutChecked}
            onToggle={toggleMainWorkout}
          />

          {/* Finisher Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">⚡</span>
              <div>
                <h2 className="text-3xl font-bold text-foreground">Finisher</h2>
                <p className="text-muted-foreground text-sm">× Repeat 3 rounds (optional)</p>
              </div>
            </div>
            
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/5 border-primary/20">
              <div className="space-y-4">
                {finisher.map((exercise, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <span className="text-foreground font-semibold">{exercise.name}</span>
                      <span className="text-muted-foreground text-sm ml-2">– {exercise.details}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="mt-12 grid grid-cols-3 gap-4">
          <Card className="p-4 text-center bg-card border-border">
            <div className="text-2xl font-bold text-primary">5 min</div>
            <div className="text-sm text-muted-foreground mt-1">Warm-Up</div>
          </Card>
          <Card className="p-4 text-center bg-card border-border">
            <div className="text-2xl font-bold text-accent">7</div>
            <div className="text-sm text-muted-foreground mt-1">Exercises</div>
          </Card>
          <Card className="p-4 text-center bg-card border-border">
            <div className="text-2xl font-bold text-primary">3x</div>
            <div className="text-sm text-muted-foreground mt-1">Finisher</div>
          </Card>
        </div>

        {/* Reset Button */}
        <div className="mt-8 flex justify-center pb-8">
          <Button
            onClick={handleReset}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Reset for Next Day
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Index;
