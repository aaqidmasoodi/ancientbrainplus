import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Search, Settings, User, LogOut, CreditCard, HelpCircle, Bell, Heart, MessageCircle, Users, Trophy } from "lucide-react";
import logoImage from "figma:asset/76eebfe86a0e431959e5a59db6b579f24b8bc517.png";

interface HeaderProps {
  onSettingsClick?: () => void;
  onNavClick?: (section: string) => void;
}

export function Header({ onSettingsClick, onNavClick }: HeaderProps) {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.dropdown-container')) {
        setShowProfileDropdown(false);
        setShowNotificationsDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => onNavClick?.('dashboard')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <img src={logoImage} alt="AncientBrain Logo" className="size-8" />
            <span className="font-semibold text-lg">AncientBrain</span>
            <Badge variant="secondary" className="text-xs">Beta</Badge>
          </button>
          
          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => onNavClick?.('worlds')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Worlds
            </button>
            <button 
              onClick={() => onNavClick?.('learn')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Learn
            </button>
            <button 
              onClick={() => onNavClick?.('community')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Community
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:flex">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground size-4" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="pl-10 pr-4 py-2 bg-input-background rounded-lg border-0 focus:ring-2 focus:ring-primary/20 outline-none w-64"
            />
          </div>
          
          <div className="relative dropdown-container">
            <button 
              onClick={() => setShowNotificationsDropdown(!showNotificationsDropdown)}
              className="relative p-2 hover:bg-gray-100 rounded-lg"
            >
              <Bell className="size-4" />
              <Badge variant="destructive" className="absolute -top-1 -right-1 size-5 flex items-center justify-center p-0 text-xs">
                3
              </Badge>
            </button>
            
            {showNotificationsDropdown && (
              <div className="absolute right-0 mt-2 w-80 rounded-lg shadow-lg border" style={{zIndex: 2147483647, backgroundColor: '#ffffff'}}>
                <div className="p-4 border-b">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Notifications</h3>
                    <button className="text-xs text-blue-600 hover:underline">Mark all read</button>
                  </div>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  <div className="p-3 border-b hover:bg-gray-50">
                    <div className="flex items-start gap-3">
                      <Heart className="size-4 text-red-500 mt-1" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">New Like</p>
                        <p className="text-xs text-gray-600">Alex Chen liked your "Particle Galaxy" world</p>
                        <p className="text-xs text-gray-400 mt-1">2 min ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 border-b hover:bg-gray-50">
                    <div className="flex items-start gap-3">
                      <MessageCircle className="size-4 text-blue-500 mt-1" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">New Comment</p>
                        <p className="text-xs text-gray-600">Maya Rodriguez commented on your world</p>
                        <p className="text-xs text-gray-400 mt-1">15 min ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 hover:bg-gray-50">
                    <div className="flex items-start gap-3">
                      <Users className="size-4 text-green-500 mt-1" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">New Follower</p>
                        <p className="text-xs text-gray-600">Jordan Kim started following you</p>
                        <p className="text-xs text-gray-400 mt-1">1 hour ago</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-3 border-t">
                  <button className="w-full text-sm text-blue-600 hover:underline">View All Notifications</button>
                </div>
              </div>
            )}
          </div>
          
          <Button variant="ghost" size="icon" onClick={onSettingsClick}>
            <Settings className="size-4" />
          </Button>
          
          <div className="relative dropdown-container">
            <button 
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="relative h-8 w-8 rounded-full"
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>JS</AvatarFallback>
              </Avatar>
            </button>
            
            {showProfileDropdown && (
              <div className="absolute right-0 mt-2 w-80 rounded-lg shadow-lg border" style={{zIndex: 2147483647, backgroundColor: '#ffffff'}}>
                <div className="p-4 border-b">
                  <p className="text-sm font-medium">John Smith</p>
                  <p className="text-xs text-muted-foreground">john@example.com</p>
                </div>
                <div className="p-1">
                  <button className="w-full flex items-center px-2 py-2 text-sm hover:bg-gray-100 rounded">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </button>
                  <button className="w-full flex items-center px-2 py-2 text-sm hover:bg-gray-100 rounded">
                    <CreditCard className="mr-2 h-4 w-4" />
                    Billing
                  </button>
                  <button className="w-full flex items-center px-2 py-2 text-sm hover:bg-gray-100 rounded">
                    <HelpCircle className="mr-2 h-4 w-4" />
                    Help & Support
                  </button>
                </div>
                <div className="border-t p-1">
                  <button className="w-full flex items-center px-2 py-2 text-sm hover:bg-gray-100 rounded">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}