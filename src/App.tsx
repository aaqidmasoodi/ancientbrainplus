import { useState } from "react";
import { Header } from "./components/Header";
import { CodeEditor } from "./components/CodeEditor";
import { LivePreview } from "./components/LivePreview";
import { WorldCard } from "./components/WorldCard";
import { TutorialCard } from "./components/TutorialCard";
import { QuickActions } from "./components/QuickActions";
import { StatsCard } from "./components/StatsCard";
import { SettingsPage } from "./components/SettingsPage";
import { WorldDetailPage } from "./components/WorldDetailPage";
import { CourseDetailPage } from "./components/CourseDetailPage";
import { QuickStartGuide } from "./components/QuickStartGuide";
import { LessonPage } from "./components/LessonPage";
import { LearnPage } from "./components/LearnPage";
import { CommunityPage } from "./components/CommunityPage";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { 
  Code2, 
  Users, 
  Heart, 
  Trophy, 
  TrendingUp, 
  ChevronRight,
  Filter,
  SortDesc
} from "lucide-react";

type AppPage = 'dashboard' | 'worlds' | 'learn' | 'community' | 'settings' | 'world-detail' | 'course-detail' | 'quickstart' | 'lesson';

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [currentPage, setCurrentPage] = useState<AppPage>('dashboard');
  const [selectedWorld, setSelectedWorld] = useState<any>(null);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [currentLesson, setCurrentLesson] = useState<any>(null);
  const [currentGuideType, setCurrentGuideType] = useState<string>('quickstart');

  const featuredWorlds = [
    {
      title: "Particle Galaxy",
      author: "Alex Chen",
      authorAvatar: "https://github.com/shadcn.png",
      description: "A mesmerizing 3D particle system that simulates galaxy formation with realistic physics.",
      tags: ["Three.js", "Physics", "3D"],
      views: 15420,
      likes: 892,
      rating: 4.8,
      thumbnail: "https://images.unsplash.com/photo-1633743252577-ccb68cbdb6ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNkJTIwZGlnaXRhbCUyMGFydHxlbnwxfHx8fDE3NTk0MDc2OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: true
    },
    {
      title: "Geometric Dreams",
      author: "Maya Rodriguez",
      description: "Interactive geometric patterns that respond to music and user input.",
      tags: ["p5.js", "Audio", "Interactive"],
      views: 8340,
      likes: 567,
      rating: 4.6,
      thumbnail: "https://images.unsplash.com/photo-1753785945295-c1715a2963f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBwYXR0ZXJuJTIwY29kaW5nfGVufDF8fHx8MTc1OTQwNzY5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Ocean Waves",
      author: "Jordan Kim",
      description: "Realistic water simulation with dynamic lighting and foam effects.",
      tags: ["Shaders", "Simulation", "WebGL"],
      views: 12100,
      likes: 734,
      rating: 4.7,
      thumbnail: "https://images.unsplash.com/photo-1684773032243-7452b9473dc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFic3RyYWN0JTIwd2F2ZXN8ZW58MXx8fHwxNzU5NDA3Njk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: true
    },
    {
      title: "Neon City",
      author: "Sam Parker",
      description: "Cyberpunk-inspired cityscape with neon lights and atmospheric effects.",
      tags: ["Three.js", "Cyberpunk", "Lighting"],
      views: 9820,
      likes: 623,
      rating: 4.5,
      thumbnail: "https://images.unsplash.com/photo-1635571433479-299afc37eff3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwZGlnaXRhbCUyMGFydHxlbnwxfHx8fDE3NTk0MDc3MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const tutorials = [
    {
      title: "p5.js Fundamentals",
      description: "Learn the basics of creative coding with p5.js",
      duration: "2h 30m",
      difficulty: "Beginner" as const,
      students: 12400,
      thumbnail: "https://images.unsplash.com/photo-1753785945295-c1715a2963f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBwYXR0ZXJuJTIwY29kaW5nfGVufDF8fHx8MTc1OTQwNzY5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Graphics",
      completed: true
    },
    {
      title: "Three.js 3D Worlds",
      description: "Build immersive 3D experiences from scratch",
      duration: "4h 15m",
      difficulty: "Intermediate" as const,
      students: 8300,
      thumbnail: "https://images.unsplash.com/photo-1633743252577-ccb68cbdb6ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNkJTIwZGlnaXRhbCUyMGFydHxlbnwxfHx8fDE3NTk0MDc2OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "3D Graphics"
    },
    {
      title: "Interactive Animations",
      description: "Create engaging animations that respond to user input",
      duration: "3h 45m",
      difficulty: "Intermediate" as const,
      students: 6800,
      thumbnail: "https://images.unsplash.com/photo-1684773032243-7452b9473dc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFic3RyYWN0JTIwd2F2ZXN8ZW58MXx8fHwxNzU5NDA3Njk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Animation"
    }
  ];

  const handleWorldClick = (world: any) => {
    console.log('App handleWorldClick called with:', world);
    setSelectedWorld(world);
    // Force re-render by briefly changing page then back
    if (currentPage === 'world-detail') {
      setCurrentPage('dashboard');
      setTimeout(() => setCurrentPage('world-detail'), 0);
    } else {
      setCurrentPage('world-detail');
    }
  };

  const handleCourseClick = (course: any) => {
    setSelectedCourse(course);
    setCurrentPage('course-detail');
  };

  const handleLessonStart = (lesson: any) => {
    setCurrentLesson(lesson);
    setCurrentPage('lesson');
  };

  const handleQuickAction = (actionId: string) => {
    setCurrentGuideType(actionId);
    setCurrentPage('quickstart');
  };

  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
    setActiveTab('dashboard');
  };

  const handleNavClick = (section: string) => {
    setActiveTab(section);
    if (section === 'dashboard' || section === 'worlds' || section === 'learn' || section === 'community') {
      setCurrentPage(section as AppPage);
    }
  };

  // Render different pages based on currentPage
  if (currentPage === 'settings') {
    return (
      <div className="min-h-screen bg-background">
        <Header onSettingsClick={() => setCurrentPage('settings')} onNavClick={handleNavClick} />
        <main className="container mx-auto px-6 py-6">
          <SettingsPage onBack={handleBackToDashboard} />
        </main>
      </div>
    );
  }

  if (currentPage === 'world-detail' && selectedWorld) {
    return (
      <div className="min-h-screen bg-background">
        <Header onSettingsClick={() => setCurrentPage('settings')} onNavClick={handleNavClick} />
        <main className="container mx-auto px-6 py-6">
          <WorldDetailPage 
            world={selectedWorld} 
            onBack={handleBackToDashboard} 
            onWorldClick={handleWorldClick}
            onCourseClick={handleCourseClick}
          />
        </main>
      </div>
    );
  }

  if (currentPage === 'course-detail' && selectedCourse) {
    return (
      <div className="min-h-screen bg-background">
        <Header onSettingsClick={() => setCurrentPage('settings')} onNavClick={handleNavClick} />
        <main className="container mx-auto px-6 py-6">
          <CourseDetailPage 
            course={selectedCourse} 
            onBack={handleBackToDashboard}
            onLessonStart={handleLessonStart}
          />
        </main>
      </div>
    );
  }

  if (currentPage === 'quickstart') {
    return (
      <div className="min-h-screen bg-background">
        <Header onSettingsClick={() => setCurrentPage('settings')} onNavClick={handleNavClick} />
        <main className="container mx-auto px-6 py-6">
          <QuickStartGuide onBack={handleBackToDashboard} guideType={currentGuideType} />
        </main>
      </div>
    );
  }

  if (currentPage === 'lesson' && currentLesson) {
    return (
      <div className="min-h-screen bg-background">
        <Header onSettingsClick={() => setCurrentPage('settings')} onNavClick={handleNavClick} />
        <main className="container mx-auto px-6 py-6">
          <LessonPage 
            courseTitle={selectedCourse?.title || "Course"}
            lessonTitle={currentLesson.title || "Canvas Fundamentals"}
            onBack={() => setCurrentPage('course-detail')}
            onComplete={() => {
              // Mark lesson as completed and go back to course
              setCurrentPage('course-detail');
            }}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onSettingsClick={() => setCurrentPage('settings')} onNavClick={handleNavClick} />
      
      <main className="container mx-auto px-6 py-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">


            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatsCard
                title="Worlds Created"
                value="23"
                change={{ value: "+3 this week", trend: "up" }}
                icon={<Code2 className="size-5" />}
                color="from-blue-500 to-cyan-500"
              />
              <StatsCard
                title="Total Views"
                value="15.2k"
                change={{ value: "+12% this month", trend: "up" }}
                icon={<TrendingUp className="size-5" />}
                color="from-green-500 to-emerald-500"
              />
              <StatsCard
                title="Followers"
                value="342"
                change={{ value: "+8 this week", trend: "up" }}
                icon={<Users className="size-5" />}
                color="from-purple-500 to-pink-500"
              />
              <StatsCard
                title="Likes Received"
                value="1.8k"
                change={{ value: "+23% this month", trend: "up" }}
                icon={<Heart className="size-5" />}
                color="from-red-500 to-pink-500"
              />
            </div>

            {/* Quick Actions */}
            <QuickActions onActionClick={handleQuickAction} />

            {/* Featured Worlds */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium">Editor's Choice</h2>
                <Button variant="ghost" size="sm">
                  View All <ChevronRight className="size-4 ml-1" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {featuredWorlds.slice(0, 4).map((world) => (
                  <div key={world.title} onClick={() => handleWorldClick(world)}>
                    <WorldCard {...world} />
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Path */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium">Continue Learning</h2>
                <Button variant="ghost" size="sm">
                  View All Tutorials <ChevronRight className="size-4 ml-1" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tutorials.map((tutorial) => (
                  <div key={tutorial.title} onClick={() => handleCourseClick(tutorial)}>
                    <TutorialCard {...tutorial} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'worlds' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Explore Worlds</h2>
                <p className="text-muted-foreground">Discover amazing creations from our community</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="size-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <SortDesc className="size-4 mr-2" />
                  Sort
                </Button>
              </div>
            </div>

            {/* Featured Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="size-5 text-yellow-500" />
                  Featured This Week
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {featuredWorlds.filter(w => w.featured).map((world) => (
                    <div key={world.title} onClick={() => handleWorldClick(world)}>
                      <WorldCard {...world} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* All Worlds */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {featuredWorlds.map((world) => (
                <div key={world.title} onClick={() => handleWorldClick(world)}>
                  <WorldCard {...world} />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'learn' && (
          <LearnPage onCourseClick={handleCourseClick} />
        )}

        {activeTab === 'community' && (
          <CommunityPage onWorldClick={handleWorldClick} onUserClick={(user) => console.log('User clicked:', user)} />
        )}
      </main>
    </div>
  );
}