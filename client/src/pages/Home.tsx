import { useLocation } from "wouter";
import { courseData } from "@/lib/courseData";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Code2, Zap } from "lucide-react";

export default function Home() {
    const [, setLocation] = useLocation();

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50 dark:from-slate-900 dark:to-slate-800">
            {/* Header */}
            <div className="bg-white dark:bg-slate-900 border-b border-border">
                <div className="max-w-6xl mx-auto px-4 py-16">
                    <div className="mb-4">
                        <div className="inline-block bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                            Professional Development
                        </div>
                    </div>
                    <h1 className="text-5xl font-bold text-foreground mb-4">
                        Modern C# for Automation Engineers
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl">
                        Learn object-oriented programming by building a real-world project management system.
                        Transition from PLC logic to professional C# development with practical, hands-on lessons.
                    </p>
                </div>
            </div>

            {/* Course Overview */}
            <div className="max-w-6xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    <Card>
                        <CardHeader>
                            <BookOpen className="w-8 h-8 text-blue-600 mb-2" />
                            <CardTitle>Comprehensive Curriculum</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                                From OOP fundamentals to web development with Blazor and Entity Framework Core.
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <Code2 className="w-8 h-8 text-amber-600 mb-2" />
                            <CardTitle>Project-Based Learning</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                                Build the "Engineering Project and Resource Manager" from the ground up.
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <Zap className="w-8 h-8 text-green-600 mb-2" />
                            <CardTitle>Practical & Relevant</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                                Every concept applies directly to real office workflows and automation challenges.
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Course Modules */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold mb-8 text-foreground">Course Modules</h2>
                    <div className="space-y-6">
                        {courseData.map((module) => (
                            <Card key={module.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                                <CardHeader className="bg-gradient-to-r from-blue-50 to-slate-50 dark:from-blue-950/30 dark:to-slate-950/30">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-1">
                                                Module {module.moduleNumber}
                                            </div>
                                            <CardTitle className="text-2xl">{module.title}</CardTitle>
                                            <CardDescription className="mt-2">{module.description}</CardDescription>
                                        </div>
                                        <div className="text-sm font-semibold text-muted-foreground bg-white dark:bg-slate-800 px-3 py-1 rounded-full">
                                            {module.lessons.length} lessons
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {module.lessons.map((lesson) => (
                                            <Button
                                                key={lesson.id}
                                                onClick={() => setLocation(`/lesson/${lesson.id}`)}
                                                variant="outline"
                                                className="justify-start h-auto py-3 px-4 text-left"
                                            >
                                                <div className="flex-1 twrap">
                                                    <div className="font-semibold text-foreground">
                                                        Lesson {lesson.lessonNumber}: {lesson.title}
                                                    </div>
                                                    <div className="text-xs text-muted-foreground mt-1">
                                                        {lesson.estimatedTime} minutes
                                                    </div>
                                                </div>
                                            </Button>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Course Structure */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-border p-8 mb-16">
                    <h2 className="text-2xl font-bold mb-6 text-foreground">Course Structure</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-foreground">
                                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                                Desktop Application (WinForms)
                            </h3>
                            <p className="text-muted-foreground">
                                Start with Windows Forms to master OOP fundamentals. Build the Project Dashboard with classes, properties, methods, and encapsulation.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-foreground">
                                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                                Web Application (Blazor)
                            </h3>
                            <p className="text-muted-foreground">
                                Transition to web development using Blazor and Entity Framework Core. Deploy your application to the cloud with database persistence.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Getting Started */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 rounded-lg p-8 text-white mb-16">
                    <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
                    <p className="mb-6 text-blue-100">
                        Begin with Module 1 to learn the fundamentals of object-oriented programming and build your first C# application.
                    </p>
                    <Button
                        onClick={() => setLocation(`/lesson/${courseData[0].lessons[0].id}`)}
                        className="bg-white text-blue-600 hover:bg-blue-50"
                    >
                        Start Module 1, Lesson 1
                    </Button>
                </div>

                {/* Footer Info */}
                <div className="text-center text-muted-foreground pb-8">
                    <p>
                        Designed for automation engineers transitioning to modern C# development.
                        <br />
                        All lessons include practical code examples and real-world applications.
                    </p>
                </div>
            </div>
        </div>
    );
}
