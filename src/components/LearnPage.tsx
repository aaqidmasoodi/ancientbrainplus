import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { TutorialCard } from "./TutorialCard";
import { 
  BookOpen, 
  Play, 
  Clock, 
  Users, 
  Star, 
  Trophy, 
  Target,
  Code2,
  Palette,
  Zap,
  Brain,
  Rocket,
  Award,
  TrendingUp,
  Filter,
  Search
} from "lucide-react";

interface LearnPageProps {
  onCourseClick?: (course: any) => void;
}

export function LearnPage({ onCourseClick }: LearnPageProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");

  const categories = [
    { id: "all", name: "All Courses", icon: BookOpen },
    { id: "fundamentals", name: "Fundamentals", icon: Code2 },
    { id: "creative", name: "Creative Coding", icon: Palette },
    { id: "interactive", name: "Interactive", icon: Zap },
    { id: "advanced", name: "Advanced", icon: Brain },
    { id: "projects", name: "Projects", icon: Rocket }
  ];

  const featuredCourses = [
    {
      id: "1",
      title: "Creative Coding Fundamentals",
      description: "Master the basics of p5.js and creative programming from scratch. Perfect for beginners.",
      duration: "6 hours",
      difficulty: "Beginner" as const,
      students: 2847,
      rating: 4.9,
      instructor: "Sarah Chen",
      thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop",
      category: "fundamentals",
      featured: true,
      lessons: 24,
      projects: 8
    },
    {
      id: "2",
      title: "Interactive Particle Systems",
      description: "Create stunning particle effects and physics simulations with advanced techniques.",
      duration: "8 hours",
      difficulty: "Advanced" as const,
      students: 1256,
      rating: 4.8,
      instructor: "Alex Rodriguez",
      thumbnail: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=250&fit=crop",
      category: "advanced",
      featured: true,
      lessons: 18,
      projects: 6
    },
    {
      id: "3",
      title: "Generative Art Masterclass",
      description: "Explore algorithmic art creation and develop your unique creative coding style.",
      duration: "10 hours",
      difficulty: "Intermediate" as const,
      students: 1834,
      rating: 4.9,
      instructor: "Maya Patel",
      thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop",
      category: "creative",
      featured: true,
      lessons: 32,
      projects: 12
    }
  ];

  const allCourses = [
    ...featuredCourses,
    {
      id: "4",
      title: "3D Graphics with Three.js",
      description: "Build immersive 3D experiences and interactive visualizations.",
      duration: "12 hours",
      difficulty: "Advanced" as const,
      students: 892,
      rating: 4.7,
      instructor: "Jordan Kim",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
      category: "advanced",
      featured: false,
      lessons: 28,
      projects: 10
    },
    {
      id: "5",
      title: "Data Visualization Essentials",
      description: "Transform data into beautiful, interactive visualizations.",
      duration: "7 hours",
      difficulty: "Intermediate" as const,
      students: 1567,
      rating: 4.6,
      instructor: "Emma Thompson",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      category: "interactive",
      featured: false,
      lessons: 20,
      projects: 7
    },
    {
      id: "6",
      title: "Game Development Basics",
      description: "Create your first interactive games using p5.js and JavaScript.",
      duration: "9 hours",
      difficulty: "Beginner" as const,
      students: 2134,
      rating: 4.8,
      instructor: "Chris Wilson",
      thumbnail: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=250&fit=crop",
      category: "interactive",
      featured: false,
      lessons: 26,
      projects: 9
    }
  ];

  const learningPaths = [
    {
      id: "1",
      title: "Complete Creative Coder",
      description: "From zero to creative coding hero",
      courses: 6,
      duration: "45 hours",
      students: 1234,
      color: "bg-blue-500"
    },
    {
      id: "2", 
      title: "Interactive Designer",
      description: "Master interactive experiences",
      courses: 4,
      duration: "28 hours",
      students: 856,
      color: "bg-purple-500"
    },
    {
      id: "3",
      title: "Generative Artist",
      description: "Create algorithmic masterpieces",
      courses: 5,
      duration: "38 hours",
      students: 967,
      color: "bg-green-500"
    }
  ];

  const filteredCourses = allCourses.filter(course => {
    const categoryMatch = selectedCategory === "all" || course.category === selectedCategory;
    const levelMatch = selectedLevel === "all" || course.difficulty.toLowerCase() === selectedLevel;
    return categoryMatch && levelMatch;
  });

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <div className="w-80 border-r bg-card/30 flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold mb-2">Learn</h1>
          <p className="text-muted-foreground text-sm mb-4">Master creative coding with expert-led courses</p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <BookOpen className="size-4 text-blue-500" />
                <div>
                  <div className="text-lg font-bold">24</div>
                  <div className="text-xs text-muted-foreground">Total Courses</div>
                </div>
              </div>
            </Card>
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <Users className="size-4 text-green-500" />
                <div>
                  <div className="text-lg font-bold">12.5k</div>
                  <div className="text-xs text-muted-foreground">Students</div>
                </div>
              </div>
            </Card>
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <Clock className="size-4 text-purple-500" />
                <div>
                  <div className="text-lg font-bold">180h</div>
                  <div className="text-xs text-muted-foreground">Content</div>
                </div>
              </div>
            </Card>
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <Trophy className="size-4 text-yellow-500" />
                <div>
                  <div className="text-lg font-bold">4.8</div>
                  <div className="text-xs text-muted-foreground">Avg Rating</div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Categories */}
        <div className="p-4">
          <h3 className="font-semibold mb-3 text-sm">Categories</h3>
          <div className="space-y-1">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    selectedCategory === category.id 
                      ? 'bg-primary text-primary-foreground' 
                      : 'hover:bg-muted'
                  }`}
                >
                  <Icon className="size-4" />
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty Filter */}
        <div className="p-4 border-t">
          <h3 className="font-semibold mb-3 text-sm">Difficulty</h3>
          <div className="space-y-1">
            {["all", "beginner", "intermediate", "advanced"].map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors capitalize ${
                  selectedLevel === level 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-muted'
                }`}
              >
                {level === "all" ? "All Levels" : level}
              </button>
            ))}
          </div>
        </div>

        {/* Learning Paths */}
        <div className="p-4 border-t flex-1">
          <h3 className="font-semibold mb-3 text-sm">Learning Paths</h3>
          <div className="space-y-3">
            {learningPaths.map((path) => (
              <Card key={path.id} className="p-3 hover:shadow-md transition-shadow cursor-pointer">
                <div className={`w-full h-2 ${path.color} rounded-full mb-2`} />
                <h4 className="font-medium text-sm mb-1">{path.title}</h4>
                <p className="text-xs text-muted-foreground mb-2">{path.description}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{path.courses} courses</span>
                  <span>{path.duration}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold">
                {selectedCategory === "all" ? "All Courses" : categories.find(c => c.id === selectedCategory)?.name}
              </h2>
              <p className="text-muted-foreground text-sm">
                {filteredCourses.length} courses available
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Filter className="size-4 mr-2" />
                Filter
              </Button>
              <div className="relative">
                <Search className="size-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search courses..." 
                  className="pl-10 pr-4 py-2 bg-input-background rounded-lg border-0 focus:ring-2 focus:ring-primary/20 outline-none w-64"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <Tabs defaultValue="courses" className="h-full">
            <TabsList className="mb-6">
              <TabsTrigger value="courses">All Courses</TabsTrigger>
              <TabsTrigger value="featured">Featured</TabsTrigger>
              <TabsTrigger value="paths">Learning Paths</TabsTrigger>
            </TabsList>

            <TabsContent value="courses">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <div key={course.id} className="group">
                    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer" onClick={() => onCourseClick?.(course)}>
                      <div className="relative">
                        <img 
                          src={course.thumbnail} 
                          alt={course.title}
                          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <Badge 
                          variant={course.difficulty === 'Beginner' ? 'default' : course.difficulty === 'Intermediate' ? 'secondary' : 'destructive'}
                          className="absolute top-3 left-3"
                        >
                          {course.difficulty}
                        </Badge>
                        {course.featured && (
                          <Badge className="absolute top-3 right-3 bg-yellow-500">
                            <Star className="size-3 mr-1" />
                            Featured
                          </Badge>
                        )}
                      </div>
                      
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{course.description}</p>
                        <p className="text-xs text-muted-foreground mb-3">by {course.instructor}</p>
                        
                        <div className="flex items-center justify-between mb-3 text-xs text-muted-foreground">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Clock className="size-3" />
                              {course.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="size-3" />
                              {course.students > 1000 ? `${(course.students / 1000).toFixed(1)}k` : course.students}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="size-3 text-yellow-500" />
                            {course.rating}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-xs text-muted-foreground">
                            {course.lessons} lessons • {course.projects} projects
                          </div>
                          <Button size="sm">
                            <Play className="size-3 mr-1" />
                            Start
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="featured">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {featuredCourses.map((course) => (
                  <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer" onClick={() => onCourseClick?.(course)}>
                    <div className="relative">
                      <img 
                        src={course.thumbnail} 
                        alt={course.title}
                        className="w-full h-48 object-cover"
                      />
                      <Badge className="absolute top-3 left-3 bg-yellow-500">
                        <Star className="size-3 mr-1" />
                        Featured
                      </Badge>
                      <Badge 
                        variant={course.difficulty === 'Beginner' ? 'default' : course.difficulty === 'Intermediate' ? 'secondary' : 'destructive'}
                        className="absolute top-3 right-3"
                      >
                        {course.difficulty}
                      </Badge>
                    </div>
                    
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">{course.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{course.description}</p>
                      <p className="text-xs text-muted-foreground mb-3">by {course.instructor}</p>
                      
                      <div className="flex items-center justify-between mb-3 text-xs text-muted-foreground">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <Clock className="size-3" />
                            {course.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="size-3" />
                            {course.students > 1000 ? `${(course.students / 1000).toFixed(1)}k` : course.students}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="size-3 text-yellow-500" />
                          {course.rating}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">
                          {course.lessons} lessons • {course.projects} projects
                        </div>
                        <Button size="sm">
                          <Play className="size-3 mr-1" />
                          Start
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="paths">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {learningPaths.map((path) => (
                  <Card key={path.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className={`w-full h-3 ${path.color} rounded-full mb-4`} />
                    <h3 className="font-semibold text-lg mb-2">{path.title}</h3>
                    <p className="text-muted-foreground mb-4">{path.description}</p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <span>{path.courses} courses</span>
                      <span>{path.duration}</span>
                      <span>{path.students} students</span>
                    </div>
                    <Button className="w-full">
                      <Rocket className="size-4 mr-2" />
                      Start Path
                    </Button>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
