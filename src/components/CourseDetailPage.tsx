import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { 
  Play, 
  CheckCircle, 
  Lock, 
  Clock, 
  Users, 
  Star, 
  BookOpen,
  Download,
  Award,
  Code2,
  Video,
  FileText
} from "lucide-react";

interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'exercise' | 'quiz';
  duration: string;
  completed: boolean;
  locked: boolean;
}

interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  completed: boolean;
}

interface CourseDetailProps {
  course: {
    title: string;
    description: string;
    duration: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    students: number;
    thumbnail: string;
    category: string;
    completed?: boolean;
  };
  onBack: () => void;
  onLessonStart?: (lesson: any) => void;
}

export function CourseDetailPage({ course, onBack, onLessonStart }: CourseDetailProps) {
  const [enrollmentStatus, setEnrollmentStatus] = useState<'not_enrolled' | 'enrolled' | 'completed'>('not_enrolled');
  const [currentLesson, setCurrentLesson] = useState<string | null>(null);

  const modules: Module[] = [
    {
      id: '1',
      title: 'Getting Started',
      description: 'Introduction to creative coding and setting up your environment',
      completed: true,
      lessons: [
        { id: '1-1', title: 'What is Creative Coding?', type: 'video', duration: '8 min', completed: true, locked: false },
        { id: '1-2', title: 'Setting up p5.js', type: 'video', duration: '12 min', completed: true, locked: false },
        { id: '1-3', title: 'Your First Sketch', type: 'exercise', duration: '15 min', completed: true, locked: false },
        { id: '1-4', title: 'Understanding the Canvas', type: 'reading', duration: '5 min', completed: true, locked: false }
      ]
    },
    {
      id: '2',
      title: 'Drawing Basics',
      description: 'Learn fundamental drawing functions and coordinate systems',
      completed: false,
      lessons: [
        { id: '2-1', title: 'Coordinate System', type: 'video', duration: '10 min', completed: true, locked: false },
        { id: '2-2', title: 'Basic Shapes', type: 'video', duration: '15 min', completed: true, locked: false },
        { id: '2-3', title: 'Colors and Styling', type: 'exercise', duration: '20 min', completed: false, locked: false },
        { id: '2-4', title: 'Drawing Challenge', type: 'exercise', duration: '30 min', completed: false, locked: false },
        { id: '2-5', title: 'Quiz: Drawing Fundamentals', type: 'quiz', duration: '10 min', completed: false, locked: false }
      ]
    },
    {
      id: '3',
      title: 'Animation and Interaction',
      description: 'Bring your sketches to life with animation and user interaction',
      completed: false,
      lessons: [
        { id: '3-1', title: 'Animation Loop', type: 'video', duration: '12 min', completed: false, locked: false },
        { id: '3-2', title: 'Variables and Motion', type: 'video', duration: '18 min', completed: false, locked: false },
        { id: '3-3', title: 'Mouse Interaction', type: 'exercise', duration: '25 min', completed: false, locked: false },
        { id: '3-4', title: 'Keyboard Input', type: 'exercise', duration: '20 min', completed: false, locked: true },
        { id: '3-5', title: 'Interactive Art Project', type: 'exercise', duration: '45 min', completed: false, locked: true }
      ]
    },
    {
      id: '4',
      title: 'Advanced Techniques',
      description: 'Explore advanced concepts like transforms, particles, and physics',
      completed: false,
      lessons: [
        { id: '4-1', title: 'Transformations', type: 'video', duration: '20 min', completed: false, locked: true },
        { id: '4-2', title: 'Particle Systems', type: 'video', duration: '25 min', completed: false, locked: true },
        { id: '4-3', title: 'Physics Simulation', type: 'exercise', duration: '40 min', completed: false, locked: true },
        { id: '4-4', title: 'Final Project', type: 'exercise', duration: '60 min', completed: false, locked: true }
      ]
    }
  ];

  const totalLessons = modules.reduce((acc, module) => acc + module.lessons.length, 0);
  const completedLessons = modules.reduce((acc, module) => 
    acc + module.lessons.filter(lesson => lesson.completed).length, 0
  );
  const progressPercentage = (completedLessons / totalLessons) * 100;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="size-4" />;
      case 'reading': return <FileText className="size-4" />;
      case 'exercise': return <Code2 className="size-4" />;
      case 'quiz': return <BookOpen className="size-4" />;
      default: return <BookOpen className="size-4" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-500';
      case 'Intermediate': return 'bg-yellow-500';
      case 'Advanced': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const handleEnroll = () => {
    setEnrollmentStatus('enrolled');
  };

  const startLesson = (lessonId: string) => {
    setCurrentLesson(lessonId);
    // Find the lesson object
    const lesson = modules.flatMap(m => m.lessons).find(l => l.id === lessonId);
    if (lesson && onLessonStart) {
      onLessonStart({
        ...lesson,
        moduleTitle: modules.find(m => m.lessons.some(l => l.id === lessonId))?.title
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{course.title}</h1>
          <p className="text-muted-foreground">{course.category}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Course Preview */}
          <Card>
            <CardContent className="p-0">
              <div className="aspect-video bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 rounded-lg overflow-hidden relative">
                <img 
                  src={course.thumbnail} 
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Button size="lg" className="bg-white/10 backdrop-blur-sm hover:bg-white/20">
                    <Play className="size-6 mr-2" />
                    Preview Course
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Course Content */}
          <Tabs defaultValue="curriculum" className="space-y-4">
            <TabsList>
              <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="curriculum" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">Course Content</h3>
                <div className="text-sm text-muted-foreground">
                  {totalLessons} lessons • {course.duration}
                </div>
              </div>

              <Accordion type="multiple" className="space-y-2">
                {modules.map((module) => (
                  <AccordionItem key={module.id} value={module.id}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center justify-between w-full pr-4">
                        <div className="flex items-center gap-3">
                          {module.completed ? (
                            <CheckCircle className="size-5 text-green-500" />
                          ) : (
                            <div className="size-5 border-2 border-muted rounded-full" />
                          )}
                          <div className="text-left">
                            <p className="font-medium">{module.title}</p>
                            <p className="text-sm text-muted-foreground">{module.lessons.length} lessons</p>
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2">
                      <div className="pl-8 space-y-2">
                        <p className="text-sm text-muted-foreground mb-3">{module.description}</p>
                        {module.lessons.map((lesson) => (
                          <div 
                            key={lesson.id} 
                            className={`flex items-center justify-between p-3 rounded-lg border ${
                              lesson.locked ? 'opacity-50' : 'hover:bg-muted/50 cursor-pointer'
                            }`}
                            onClick={() => !lesson.locked && startLesson(lesson.id)}
                          >
                            <div className="flex items-center gap-3">
                              {lesson.completed ? (
                                <CheckCircle className="size-4 text-green-500" />
                              ) : lesson.locked ? (
                                <Lock className="size-4 text-muted-foreground" />
                              ) : (
                                <div className="size-4 border border-muted rounded-full" />
                              )}
                              {getTypeIcon(lesson.type)}
                              <span className="text-sm">{lesson.title}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="size-3" />
                              {lesson.duration}
                            </div>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>

            <TabsContent value="overview" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>What you'll learn</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="size-4 text-green-500" />
                    <span>Fundamentals of creative coding with p5.js</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="size-4 text-green-500" />
                    <span>Drawing shapes, colors, and patterns</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="size-4 text-green-500" />
                    <span>Creating animations and interactive experiences</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="size-4 text-green-500" />
                    <span>Advanced techniques like particle systems</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="size-4 text-green-500" />
                    <span>Building and sharing your own creative projects</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{course.description}</p>
                  <p className="mt-4">
                    This comprehensive course takes you from complete beginner to creating stunning 
                    interactive art and animations. You'll learn through hands-on projects and 
                    build a portfolio of creative coding works.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Prerequisites</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm">
                    <li>• Basic computer skills</li>
                    <li>• No programming experience required</li>
                    <li>• A creative mindset and willingness to experiment</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="space-y-4">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold">4.8</div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="size-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <div className="text-sm text-muted-foreground">2,847 reviews</div>
                </div>
                <div className="flex-1 space-y-2">
                  {[5,4,3,2,1].map((rating) => (
                    <div key={rating} className="flex items-center gap-2">
                      <span className="text-sm w-8">{rating} ★</span>
                      <Progress value={rating === 5 ? 75 : rating === 4 ? 20 : 3} className="flex-1" />
                      <span className="text-sm text-muted-foreground w-12">
                        {rating === 5 ? '75%' : rating === 4 ? '20%' : '3%'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {[
                  {
                    name: 'Sarah Chen',
                    rating: 5,
                    comment: 'Amazing course! I went from knowing nothing about coding to creating beautiful interactive art. The instructor explains everything clearly.',
                    date: '2 weeks ago'
                  },
                  {
                    name: 'Mike Rodriguez',
                    rating: 5,
                    comment: 'Perfect for beginners. The projects are fun and the progression is just right. Highly recommended!',
                    date: '1 month ago'
                  },
                  {
                    name: 'Lisa Park',
                    rating: 4,
                    comment: 'Great content and examples. Would love to see more advanced topics covered in future courses.',
                    date: '1 month ago'
                  }
                ].map((review, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Avatar className="size-10">
                          <AvatarFallback>{review.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{review.name}</span>
                            <div className="flex items-center">
                              {[1,2,3,4,5].map((star) => (
                                <Star key={star} className={`size-3 ${star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}`} />
                              ))}
                            </div>
                            <span className="text-sm text-muted-foreground">{review.date}</span>
                          </div>
                          <p className="text-sm">{review.comment}</p>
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
          {/* Enrollment Card */}
          <Card>
            <CardContent className="p-6">
              {enrollmentStatus === 'not_enrolled' ? (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">Free</div>
                    <p className="text-sm text-muted-foreground">Full access to all content</p>
                  </div>
                  <Button className="w-full" onClick={() => {
                    handleEnroll();
                    // Also start the first lesson
                    const firstLesson = modules[0]?.lessons[0];
                    if (firstLesson) {
                      startLesson(firstLesson.id);
                    }
                  }}>
                    Start Learning
                  </Button>
                  <div className="text-center text-xs text-muted-foreground">
                    Start learning immediately
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-lg font-medium">Your Progress</div>
                    <div className="text-2xl font-bold text-green-600">{Math.round(progressPercentage)}%</div>
                  </div>
                  <Progress value={progressPercentage} />
                  <div className="text-center text-sm text-muted-foreground">
                    {completedLessons} of {totalLessons} lessons completed
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => {
                      // Find the first incomplete lesson or first lesson if all complete
                      const firstIncompleteLesson = modules.flatMap(m => m.lessons).find(l => !l.completed && !l.locked);
                      const firstLesson = modules[0]?.lessons[0];
                      const lessonToStart = firstIncompleteLesson || firstLesson;
                      if (lessonToStart) {
                        startLesson(lessonToStart.id);
                      }
                    }}
                  >
                    Continue Learning
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Course Info */}
          <Card>
            <CardHeader>
              <CardTitle>Course Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Difficulty</span>
                <Badge className={getDifficultyColor(course.difficulty)}>
                  {course.difficulty}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Students</span>
                <span>{course.students.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Lessons</span>
                <span>{totalLessons}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Certificate</span>
                <div className="flex items-center gap-1">
                  <Award className="size-4" />
                  <span>Yes</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <Card>
            <CardHeader>
              <CardTitle>What's Included</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Video className="size-4 text-blue-500" />
                <span className="text-sm">HD video lessons</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="size-4 text-green-500" />
                <span className="text-sm">Downloadable resources</span>
              </div>
              <div className="flex items-center gap-2">
                <Code2 className="size-4 text-purple-500" />
                <span className="text-sm">Hands-on exercises</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="size-4 text-yellow-500" />
                <span className="text-sm">Certificate of completion</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="size-4 text-pink-500" />
                <span className="text-sm">Community access</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}