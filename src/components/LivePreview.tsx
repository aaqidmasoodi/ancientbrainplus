import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Maximize2, RotateCcw, Download, Eye, EyeOff } from "lucide-react";

export function LivePreview() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="flex flex-col h-full bg-card border rounded-lg overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b bg-muted/20">
        <div className="flex items-center gap-3">
          <h3 className="font-medium">Live Preview</h3>
          <Badge variant="secondary" className="text-xs">
            <div className="size-2 bg-green-500 rounded-full mr-1"></div>
            Running
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            size="sm" 
            variant="ghost"
            onClick={() => setIsVisible(!isVisible)}
          >
            {isVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </Button>
          <Button size="sm" variant="ghost">
            <RotateCcw className="size-4" />
          </Button>
          <Button size="sm" variant="ghost">
            <Download className="size-4" />
          </Button>
          <Button size="sm" variant="ghost">
            <Maximize2 className="size-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden">
        {isVisible ? (
          <>
            {/* Simulated p5.js canvas */}
            <div className="relative">
              <div className="w-96 h-96 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-slate-600 rounded-lg overflow-hidden relative">
                {/* Animated circles */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {[...Array(12)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute size-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-pulse"
                        style={{
                          left: `${50 + Math.cos(i * 0.5) * 20}%`,
                          top: `${50 + Math.sin(i * 0.5) * 20}%`,
                          animationDelay: `${i * 0.1}s`,
                          transform: 'translate(-50%, -50%)'
                        }}
                      />
                    ))}
                  </div>
                  
                  {/* Central rotating element */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-8 border-2 border-cyan-400 rounded-full animate-spin"></div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 left-0 right-0 text-center text-xs text-muted-foreground">
                400 x 400 • 60 FPS
              </div>
            </div>
          </>
        ) : (
          <div className="text-center text-muted-foreground">
            <Eye className="size-8 mx-auto mb-2 opacity-50" />
            <p>Preview hidden</p>
          </div>
        )}
      </div>

      <div className="p-3 border-t bg-muted/10 text-xs text-muted-foreground flex items-center justify-between">
        <span>Canvas ready • No errors</span>
        <span>Last update: just now</span>
      </div>
    </div>
  );
}