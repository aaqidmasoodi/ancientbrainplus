import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { WorldCard } from "./WorldCard";
import { TutorialCard } from "./TutorialCard";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Users, 
  Heart, 
  Eye, 
  Star,
  Trophy,
  Code2,
  Globe,
  UserPlus,
  MessageCircle,
  BookOpen,
  Award
} from "lucide-react";

interface ProfilePageProps {
  userId: string;
  onBack: () => void;
  onWorldClick?: (world: any) => void;
  onCourseClick?: (course: any) => void;
}

export function ProfilePage({ userId, onBack, onWorldClick, onCourseClick }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState('worlds');
  const [isFollowing, setIsFollowing] = useState(false);

  // Mock user data
  const user = {
    id: userId,
    name: "Alex Chen",
    username: "@alexchen",
    bio: "Creative coder passionate about generative art and interactive experiences. Building beautiful worlds one pixel at a time.",
    avatar: "https://github.com/shadcn.png",
    location: "San Francisco, CA",
    joinDate: "March 2023",
    followers: 1247,
    following: 389,
    totalLikes: 5420,
    totalViews: 28500,
    verified: true,
    level: "Expert Creator"
  };

  const worlds = [
    {
      id: "1",
      title: "Particle Galaxy",
      description: "Interactive particle system responding to mouse movement",
      thumbnail: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=300&h=200&fit=crop",
      likes: 234,
      views: 1520,
      author: user.name,
      authorAvatar: user.avatar,
      tags: ["particles", "interactive", "animation"],
      featured: true,
      rating: 4.8,
      createdAt: "2024-01-15"
    },
    {
      id: "2", 
      title: "Neon City",
      description: "Cyberpunk cityscape with dynamic lighting effects",
      thumbnail: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&h=200&fit=crop",
      likes: 189,
      views: 980,
      author: user.name,
      authorAvatar: user.avatar,
      tags: ["cyberpunk", "lighting", "city"],
      featured: false,
      rating: 4.6,
      createdAt: "2024-01-10"
    },
    {
      id: "3",
      title: "Ocean Waves",
      description: "Realistic wave simulation using math functions",
      thumbnail: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=300&h=200&fit=crop",
      likes: 156,
      views: 750,
      author: user.name,
      authorAvatar: user.avatar,
      tags: ["waves", "simulation", "math"],
      featured: false,
      rating: 4.4,
      createdAt: "2024-01-05"
    }
  ];

  const courses = [
    {
      id: "1",
      title: "Creative Coding Fundamentals",
      description: "Learn the basics of p5.js and creative programming from scratch",
      duration: "4 hours",
      difficulty: "Beginner" as const,
      students: 342,
      completed: false,
      thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=300&h=200&fit=crop",
      category: "Programming"
    },
    {
      id: "2",
      title: "Advanced Particle Systems",
      description: "Master complex particle animations and physics simulations",
      duration: "6 hours", 
      difficulty: "Advanced" as const,
      students: 156,
      completed: false,
      thumbnail: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&h=200&fit=crop",
      category: "Animation"
    }
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <div className="w-80 border-r bg-card/50 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="size-4 mr-2" />
            Back
          </Button>
        </div>

        {/* Profile Info */}
        <div className="p-6 flex-1">
          {/* Avatar & Basic Info */}
          <div className="text-center mb-6">
            <div className="relative inline-block mb-3">
              <Avatar className="size-20 mx-auto">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="text-lg">{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              {user.verified && (
                <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white rounded-full p-1">
                  <Star className="size-3" />
                </div>
              )}
            </div>
            <h1 className="text-xl font-bold mb-1">{user.name}</h1>
            <p className="text-sm text-muted-foreground mb-2">{user.username}</p>
            <Badge variant="secondary" className="text-xs">{user.level}</Badge>
          </div>

          {/* Bio */}
          <p className="text-sm text-center mb-6 leading-relaxed">{user.bio}</p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <div className="text-lg font-bold text-blue-600">{user.followers.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Followers</div>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <div className="text-lg font-bold text-green-600">{user.following.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Following</div>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <div className="text-lg font-bold text-red-600">{user.totalLikes.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Likes</div>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <div className="text-lg font-bold text-purple-600">{user.totalViews.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Views</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 mb-6">
            <Button 
              variant={isFollowing ? "outline" : "default"}
              onClick={() => setIsFollowing(!isFollowing)}
              className="w-full"
              size="sm"
            >
              <UserPlus className="size-4 mr-2" />
              {isFollowing ? "Following" : "Follow"}
            </Button>
            <Button variant="outline" className="w-full" size="sm">
              <MessageCircle className="size-4 mr-2" />
              Message
            </Button>
          </div>

          {/* Details */}
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="size-4" />
              {user.location}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="size-4" />
              Joined {user.joinDate}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Content Header */}
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold">{user.name}'s Portfolio</h2>
          <p className="text-muted-foreground">Explore their creative works and courses</p>
        </div>

        {/* Content Tabs */}
        <div className="flex-1 p-6">
          <div className="h-full">
            <div className="mb-6">
              <div className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground">
                <button 
                  onClick={() => setActiveTab('worlds')}
                  className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all ${
                    activeTab === 'worlds' 
                      ? 'bg-background text-foreground shadow-sm' 
                      : 'hover:bg-muted-foreground/10'
                  }`}
                >
                  Worlds
                </button>
                <button 
                  onClick={() => setActiveTab('courses')}
                  className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all ${
                    activeTab === 'courses' 
                      ? 'bg-background text-foreground shadow-sm' 
                      : 'hover:bg-muted-foreground/10'
                  }`}
                >
                  Courses
                </button>
                <button 
                  onClick={() => setActiveTab('achievements')}
                  className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all ${
                    activeTab === 'achievements' 
                      ? 'bg-background text-foreground shadow-sm' 
                      : 'hover:bg-muted-foreground/10'
                  }`}
                >
                  Achievements
                </button>
              </div>
            </div>

            {activeTab === 'worlds' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 h-fit">
                {worlds.map((world) => (
                  <WorldCard 
                    key={world.id}
                    title={world.title}
                    author={world.author}
                    authorAvatar={world.authorAvatar}
                    description={world.description}
                    tags={world.tags}
                    views={world.views}
                    likes={world.likes}
                    rating={world.rating}
                    thumbnail={world.thumbnail}
                    featured={world.featured}
                    onClick={() => {
                      console.log('World clicked:', world);
                      onBack(); // Go back to main app first
                      setTimeout(() => onWorldClick?.(world), 100); // Then navigate to world
                    }}
                  />
                ))}
              </div>
            )}

            {activeTab === 'courses' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {courses.map((course) => (
                  <TutorialCard
                    key={course.id}
                    title={course.title}
                    description={course.description}
                    duration={course.duration}
                    difficulty={course.difficulty}
                    students={course.students}
                    completed={course.completed}
                    thumbnail={course.thumbnail}
                    category={course.category}
                    onClick={() => {
                      console.log('Course clicked:', course);
                      onCourseClick?.(course);
                    }}
                  />
                ))}
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">🎨</div>
                      <div>
                        <h3 className="font-semibold text-sm">Creative Genius</h3>
                        <p className="text-xs text-muted-foreground">Created 10+ featured worlds</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">❤️</div>
                      <div>
                        <h3 className="font-semibold text-sm">Community Favorite</h3>
                        <p className="text-xs text-muted-foreground">Received 1000+ likes</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">🔥</div>
                      <div>
                        <h3 className="font-semibold text-sm">Trendsetter</h3>
                        <p className="text-xs text-muted-foreground">Had a world trending for 7 days</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">💻</div>
                      <div>
                        <h3 className="font-semibold text-sm">Code Master</h3>
                        <p className="text-xs text-muted-foreground">Mastered advanced techniques</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
