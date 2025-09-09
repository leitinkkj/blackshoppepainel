
'use client';

import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { courses } from '@/lib/placeholder-data';
import type { Course } from '@/lib/placeholder-data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BookUser, CheckCircle, Clock, PlayCircle, Video, BookCopy, PlusCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

type Lesson = Course['modules'][0]['lessons'][0];

export default function CoursePage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const currentCourse = courses.find((c) => c.slug === slug);
  const [activeLesson, setActiveLesson] = React.useState<Lesson | undefined>(currentCourse?.modules[0]?.lessons[0]);

  if (!currentCourse || !activeLesson) {
    notFound();
  }
  
  // Calculate total lessons for the current course for progress bar
  const totalLessons = currentCourse.modules.reduce((acc, module) => acc + module.lessons.length, 0);
  const completedLessons = 5; // Static example

  // Generate default values to keep all accordions open
  const defaultAccordionValue = courses.flatMap((course, courseIndex) => 
    course.modules.map((_, moduleIndex) => `course-${courseIndex}-module-${moduleIndex}`)
  );

  const handleLessonClick = (lesson: Lesson, course: Course) => {
    // Note: In a real app, you might want to update the URL with next/router
    // to reflect the new course slug if the lesson is from a different course.
    // For now, we just update the player and highlight the active lesson.
    setActiveLesson(lesson);
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 w-full flex flex-col lg:flex-row">
        
        {/* Main Content - Video Player */}
        <div className="flex-1 flex flex-col bg-black">
          <div className="relative aspect-video bg-black flex items-center justify-center">
            {activeLesson.videoUrl ? (
                <iframe 
                    src={activeLesson.videoUrl} 
                    title={activeLesson.title} 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-full"
                ></iframe>
            ) : (
                <div className='text-center text-muted-foreground'>
                    <Video className="w-16 h-16 mx-auto mb-2"/>
                    <p>Selecione uma aula para começar.</p>
                </div>
            )}
          </div>
          <div className="p-6 space-y-4">
            <h1 className="text-3xl font-headline font-bold text-white">{activeLesson.title}</h1>
            <div className='flex items-center gap-6 text-muted-foreground'>
                <div className="flex items-center gap-2">
                    <BookUser className="w-5 h-5 text-primary" />
                    <span>Instrutor(a): {currentCourse.instructor.name}</span>
                </div>
                 <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span>Duração: {activeLesson.duration}</span>
                </div>
            </div>
            <p className="text-foreground/80">{currentCourse.description}</p>
          </div>
        </div>

        {/* Sidebar - Unified Playlist */}
        <aside className="w-full lg:w-[450px] lg:max-w-md border-l border-white/10 flex-shrink-0 flex flex-col">
            <div className="p-6 space-y-4 border-b border-white/10">
                <h2 className="text-xl font-headline font-bold text-white flex items-center gap-2">
                  <BookCopy className="w-6 h-6 text-primary" />
                  Catálogo de Aulas
                </h2>
                <div className='space-y-2'>
                    <p className='text-sm text-muted-foreground'>Curso Atual: {currentCourse.title}</p>
                    <Progress value={(completedLessons/totalLessons) * 100} className="h-2" />
                    <p className='text-sm text-muted-foreground'>{completedLessons} de {totalLessons} aulas concluídas</p>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto">
                 <Accordion type="multiple" defaultValue={defaultAccordionValue} className="w-full">
                    {courses.map((course, courseIndex) => (
                      <div key={course.id} className="border-b border-white/10">
                        <h3 className="bg-card/80 p-4 font-headline text-lg font-bold text-white sticky top-0 z-10">{course.title}</h3>
                        {course.modules.map((module, moduleIndex) => (
                          <AccordionItem value={`course-${courseIndex}-module-${moduleIndex}`} key={moduleIndex} className="border-b-0">
                              <AccordionTrigger className="px-6 py-3 text-base font-bold hover:no-underline hover:bg-white/5">
                                  {module.title}
                              </AccordionTrigger>
                              <AccordionContent>
                                  <ul className="space-y-1">
                                      {module.lessons.map((lesson, lessonIndex) => (
                                          <li key={lessonIndex}>
                                              <button 
                                                  onClick={() => handleLessonClick(lesson, course)}
                                                  className={cn(
                                                      "w-full text-left flex items-center gap-3 px-6 py-3 transition-colors text-sm",
                                                      activeLesson.title === lesson.title 
                                                          ? "bg-primary/10 text-primary font-semibold"
                                                          : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                                                  )}
                                              >
                                                  <PlayCircle className="w-5 h-5 flex-shrink-0" />
                                                  <span className="flex-grow">{lesson.title}</span>
                                                  <span className="text-xs">{lesson.duration}</span>
                                              </button>
                                          </li>
                                      ))}
                                       <li className="flex items-center gap-3 px-6 py-3 text-sm text-muted-foreground/70 cursor-not-allowed">
                                            <PlusCircle className="w-5 h-5 flex-shrink-0" />
                                            <span className="flex-grow">Novas aulas em breve...</span>
                                        </li>
                                  </ul>
                              </AccordionContent>
                          </AccordionItem>
                        ))}
                      </div>
                    ))}
                 </Accordion>
            </div>
        </aside>
      </main>
    </div>
  );
}
