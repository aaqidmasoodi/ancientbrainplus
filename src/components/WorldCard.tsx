import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Heart, Eye, Star, Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface WorldCardProps {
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
  onClick?: () => void;
}

export function WorldCard({ 
  title, 
  author, 
  authorAvatar, 
  description, 
  tags, 
  views, 
  likes, 
  rating, 
  thumbnail,
  featured = false,
  onClick
}: WorldCardProps) {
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
        
        {featured && (
          <Badge className="absolute top-3 left-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            <Star className="size-3 mr-1" />
            Editor's Choice
          </Badge>
        )}
        
        <Button
          size="sm"
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Play className="size-3 mr-1" />
          Run
        </Button>
      </div>
      
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-medium leading-tight group-hover:text-primary transition-colors">{title}</h3>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{description}</p>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="size-6">
              <AvatarImage src={authorAvatar} />
              <AvatarFallback className="text-xs">{author[0]}</AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">{author}</span>
          </div>
          
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Eye className="size-3" />
              {views > 1000 ? `${(views / 1000).toFixed(1)}k` : views}
            </div>
            <div className="flex items-center gap-1">
              <Heart className="size-3" />
              {likes}
            </div>
            <div className="flex items-center gap-1">
              <Star className="size-3 fill-yellow-400 text-yellow-400" />
              {rating.toFixed(1)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}