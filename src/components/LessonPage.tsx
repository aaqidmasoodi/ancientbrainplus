import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { 
  CheckCircle, 
  Circle, 
  Play, 
  Code2, 
  BookOpen, 
  Lightbulb,
  Clock,
  Target,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Copy,
  Download
} from "lucide-react";
import { CodeEditor } from "./CodeEditor";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface LessonContent {
  id: string;
  title: string;
  type: 'concept' | 'exercise' | 'challenge';
  description: string;
  content: string;
  code?: string;
  solution?: string;
  hints?: string[];
  duration: number; // in minutes
  completed: boolean;
}

interface LessonPageProps {
  courseTitle: string;
  lessonTitle: string;
  onBack: () => void;
  onComplete?: () => void;
}

export function LessonPage({ courseTitle, lessonTitle, onBack, onComplete }: LessonPageProps) {
  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [userCode, setUserCode] = useState("");

  // Sample lesson content - this would come from props or API in real app
  const [lessonContent] = useState<LessonContent[]>([
    {
      id: '1',
      title: 'Understanding Canvas Basics',
      type: 'concept',
      description: 'Learn the fundamentals of the HTML5 Canvas and p5.js setup',
      content: `# Canvas Fundamentals

The HTML5 Canvas is like a digital drawing board where you can create interactive graphics, animations, and visual experiences using JavaScript.

## Key Concepts:

**Setup Function**: Runs once when your program starts
- Create your canvas with \`createCanvas(width, height)\`
- Set initial colors, variables, and configurations

**Draw Function**: Runs continuously (60 times per second by default)
- Contains your main drawing and animation code
- Clears and redraws the canvas each frame

**Coordinate System**: 
- (0, 0) is at the top-left corner
- X increases going right
- Y increases going down

The canvas acts as your creative playground where pixels become art!`,
      duration: 5,
      completed: false
    },
    {
      id: '2',
      title: 'Create Your First Canvas',
      type: 'exercise',
      description: 'Set up a basic p5.js canvas with a background color',
      content: `# Your First Canvas

Now it's time to create your very first canvas! This is where the magic begins.

## Exercise Goals:
1. Create a canvas that's 600x400 pixels
2. Set a pleasant background color
3. Understand the setup function

## Instructions:
1. Use the \`createCanvas()\` function to set your canvas size
2. Use \`background()\` to set a color (try using RGB values like 120, 180, 220)
3. Run your code to see the result!

Remember: The setup function runs only once when your program starts.`,
      code: `function setup() {
  // Create your canvas here
  // Hint: createCanvas(width, height)
  
  // Set a background color
  // Hint: background(red, green, blue)
}

function draw() {
  // The draw function runs continuously
  // For now, we don't need anything here
}`,
      solution: `function setup() {
  createCanvas(600, 400);
  background(120, 180, 220);
}

function draw() {
  // Empty for now
}`,
      hints: [
        "Use createCanvas(600, 400) to create a 600x400 pixel canvas",
        "Try background(120, 180, 220) for a nice blue color",
        "Remember that RGB values range from 0 to 255"
      ],
      duration: 8,
      completed: false
    },
    {
      id: '3',
      title: 'Drawing Basic Shapes',
      type: 'exercise',
      description: 'Learn to draw circles, rectangles, and lines on your canvas',
      content: `# Basic Shape Drawing

Now that you have a canvas, let's add some shapes! p5.js provides simple functions for drawing basic geometric shapes.

## Shape Functions:
- \`circle(x, y, diameter)\` - Draws a circle
- \`rect(x, y, width, height)\` - Draws a rectangle
- \`line(x1, y1, x2, y2)\` - Draws a line
- \`ellipse(x, y, width, height)\` - Draws an ellipse

## Styling Functions:
- \`fill(r, g, b)\` - Sets the fill color for shapes
- \`stroke(r, g, b)\` - Sets the outline color
- \`strokeWeight(thickness)\` - Sets line thickness
- \`noFill()\` - Removes fill
- \`noStroke()\` - Removes outline

Try drawing multiple shapes with different colors!`,
      code: `function setup() {
  createCanvas(600, 400);
  background(240, 240, 245);
}

function draw() {
  // Set fill color to red
  fill(255, 100, 100);
  
  // Draw a circle at position (200, 150) with diameter 80
  circle(200, 150, 80);
  
  // Your turn! Try adding:
  // 1. A blue rectangle
  // 2. A green circle
  // 3. A line connecting them
  
}`,
      solution: `function setup() {
  createCanvas(600, 400);
  background(240, 240, 245);
}

function draw() {
  // Red circle
  fill(255, 100, 100);
  circle(200, 150, 80);
  
  // Blue rectangle
  fill(100, 150, 255);
  rect(350, 110, 120, 80);
  
  // Green circle
  fill(100, 255, 150);
  circle(300, 280, 60);
  
  // Purple line
  stroke(150, 100, 255);
  strokeWeight(3);
  line(240, 150, 350, 150);
}`,
      hints: [
        "Use fill(r, g, b) before drawing a shape to set its color",
        "Try rect(350, 110, 120, 80) for a rectangle",
        "Use stroke() and strokeWeight() to style lines"
      ],
      duration: 12,
      completed: false
    },
    {
      id: '4',
      title: 'Color Challenge',
      type: 'challenge',
      description: 'Create a colorful composition using everything you\'ve learned',
      content: `# Creative Color Challenge 🎨

Time to put your skills to the test! Create a beautiful, colorful composition that showcases your understanding of shapes and colors.

## Challenge Requirements:
✅ Use at least 5 different shapes
✅ Include at least 4 different colors
✅ Create some visual harmony or pattern
✅ Fill the entire canvas thoughtfully
✅ Experiment with transparency (try adding a 4th parameter to colors: \`fill(255, 0, 0, 128)\`)

## Bonus Points:
- Use interesting color combinations
- Create overlapping shapes
- Add some geometric patterns
- Experiment with different stroke weights

**Remember**: There's no wrong way to be creative! Let your imagination guide you.`,
      code: `function setup() {
  createCanvas(600, 400);
  background(30, 30, 40); // Dark background
}

function draw() {
  // Your creative composition goes here!
  // Try to create something that tells a story
  // or just looks beautiful to you
  
  // Some ideas to get you started:
  // - A sunset scene with circles for sun and rectangles for buildings
  // - Abstract geometric art with overlapping shapes
  // - A simple face using basic shapes
  // - A flower garden with circles and lines
  
}`,
      solution: `function setup() {
  createCanvas(600, 400);
  background(30, 30, 40);
}

function draw() {
  // Sunset sky gradient effect
  for (let i = 0; i < height; i++) {
    let alpha = map(i, 0, height, 0, 255);
    stroke(255, 150, 100, alpha);
    line(0, i, width, i);
  }
  
  // Sun
  fill(255, 200, 100, 200);
  noStroke();
  circle(150, 100, 120);
  
  // Buildings
  fill(50, 50, 70);
  rect(0, 250, 100, 150);
  rect(100, 200, 80, 200);
  rect(180, 280, 60, 120);
  rect(240, 220, 90, 180);
  
  // Windows
  fill(255, 255, 150, 150);
  rect(20, 270, 15, 20);
  rect(50, 270, 15, 20);
  rect(120, 220, 12, 15);
  rect(140, 240, 12, 15);
  
  // Stars
  fill(255, 255, 255, 180);
  circle(450, 50, 3);
  circle(520, 80, 2);
  circle(380, 30, 4);
}`,
      hints: [
        "Try using a loop to create gradient effects",
        "Experiment with the 4th parameter in colors for transparency",
        "Think about layering - draw background elements first",
        "Use map() function to create smooth color transitions"
      ],
      duration: 20,
      completed: false
    }
  ]);

  const completedCount = lessonContent.filter(content => content.completed).length;
  const progressPercentage = (completedCount / lessonContent.length) * 100;
  const totalDuration = lessonContent.reduce((sum, content) => sum + content.duration, 0);
  const currentContent = lessonContent[currentContentIndex];

  const markContentComplete = () => {
    const updated = [...lessonContent];
    updated[currentContentIndex].completed = true;
    setCurrentContentIndex(currentContentIndex);
  };

  const nextContent = () => {
    if (currentContentIndex < lessonContent.length - 1) {
      setCurrentContentIndex(currentContentIndex + 1);
      setShowHints(false);
      setShowSolution(false);
      setUserCode(lessonContent[currentContentIndex + 1].code || "");
    }
  };

  const prevContent = () => {
    if (currentContentIndex > 0) {
      setCurrentContentIndex(currentContentIndex - 1);
      setShowHints(false);
      setShowSolution(false);
      setUserCode(lessonContent[currentContentIndex - 1].code || "");
    }
  };

  const resetCode = () => {
    setUserCode(currentContent.code || "");
  };

  const copyCode = () => {
    navigator.clipboard.writeText(userCode);
  };

  // Initialize user code when component mounts or content changes
  if (userCode === "" && currentContent.code) {
    setUserCode(currentContent.code);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack}>← Back to Course</Button>
        <div className="flex-1">
          <p className="text-sm text-muted-foreground">{courseTitle}</p>
          <h1 className="text-2xl font-bold">{lessonTitle}</h1>
        </div>
      </div>

      <div className="flex gap-6 h-[700px]">
        {/* Main Content - 75% */}
        <div className="flex-none" style={{ width: '75%' }}>
          <Card className="h-full">
            <CardContent className="p-6 h-full">
              <Tabs defaultValue="instructions" className="w-full h-full flex flex-col">
                <TabsList className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground mb-4">
                  <TabsTrigger 
                    value="instructions" 
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all"
                    style={{"--tw-bg-opacity": "1"}}
                    data-active-bg="white"
                  >
                    Instructions
                  </TabsTrigger>
                  <TabsTrigger 
                    value="code" 
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all"
                    style={{"--tw-bg-opacity": "1"}}
                    data-active-bg="white"
                  >
                    Code Editor
                  </TabsTrigger>
                  <TabsTrigger 
                    value="preview" 
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all"
                    style={{"--tw-bg-opacity": "1"}}
                    data-active-bg="white"
                  >
                    Preview
                  </TabsTrigger>
                </TabsList>
                
                <style jsx>{`
                  [data-state="active"] {
                    background-color: white !important;
                    color: black !important;
                    box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05) !important;
                  }
                `}</style>
                
                <TabsContent value="instructions" className="flex-1 mt-0">
                  <div className="h-full bg-muted/30 rounded-lg p-6 overflow-y-auto">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {currentContent.content}
                    </ReactMarkdown>
                  </div>
                </TabsContent>
                
                <TabsContent value="code" className="flex-1 mt-0">
                  <div className="h-full">
                    <CodeEditor initialCode={userCode} onChange={setUserCode} />
                  </div>
                </TabsContent>
                
                <TabsContent value="preview" className="flex-1 mt-0">
                  <div className="h-full bg-gray-100 rounded-lg flex items-center justify-center border">
                    <div className="text-center space-y-2">
                      <div className="size-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg mx-auto flex items-center justify-center">
                        <Play className="size-8 text-white" />
                      </div>
                      <p className="text-sm font-medium">Click Run to see your code in action</p>
                      <Button size="sm" className="mt-2">
                        <Play className="size-4 mr-2" />
                        Run Code
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar - 25% */}
        <div className="flex-none space-y-4 overflow-y-auto" style={{ width: '25%' }}>
          {/* Navigation */}
          <Card>
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={prevContent}
                  disabled={currentContentIndex === 0}
                >
                  ← Prev
                </Button>
                {currentContentIndex === lessonContent.length - 1 ? (
                  <Button 
                    size="sm" 
                    className="bg-green-600 hover:bg-green-700"
                    onClick={onComplete}
                  >
                    🎉 Complete
                  </Button>
                ) : (
                  <Button size="sm" onClick={nextContent}>
                    Next →
                  </Button>
                )}
              </div>
              
              <div className="flex items-center justify-center gap-1">
                {lessonContent.map((_, index) => (
                  <div 
                    key={index}
                    className={`size-2 rounded-full transition-colors ${
                      index === currentContentIndex 
                        ? 'bg-primary' 
                        : index < currentContentIndex 
                          ? 'bg-green-500' 
                          : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Current Content Info */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline">{currentContent.type.toUpperCase()}</Badge>
                <span className="text-xs text-muted-foreground">{currentContent.duration}min</span>
              </div>
              <h3 className="font-semibold text-sm mb-2">{currentContent.title}</h3>
              <p className="text-xs text-muted-foreground mb-3">{currentContent.description}</p>
              <Button 
                variant="outline" 
                size="sm"
                className="w-full"
                onClick={markContentComplete}
                disabled={currentContent.completed}
              >
                {currentContent.completed ? 'Completed' : 'Mark Complete'}
              </Button>
            </CardContent>
          </Card>

          {/* Progress */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="size-4" />
                <span className="font-medium text-sm">Progress</span>
              </div>
              <div className="flex justify-between text-xs mb-2">
                <span>Completed</span>
                <span>{completedCount}/{lessonContent.length}</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </CardContent>
          </Card>



          {/* Hints */}
          {currentContent.hints && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="size-4" />
                    <span className="font-medium text-sm">Hints</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowHints(!showHints)}
                  >
                    {showHints ? 'Hide' : 'Show'}
                  </Button>
                </div>
                {showHints && (
                  <div className="space-y-2">
                    {currentContent.hints.map((hint, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 bg-yellow-50 rounded text-xs">
                        <span className="size-4 bg-yellow-200 text-yellow-800 rounded-full flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </span>
                        <span>{hint}</span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Solution */}
          {currentContent.solution && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Code2 className="size-4" />
                    <span className="font-medium text-sm">Solution</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowSolution(!showSolution)}
                  >
                    {showSolution ? 'Hide' : 'Show'}
                  </Button>
                </div>
                {showSolution && (
                  <ScrollArea className="h-32">
                    <pre className="text-xs bg-muted p-2 rounded overflow-x-auto">
                      <code>{currentContent.solution}</code>
                    </pre>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          )}

          {/* All Lessons List */}
          <Card>
            <CardContent className="p-4">
              <h4 className="font-medium text-sm mb-2">All Lessons</h4>
              <div className="space-y-2">
                {lessonContent.map((content, index) => (
                  <div 
                    key={content.id}
                    className={`flex items-center gap-2 p-2 rounded text-xs cursor-pointer transition-colors ${
                      index === currentContentIndex 
                        ? 'bg-primary/10 border border-primary/20' 
                        : 'hover:bg-muted/50'
                    }`}
                    onClick={() => {
                      setCurrentContentIndex(index);
                      setShowHints(false);
                      setShowSolution(false);
                      setUserCode(content.code || "");
                    }}
                  >
                    {content.completed ? (
                      <CheckCircle className="size-3 text-green-500" />
                    ) : (
                      <Circle className="size-3 text-muted-foreground" />
                    )}
                    <span className="flex-1 truncate">{content.title}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Tips */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="size-4" />
                <span className="font-medium text-sm">Tips</span>
              </div>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>💡 Take your time with each concept</p>
                <p>🔧 Experiment with the code</p>
                <p>💭 Use hints when stuck</p>
                <p>🎯 Practice makes perfect</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
          {/* Navigation */}
}
