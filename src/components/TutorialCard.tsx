import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Clock, Users, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface TutorialCardProps {
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  students: number;
  completed?: boolean;
  thumbnail: string;
  category: string;
  onClick?: () => void;
}

export function TutorialCard({
  title,
  description,
  duration,
  difficulty,
  students,
  completed,
  thumbnail,
  category,
  onClick
}: TutorialCardProps) {
  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    Intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    Advanced: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  };

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer" onClick={onClick}>
      <div className="relative">
        <div className="aspect-video overflow-hidden">
          <ImageWithFallback
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        
        <Badge 
          variant="secondary" 
          className={`absolute top-3 left-3 ${difficultyColors[difficulty]}`}
        >
          {difficulty}
        </Badge>
        
        {completed && (
          <div className="absolute top-3 right-3 bg-green-600 text-white p-1 rounded-full">
            <CheckCircle className="size-4" />
          </div>
        )}
      </div>
      
      <CardContent className="p-4">
        <div className="mb-2">
          <Badge variant="outline" className="text-xs mb-2">
            {category}
          </Badge>
          <h3 className="font-medium leading-tight group-hover:text-primary transition-colors">{title}</h3>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>
        
        <div className="flex items-center justify-between mb-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="size-3" />
            {duration}
          </div>
          <div className="flex items-center gap-1">
            <Users className="size-3" />
            {students > 1000 ? `${(students / 1000).toFixed(1)}k` : students} students
          </div>
        </div>
        
        <Button className="w-full" variant={completed ? "outline" : "default"}>
          {completed ? "Review" : "Start Learning"}
        </Button>
      </CardContent>
    </Card>
  );
}