import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { WorldCard } from "./WorldCard";
import { 
  MessageCircle, 
  Heart, 
  Share2, 
  Users, 
  TrendingUp, 
  Calendar,
  MapPin,
  Award,
  Zap,
  Eye,
  Star,
  Plus,
  Search,
  Filter,
  Clock,
  ThumbsUp,
  Bookmark,
  Flag
} from "lucide-react";

interface CommunityPageProps {
  onWorldClick?: (world: any) => void;
  onUserClick?: (user: any) => void;
}

export function CommunityPage({ onWorldClick, onUserClick }: CommunityPageProps) {
  const [selectedTab, setSelectedTab] = useState("trending");

  const trendingWorlds = [
    {
      id: "1",
      title: "Cosmic Dance",
      author: "Maya Rodriguez",
      authorAvatar: "https://github.com/shadcn.png",
      description: "A mesmerizing particle system that creates cosmic patterns with gravitational forces",
      thumbnail: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=250&fit=crop",
      tags: ["particles", "physics", "cosmic"],
      views: 15420,
      likes: 892,
      rating: 4.9,
      featured: true,
      trending: true,
      createdAt: "2 days ago"
    },
    {
      id: "2",
      title: "Neural Network Visualizer",
      author: "Alex Chen",
      authorAvatar: "https://github.com/shadcn.png",
      description: "Interactive visualization of neural network training with real-time weight updates",
      thumbnail: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=250&fit=crop",
      tags: ["ai", "visualization", "interactive"],
      views: 12800,
      likes: 654,
      rating: 4.8,
      featured: false,
      trending: true,
      createdAt: "1 day ago"
    },
    {
      id: "3",
      title: "Fractal Forest",
      author: "Jordan Kim",
      authorAvatar: "https://github.com/shadcn.png",
      description: "Procedurally generated forest using L-systems and fractal algorithms",
      thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=250&fit=crop",
      tags: ["fractals", "procedural", "nature"],
      views: 9650,
      likes: 423,
      rating: 4.7,
      featured: false,
      trending: true,
      createdAt: "3 days ago"
    }
  ];

  const communityMembers = [
    {
      id: "1",
      name: "Maya Rodriguez",
      username: "@maya_codes",
      avatar: "https://github.com/shadcn.png",
      bio: "Creative technologist exploring the intersection of art and code",
      location: "Barcelona, Spain",
      followers: 2847,
      following: 456,
      worlds: 23,
      likes: 15420,
      badges: ["Top Creator", "Community Leader"],
      joinDate: "Jan 2023",
      verified: true
    },
    {
      id: "2",
      name: "Alex Chen",
      username: "@alexchen_dev",
      avatar: "https://github.com/shadcn.png",
      bio: "AI researcher and creative coder. Building the future of interactive experiences",
      location: "San Francisco, CA",
      followers: 1923,
      following: 234,
      worlds: 18,
      likes: 8930,
      badges: ["AI Expert", "Innovation Award"],
      joinDate: "Mar 2023",
      verified: true
    },
    {
      id: "3",
      name: "Jordan Kim",
      username: "@jordan_creates",
      avatar: "https://github.com/shadcn.png",
      bio: "Generative artist passionate about mathematical beauty in code",
      location: "Seoul, South Korea",
      followers: 1456,
      following: 189,
      worlds: 31,
      likes: 12340,
      badges: ["Math Wizard", "Prolific Creator"],
      joinDate: "Feb 2023",
      verified: false
    }
  ];

  const discussions = [
    {
      id: "1",
      title: "Best practices for optimizing particle systems?",
      author: "Sarah Wilson",
      authorAvatar: "https://github.com/shadcn.png",
      category: "Technical",
      replies: 23,
      likes: 45,
      views: 892,
      lastActivity: "2 hours ago",
      tags: ["performance", "particles", "optimization"],
      solved: false
    },
    {
      id: "2",
      title: "Showcase: My first generative art piece!",
      author: "Mike Johnson",
      authorAvatar: "https://github.com/shadcn.png",
      category: "Showcase",
      replies: 18,
      likes: 67,
      views: 1240,
      lastActivity: "4 hours ago",
      tags: ["showcase", "generative", "beginner"],
      solved: false
    },
    {
      id: "3",
      title: "How to implement realistic water physics?",
      author: "Emma Davis",
      authorAvatar: "https://github.com/shadcn.png",
      category: "Help",
      replies: 31,
      likes: 89,
      views: 1567,
      lastActivity: "6 hours ago",
      tags: ["physics", "water", "simulation"],
      solved: true
    }
  ];

  const events = [
    {
      id: "1",
      title: "Creative Coding Workshop",
      description: "Learn advanced particle systems and physics simulations",
      date: "Dec 15, 2024",
      time: "2:00 PM PST",
      attendees: 156,
      type: "Workshop",
      host: "Maya Rodriguez",
      online: true
    },
    {
      id: "2",
      title: "Monthly Showcase",
      description: "Present your latest creative coding projects to the community",
      date: "Dec 20, 2024",
      time: "7:00 PM PST",
      attendees: 89,
      type: "Showcase",
      host: "Community Team",
      online: true
    },
    {
      id: "3",
      title: "AI Art Challenge",
      description: "Create AI-powered generative art pieces. Prizes for top 3!",
      date: "Jan 5, 2025",
      time: "All Day",
      attendees: 234,
      type: "Challenge",
      host: "Alex Chen",
      online: false
    }
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <div className="w-80 border-r bg-card/30 flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold mb-2">Community</h1>
          <p className="text-muted-foreground text-sm">Connect with creative coders worldwide</p>
        </div>

        {/* Community Stats */}
        <div className="p-4 border-b">
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-3">
              <div className="text-center">
                <div className="text-lg font-bold text-blue-500">12.5k</div>
                <div className="text-xs text-muted-foreground">Members</div>
              </div>
            </Card>
            <Card className="p-3">
              <div className="text-center">
                <div className="text-lg font-bold text-green-500">3.2k</div>
                <div className="text-xs text-muted-foreground">Online</div>
              </div>
            </Card>
            <Card className="p-3">
              <div className="text-center">
                <div className="text-lg font-bold text-purple-500">856</div>
                <div className="text-xs text-muted-foreground">Worlds</div>
              </div>
            </Card>
            <Card className="p-3">
              <div className="text-center">
                <div className="text-lg font-bold text-orange-500">234</div>
                <div className="text-xs text-muted-foreground">Events</div>
              </div>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-4 border-b">
          <h3 className="font-semibold mb-3 text-sm">Quick Actions</h3>
          <div className="space-y-2">
            <Button className="w-full justify-start" size="sm">
              <Plus className="size-4 mr-2" />
              Create Post
            </Button>
            <Button variant="outline" className="w-full justify-start" size="sm">
              <MessageCircle className="size-4 mr-2" />
              Start Discussion
            </Button>
            <Button variant="outline" className="w-full justify-start" size="sm">
              <Calendar className="size-4 mr-2" />
              Host Event
            </Button>
          </div>
        </div>

        {/* Top Contributors */}
        <div className="p-4 flex-1">
          <h3 className="font-semibold mb-3 text-sm">Top Contributors</h3>
          <div className="space-y-3">
            {communityMembers.slice(0, 3).map((member, index) => (
              <div key={member.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer" onClick={() => onUserClick?.(member)}>
                <div className="relative">
                  <Avatar className="size-8">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  {index === 0 && <div className="absolute -top-1 -right-1 bg-yellow-500 text-white rounded-full size-4 flex items-center justify-center text-xs">👑</div>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="font-medium text-sm truncate">{member.name}</p>
                    {member.verified && <Star className="size-3 text-blue-500" />}
                  </div>
                  <p className="text-xs text-muted-foreground">{member.worlds} worlds</p>
                </div>
              </div>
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
              <h2 className="text-xl font-bold">Community Hub</h2>
              <p className="text-muted-foreground text-sm">Discover, share, and connect with fellow creators</p>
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
                  placeholder="Search community..." 
                  className="pl-10 pr-4 py-2 bg-input-background rounded-lg border-0 focus:ring-2 focus:ring-primary/20 outline-none w-64"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="h-full">
            <TabsList className="mb-6">
              <TabsTrigger value="trending">Trending</TabsTrigger>
              <TabsTrigger value="discussions">Discussions</TabsTrigger>
              <TabsTrigger value="members">Members</TabsTrigger>
              <TabsTrigger value="events">Events</TabsTrigger>
            </TabsList>

            <TabsContent value="trending">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">🔥 Trending Worlds</h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {trendingWorlds.map((world) => (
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
                        onClick={() => onWorldClick?.(world)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="discussions">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Recent Discussions</h3>
                  <Button>
                    <Plus className="size-4 mr-2" />
                    New Discussion
                  </Button>
                </div>
                <div className="space-y-3">
                  {discussions.map((discussion) => (
                    <Card key={discussion.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start gap-4">
                        <Avatar className="size-10">
                          <AvatarImage src={discussion.authorAvatar} />
                          <AvatarFallback>{discussion.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-medium">{discussion.title}</h4>
                            {discussion.solved && <Badge className="bg-green-500">Solved</Badge>}
                            <Badge variant="outline">{discussion.category}</Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                            <span>by {discussion.author}</span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="size-3" />
                              {discussion.replies} replies
                            </span>
                            <span className="flex items-center gap-1">
                              <ThumbsUp className="size-3" />
                              {discussion.likes} likes
                            </span>
                            <span className="flex items-center gap-1">
                              <Eye className="size-3" />
                              {discussion.views} views
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {discussion.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            <span className="text-xs text-muted-foreground ml-auto">
                              Last activity {discussion.lastActivity}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="members">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Community Members</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {communityMembers.map((member) => (
                    <Card key={member.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer" onClick={() => onUserClick?.(member)}>
                      <div className="flex items-start gap-4">
                        <div className="relative">
                          <Avatar className="size-12">
                            <AvatarImage src={member.avatar} />
                            <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          {member.verified && (
                            <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white rounded-full p-1">
                              <Star className="size-3" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-semibold">{member.name}</h4>
                              <p className="text-sm text-muted-foreground">{member.username}</p>
                            </div>
                            <Button size="sm" variant="outline">Follow</Button>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{member.bio}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                            <span className="flex items-center gap-1">
                              <MapPin className="size-3" />
                              {member.location}
                            </span>
                            <span>Joined {member.joinDate}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-4">
                              <span>{member.followers} followers</span>
                              <span>{member.worlds} worlds</span>
                              <span>{member.likes} likes</span>
                            </div>
                          </div>
                          <div className="flex gap-1 mt-2">
                            {member.badges.map((badge) => (
                              <Badge key={badge} variant="secondary" className="text-xs">
                                {badge}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="events">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Upcoming Events</h3>
                  <Button>
                    <Plus className="size-4 mr-2" />
                    Create Event
                  </Button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {events.map((event) => (
                    <Card key={event.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-3">
                        <Badge variant={event.type === 'Workshop' ? 'default' : event.type === 'Challenge' ? 'destructive' : 'secondary'}>
                          {event.type}
                        </Badge>
                        {event.online && <Badge variant="outline">Online</Badge>}
                      </div>
                      <h4 className="font-semibold mb-2">{event.title}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
                      <div className="space-y-2 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="size-4" />
                          {event.date} at {event.time}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="size-4" />
                          {event.attendees} attending
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="size-4" />
                          Hosted by {event.host}
                        </div>
                      </div>
                      <Button className="w-full">Join Event</Button>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
