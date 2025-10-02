import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { ProfilePage } from "./ProfilePage";
import { 
  Play, 
  Heart, 
  Share2, 
  Bookmark, 
  Code2, 
  Eye, 
  Star, 
  MessageCircle,
  Flag,
  Download,
  Edit3,
  GitFork
} from "lucide-react";
import { CodeEditor } from "./CodeEditor";
import { LivePreview } from "./LivePreview";

interface WorldDetailProps {
  world: {
    title: string;
    author: string;
    authorAvatar?: string;
    description: string;
    tags: string[];
    views: number;
    likes: number;
    rating: number;
    thumbnail: string;
    featured?: boolean;
  };
  onBack: () => void;
  onWorldClick?: (world: any) => void;
  onCourseClick?: (course: any) => void;
}

export function WorldDetailPage({ world, onBack, onWorldClick, onCourseClick }: WorldDetailProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [comments, setComments] = useState([
    {
      id: '1',
      author: 'Maya Rodriguez',
      avatar: 'https://github.com/shadcn.png',
      content: 'This is absolutely stunning! The particle effects are so smooth.',
      timestamp: '2 hours ago',
      likes: 12
    },
    {
      id: '2',
      author: 'Jordan Kim',
      avatar: 'https://github.com/shadcn.png',
      content: 'How did you achieve such realistic physics? Would love to learn!',
      timestamp: '5 hours ago',
      likes: 8
    },
    {
      id: '3',
      author: 'Sam Parker',
      avatar: 'https://github.com/shadcn.png',
      content: 'Amazing work! The performance is incredible even with thousands of particles.',
      timestamp: '1 day ago',
      likes: 15
    }
  ]);

  const [newComment, setNewComment] = useState('');

  const addComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now().toString(),
        author: 'You',
        avatar: 'https://github.com/shadcn.png',
        content: newComment,
        timestamp: 'now',
        likes: 0
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  const sampleCode = `// Particle Galaxy - Main System
class ParticleSystem {
  constructor(numParticles = 1000) {
    this.particles = [];
    this.center = { x: 0, y: 0, z: 0 };
    this.initParticles(numParticles);
  }

  initParticles(count) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        position: this.generatePosition(),
        velocity: this.generateVelocity(),
        mass: Math.random() * 0.1 + 0.01,
        age: 0,
        color: this.generateColor()
      });
    }
  }

  generatePosition() {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * 50 + 10;
    return {
      x: Math.cos(angle) * radius,
      y: (Math.random() - 0.5) * 5,
      z: Math.sin(angle) * radius
    };
  }

  update(deltaTime) {
    this.particles.forEach(particle => {
      // Apply gravitational force
      const distance = this.getDistance(particle.position, this.center);
      const force = 0.1 / (distance * distance);
      
      // Update velocity and position
      particle.velocity.x -= particle.position.x * force * deltaTime;
      particle.velocity.y -= particle.position.y * force * deltaTime;
      particle.velocity.z -= particle.position.z * force * deltaTime;
      
      particle.position.x += particle.velocity.x * deltaTime;
      particle.position.y += particle.velocity.y * deltaTime;
      particle.position.z += particle.velocity.z * deltaTime;
      
      particle.age += deltaTime;
    });
  }

  render(renderer) {
    this.particles.forEach(particle => {
      renderer.drawParticle(particle);
    });
  }
}`;

  if (showProfile) {
    return (
      <ProfilePage 
        userId={world.author} 
        onBack={() => setShowProfile(false)} 
        onWorldClick={(clickedWorld) => {
          console.log('WorldDetailPage received world click:', clickedWorld);
          onWorldClick?.(clickedWorld);
        }}
        onCourseClick={onCourseClick}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{world.title}</h1>
          <p className="text-muted-foreground">by {world.author}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Preview */}
          <Card>
            <CardContent className="p-0">
              <div className="aspect-video bg-gradient-to-br from-purple-900 via-blue-900 to-black rounded-lg overflow-hidden relative">
                <img 
                  src={world.thumbnail} 
                  alt={world.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Button size="lg" className="bg-white/10 backdrop-blur-sm hover:bg-white/20">
                    <Play className="size-6 mr-2" />
                    Run World
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Description and Details */}
          <Card>
            <CardHeader>
              <CardTitle>About this World</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>{world.description}</p>
              <div className="flex flex-wrap gap-2">
                {world.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
              <Separator />
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Eye className="size-4" />
                  {world.views.toLocaleString()} views
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="size-4" />
                  {world.likes} likes
                </div>
                <div className="flex items-center gap-1">
                  <Star className="size-4" />
                  {world.rating} rating
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Code and Preview Tabs */}
          <Tabs defaultValue="preview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="preview">Live Preview</TabsTrigger>
              <TabsTrigger value="code">Source Code</TabsTrigger>
              <TabsTrigger value="comments">Comments ({comments.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="preview">
              <div className="h-[600px]">
                <LivePreview />
              </div>
            </TabsContent>

            <TabsContent value="code">
              <div className="h-[600px]">
                <CodeEditor initialCode={sampleCode} readOnly />
              </div>
            </TabsContent>

            <TabsContent value="comments" className="space-y-4">
              {/* Add Comment */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <Avatar className="size-8">
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>You</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Add a comment..."
                        className="w-full p-3 bg-input-background rounded-lg border-0 focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                        rows={3}
                      />
                      <div className="flex justify-end">
                        <Button onClick={addComment} disabled={!newComment.trim()}>
                          Post Comment
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Comments List */}
              <div className="space-y-4">
                {comments.map((comment) => (
                  <Card key={comment.id}>
                    <CardContent className="p-4">
                      <div className="flex gap-3">
                        <Avatar className="size-8">
                          <AvatarImage src={comment.avatar} />
                          <AvatarFallback>{comment.author[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium">{comment.author}</span>
                            <span className="text-sm text-muted-foreground">{comment.timestamp}</span>
                          </div>
                          <p className="mb-2">{comment.content}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <button className="flex items-center gap-1 hover:text-foreground">
                              <Heart className="size-4" />
                              {comment.likes}
                            </button>
                            <button className="hover:text-foreground">Reply</button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Author Info */}
          <Card>
            <CardHeader>
              <CardTitle>Creator</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-4">
                <Avatar>
                  <AvatarImage src={world.authorAvatar} />
                  <AvatarFallback>{world.author[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{world.author}</p>
                  <p className="text-sm text-muted-foreground">Creative Coder</p>
                </div>
              </div>
              <Button className="w-full mb-2">Follow</Button>
              <Button variant="outline" className="w-full" onClick={() => setShowProfile(true)}>View Profile</Button>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => setIsLiked(!isLiked)}
              >
                <Heart className={`size-4 mr-2 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                {isLiked ? 'Liked' : 'Like'}
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => setIsBookmarked(!isBookmarked)}
              >
                <Bookmark className={`size-4 mr-2 ${isBookmarked ? 'fill-current' : ''}`} />
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Share2 className="size-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <GitFork className="size-4 mr-2" />
                Fork
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="size-4 mr-2" />
                Download
              </Button>
              <Separator />
              <Button variant="outline" className="w-full justify-start text-muted-foreground">
                <Flag className="size-4 mr-2" />
                Report
              </Button>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Views</span>
                <span>{world.views.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Likes</span>
                <span>{world.likes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Forks</span>
                <span>24</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Downloads</span>
                <span>156</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rating</span>
                <div className="flex items-center gap-1">
                  <Star className="size-4 fill-yellow-400 text-yellow-400" />
                  <span>{world.rating}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}