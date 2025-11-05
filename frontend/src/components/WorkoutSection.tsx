import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";

interface Exercise {
  name: string;
  details: string;
}

interface WorkoutSectionProps {
  title: string;
  exercises: Exercise[];
  icon?: string;
  checkedExercises: Set<number>;
  onToggle: (index: number) => void;
}

export const WorkoutSection = ({ title, exercises, icon, checkedExercises, onToggle }: WorkoutSectionProps) => {

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        {icon && <span className="text-3xl">{icon}</span>}
        <h2 className="text-3xl font-bold text-foreground">{title}</h2>
      </div>
      
      <div className="grid gap-3">
        {exercises.map((exercise, index) => (
          <Card
            key={index}
            className="p-4 bg-card border-border hover:bg-[hsl(var(--workout-card-hover))] transition-all duration-300 cursor-pointer group"
            onClick={() => onToggle(index)}
          >
            <div className="flex items-start gap-4">
              <Checkbox
                checked={checkedExercises.has(index)}
                onCheckedChange={() => onToggle(index)}
                className="mt-1 data-[state=checked]:bg-accent data-[state=checked]:border-accent"
              />
              <div className="flex-1">
                <h3 className={`text-lg font-semibold transition-all ${
                  checkedExercises.has(index) 
                    ? 'text-muted-foreground line-through' 
                    : 'text-foreground group-hover:text-primary'
                }`}>
                  {exercise.name}
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  {exercise.details}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
