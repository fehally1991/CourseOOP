import { useParams, useLocation } from "wouter";
import { getLessonById, getNextLesson, getPreviousLesson, getModuleById } from "@/lib/courseData";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { Streamdown } from "streamdown";

export default function Lesson() {
  const params = useParams<{ lessonId: string }>();
  const [, setLocation] = useLocation();
  
  const lesson = getLessonById(params.lessonId || "");
  const module = lesson ? getModuleById(lesson.moduleId) : undefined;
  const nextLesson = lesson ? getNextLesson(lesson.id) : undefined;
  const prevLesson = lesson ? getPreviousLesson(lesson.id) : undefined;

  if (!lesson || !module) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Lesson not found</h1>
          <Button onClick={() => setLocation("/")} variant="default">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-border sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-sm text-muted-foreground">
                Module {module.moduleNumber} • Lesson {lesson.lessonNumber}
              </p>
              <h1 className="text-3xl font-bold text-foreground">{lesson.title}</h1>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{lesson.estimatedTime} min</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Learning Objectives */}
        <div className="mb-12 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-foreground">Learning Objectives</h2>
          <ul className="space-y-2">
            {lesson.objectives.map((objective, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-foreground">{objective}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Lesson Content */}
        <div className="prose dark:prose-invert max-w-none mb-12">
          <Streamdown>{lesson.content}</Streamdown>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-border">
          {prevLesson ? (
            <Button
              onClick={() => setLocation(`/lesson/${prevLesson.id}`)}
              variant="outline"
              className="flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Lesson
            </Button>
          ) : (
            <div />
          )}
          
          <Button
            onClick={() => setLocation("/")}
            variant="outline"
          >
            Back to Course
          </Button>

          {nextLesson ? (
            <Button
              onClick={() => setLocation(`/lesson/${nextLesson.id}`)}
              className="flex items-center gap-2"
            >
              Next Lesson
              <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
