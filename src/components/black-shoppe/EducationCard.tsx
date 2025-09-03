
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type EducationCardProps = {
  course: {
    title: string;
    description: string;
    imageUrl: string;
  };
};

export function EducationCard({ course }: EducationCardProps) {
  return (
    <div className="group/card relative w-96 h-64 flex-shrink-0 overflow-hidden rounded-xl p-px transition-all duration-300 hover:shadow-primary/40 hover:shadow-2xl">
      <div className="absolute inset-0 rounded-xl card-shine-effect opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"></div>
      <div className="relative w-full h-full rounded-[11px] bg-card/80 backdrop-blur-md p-6 flex flex-col justify-between">
        <div className="relative z-10">
            <h3 className="font-headline text-2xl font-bold uppercase text-white neon-orange-text-subtle">
                {course.title}
            </h3>
            <p className="text-muted-foreground font-light mt-2 leading-snug">
                {course.description}
            </p>
        </div>

        <div className="relative z-10 flex justify-end">
            <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 text-primary border border-primary/30 bg-primary/10 hover:bg-primary/20 group-hover/card:bg-primary/20 group-hover/card:scale-110 transition-all duration-300">
                <ArrowRight className="w-6 h-6" />
            </Button>
        </div>

        <Image
            src={course.imageUrl}
            alt={course.title}
            fill
            className="absolute inset-0 w-full h-full object-cover rounded-xl opacity-5 group-hover/card:opacity-10 transition-opacity duration-300"
        />
         <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 rounded-xl"></div>
      </div>
    </div>
  );
}
