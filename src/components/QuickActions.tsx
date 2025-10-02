import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Plus, Code2, Gamepad2, Palette, Zap, BookOpen } from "lucide-react";

interface QuickActionsProps {
  onActionClick?: (action: string) => void;
}

export function QuickActions({ onActionClick }: QuickActionsProps) {
  const actions = [
    {
      id: "quickstart",
      icon: BookOpen,
      title: "Quick Start Guide",
      description: "Learn the basics in 5 minutes",
      color: "from-slate-100 to-slate-200",
      badge: "Beginner"
    },
    {
      id: "p5js",
      icon: Code2,
      title: "New p5.js World",
      description: "Create 2D graphics and animations",
      color: "from-blue-50 to-blue-100",
      badge: "Popular"
    },
    {
      id: "threejs",
      icon: Gamepad2,
      title: "New Three.js Scene",
      description: "Build 3D environments and games",
      color: "from-purple-50 to-purple-100",
      badge: "3D"
    },
    {
      id: "generative",
      icon: Palette,
      title: "Generative Art",
      description: "Create algorithmic masterpieces",
      color: "from-green-50 to-green-100",
      badge: "Creative"
    },
    {
      id: "interactive",
      icon: Zap,
      title: "Interactive Demo",
      description: "Build engaging user experiences",
      color: "from-amber-50 to-amber-100",
      badge: "Interactive"
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium">Quick Start</h2>
        <Button variant="ghost" size="sm">
          View All Templates
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {actions.map((action) => (
          <Card key={action.title} className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden">
            <CardContent className="p-0">
              <div className={`bg-gradient-to-br ${action.color} p-4 text-slate-700 relative`}>
                <div className="flex items-center justify-between mb-2">
                  <action.icon className="size-6" />
                  <Badge variant="secondary" className="text-xs bg-white/80 text-slate-600 border-0">
                    {action.badge}
                  </Badge>
                </div>
                <h3 className="font-medium mb-1">{action.title}</h3>
                <p className="text-sm opacity-80">{action.description}</p>
              </div>
              
              <div className="p-4">
                <Button 
                  className="w-full" 
                  size="sm"
                  onClick={() => onActionClick?.(action.id)}
                >
                  <Plus className="size-3 mr-2" />
                  {action.id === 'quickstart' ? 'Start' : 'Create'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}