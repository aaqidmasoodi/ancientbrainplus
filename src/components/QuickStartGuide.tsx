import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { CheckCircle, Circle, Play, Code2, Rocket, Lightbulb } from "lucide-react";
import { CodeEditor } from "./CodeEditor";

interface QuickStartStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  code?: string;
  preview?: string;
}

interface QuickStartGuideProps {
  onBack: () => void;
  guideType?: string;
}

export function QuickStartGuide({ onBack, guideType = 'quickstart' }: QuickStartGuideProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const getGuideContent = (type: string) => {
    switch (type) {
      case 'quickstart':
        return {
          title: 'Quick Start Guide',
          description: 'Get started with creative coding in 5 easy steps',
          steps: [
            {
              id: '1',
              title: 'Create Your First Canvas',
              description: 'Learn how to set up a basic p5.js canvas',
              completed: false,
              code: `function setup() {
  createCanvas(400, 400);
  background(220);
}

function draw() {
  // Your drawing code goes here
}`,
              preview: 'A basic gray canvas will appear'
            },
            {
              id: '2',
              title: 'Draw Your First Shape',
              description: 'Add a colorful circle to your canvas',
              completed: false,
              code: `function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
  
  // Set fill color to red
  fill(255, 0, 0);
  
  // Draw a circle at center
  circle(200, 200, 100);
}`,
              preview: 'A red circle in the center of the canvas'
            },
            {
              id: '3',
              title: 'Add Animation',
              description: 'Make your circle move across the screen',
              completed: false,
              code: `let x = 0;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
  
  fill(255, 0, 0);
  circle(x, 200, 50);
  
  // Move the circle
  x = x + 2;
  
  // Reset position when off screen
  if (x > width + 25) {
    x = -25;
  }
}`,
              preview: 'A red circle moving from left to right'
            }
          ]
        };
      case 'p5js':
        return {
          title: 'New p5.js World',
          description: 'Create 2D graphics and animations with p5.js',
          steps: [
            {
              id: '1',
              title: 'Setup Your Canvas',
              description: 'Initialize a p5.js canvas with custom dimensions',
              completed: false,
              code: `function setup() {
  createCanvas(800, 600);
  background(50);
}

function draw() {
  // Animation loop
}`,
              preview: 'Dark canvas ready for graphics'
            },
            {
              id: '2',
              title: 'Draw Basic Shapes',
              description: 'Learn to draw rectangles, circles, and lines',
              completed: false,
              code: `function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(50);
  
  // Rectangle
  fill(255, 100, 100);
  rect(100, 100, 150, 100);
  
  // Circle
  fill(100, 255, 100);
  circle(400, 200, 120);
  
  // Line
  stroke(255);
  strokeWeight(3);
  line(50, 400, 750, 400);
}`,
              preview: 'Colorful shapes on dark background'
            },
            {
              id: '3',
              title: 'Add Interactivity',
              description: 'Make your graphics respond to mouse input',
              completed: false,
              code: `function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(50);
  
  // Follow mouse
  fill(255, mouseX / 3, mouseY / 2);
  circle(mouseX, mouseY, 50);
  
  // Draw trail
  stroke(255, 100);
  line(pmouseX, pmouseY, mouseX, mouseY);
}`,
              preview: 'Interactive circle that follows your mouse'
            }
          ]
        };
      case 'threejs':
        return {
          title: 'New Three.js Scene',
          description: 'Build 3D environments and games',
          steps: [
            {
              id: '1',
              title: 'Create 3D Scene',
              description: 'Set up a basic Three.js scene with camera and renderer',
              completed: false,
              code: `// Create scene, camera, renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

camera.position.z = 5;`,
              preview: 'Empty 3D scene ready for objects'
            },
            {
              id: '2',
              title: 'Add 3D Objects',
              description: 'Create and add geometric shapes to your scene',
              completed: false,
              code: `// Create a cube
const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

// Render the scene
function animate() {
  requestAnimationFrame(animate);
  
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  
  renderer.render(scene, camera);
}

animate();`,
              preview: 'Rotating green cube in 3D space'
            }
          ]
        };
      case 'generative':
        return {
          title: 'Generative Art',
          description: 'Create algorithmic masterpieces',
          steps: [
            {
              id: '1',
              title: 'Random Patterns',
              description: 'Generate art using random numbers and loops',
              completed: false,
              code: `function setup() {
  createCanvas(800, 800);
  background(20);
  noLoop();
}

function draw() {
  for (let i = 0; i < 1000; i++) {
    let x = random(width);
    let y = random(height);
    let size = random(5, 20);
    
    fill(random(255), random(255), random(255), 150);
    noStroke();
    circle(x, y, size);
  }
}`,
              preview: 'Random colorful circles creating abstract art'
            },
            {
              id: '2',
              title: 'Mathematical Patterns',
              description: 'Use math functions to create structured designs',
              completed: false,
              code: `function setup() {
  createCanvas(800, 800);
  background(0);
  noLoop();
}

function draw() {
  translate(width/2, height/2);
  
  for (let i = 0; i < 360; i += 5) {
    let x = cos(radians(i)) * 200;
    let y = sin(radians(i)) * 200;
    
    fill(i, 255, 255 - i, 100);
    noStroke();
    circle(x, y, 20);
  }
}`,
              preview: 'Mathematical spiral pattern with color gradients'
            }
          ]
        };
      case 'interactive':
        return {
          title: 'Interactive Demo',
          description: 'Build engaging user experiences',
          steps: [
            {
              id: '1',
              title: 'Mouse Interaction',
              description: 'Create elements that respond to mouse movement',
              completed: false,
              code: `let particles = [];

function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(20, 50);
  
  // Add particle at mouse position
  if (mouseIsPressed) {
    particles.push({
      x: mouseX,
      y: mouseY,
      vx: random(-2, 2),
      vy: random(-2, 2),
      life: 255
    });
  }
  
  // Update and draw particles
  for (let i = particles.length - 1; i >= 0; i--) {
    let p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 2;
    
    fill(255, p.life);
    noStroke();
    circle(p.x, p.y, 10);
    
    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  }
}`,
              preview: 'Click and drag to create particle trails'
            }
          ]
        };
      default:
        return getGuideContent('quickstart');
    }
  };

  const guideContent = getGuideContent(guideType);
  const [steps, setSteps] = useState<QuickStartStep[]>(guideContent.steps);

  const completedSteps = steps.filter(step => step.completed).length;
  const progressPercentage = (completedSteps / steps.length) * 100;

  const completeStep = (stepIndex: number) => {
    const newSteps = [...steps];
    newSteps[stepIndex].completed = true;
    setSteps(newSteps);
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = steps[currentStep];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{guideContent.title}</h1>
          <p className="text-muted-foreground">{guideContent.description}</p>
        </div>
      </div>

      <div className="flex gap-6 h-[700px]">
        {/* Main Content - 75% */}
        <div className="flex-none" style={{ width: '75%' }}>
          <Card className="h-full">
            <CardContent className="p-6 h-full">
              <Tabs defaultValue="code" className="w-full h-full flex flex-col">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="code" className="flex items-center gap-2">
                    <Code2 className="size-4" />
                    Code Editor
                  </TabsTrigger>
                  <TabsTrigger value="preview" className="flex items-center gap-2">
                    <Play className="size-4" />
                    Preview
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="code" className="flex-1 mt-0">
                  <div className="h-full">
                    <CodeEditor initialCode={currentStepData.code || ''} />
                  </div>
                </TabsContent>
                
                <TabsContent value="preview" className="flex-1 mt-0">
                  <div className="h-full bg-gray-100 rounded-lg flex items-center justify-center border">
                    <div className="text-center space-y-2">
                      <div className="size-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg mx-auto flex items-center justify-center">
                        <Play className="size-8 text-white" />
                      </div>
                      <p className="text-sm font-medium">Click Run to see your code in action</p>
                      <p className="text-xs text-muted-foreground">{currentStepData.preview}</p>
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
                  onClick={prevStep}
                  disabled={currentStep === 0}
                >
                  ← Prev
                </Button>
                {currentStep === steps.length - 1 ? (
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    🎉 Complete
                  </Button>
                ) : (
                  <Button size="sm" onClick={nextStep}>
                    Next →
                  </Button>
                )}
              </div>
              
              <div className="flex items-center justify-center gap-1">
                {steps.map((_, index) => (
                  <div 
                    key={index}
                    className={`size-2 rounded-full transition-colors ${
                      index === currentStep 
                        ? 'bg-primary' 
                        : index < currentStep 
                          ? 'bg-green-500' 
                          : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Current Step Info */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline">{currentStep + 1}/{steps.length}</Badge>
                {currentStepData.completed && (
                  <CheckCircle className="size-4 text-green-500" />
                )}
              </div>
              <h3 className="font-semibold text-sm mb-2">{currentStepData.title}</h3>
              <p className="text-xs text-muted-foreground mb-3">{currentStepData.description}</p>
              <Button 
                variant="outline" 
                size="sm"
                className="w-full"
                onClick={() => completeStep(currentStep)}
                disabled={currentStepData.completed}
              >
                {currentStepData.completed ? 'Completed' : 'Mark Complete'}
              </Button>
            </CardContent>
          </Card>

          {/* Progress */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Rocket className="size-4" />
                <span className="font-medium text-sm">Progress</span>
              </div>
              <div className="flex justify-between text-xs mb-2">
                <span>Completed</span>
                <span>{completedSteps}/{steps.length}</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </CardContent>
          </Card>

          {/* Tips */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="size-4" />
                <span className="font-medium text-sm">Tips</span>
              </div>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>• Run code frequently</p>
                <p>• Experiment with values</p>
                <p>• Use console for debugging</p>
                <p>• Save progress regularly</p>
              </div>
            </CardContent>
          </Card>

          {/* All Steps List */}
          <Card>
            <CardContent className="p-4">
              <h4 className="font-medium text-sm mb-2">All Steps</h4>
              <div className="space-y-2">
                {steps.map((step, index) => (
                  <div 
                    key={step.id}
                    className={`flex items-center gap-2 p-2 rounded text-xs cursor-pointer transition-colors ${
                      index === currentStep 
                        ? 'bg-primary/10 border border-primary/20' 
                        : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setCurrentStep(index)}
                  >
                    {step.completed ? (
                      <CheckCircle className="size-3 text-green-500" />
                    ) : (
                      <Circle className="size-3 text-muted-foreground" />
                    )}
                    <span className="flex-1 truncate">{step.title}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Completion Message */}
      {completedSteps === steps.length && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-6 text-center">
            <div className="size-16 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <CheckCircle className="size-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-green-800 mb-2">Congratulations! 🎉</h3>
            <p className="text-green-700 mb-4">
              You've completed the Quick Start Guide! You now have the basics to create amazing interactive art.
            </p>
            <div className="flex gap-2 justify-center">
              <Button>Explore More Tutorials</Button>
              <Button variant="outline">Share Your Creation</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}