import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import QuizCard from "./QuizCard";

const QuizCarousel = ({ title, icon: Icon, packs, onPlay }) => {
  // Safety check: hide section if no packs exist
  if (!packs || packs.length === 0) return null;

  return (
    <div className="mb-12 animate-fade-in">
      {/* --- SECTION HEADER --- */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 shadow-[0_0_10px_rgba(168,85,247,0.1)]">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-xl font-display font-bold text-foreground tracking-wide">
          {title}
        </h2>
      </div>

      {/* --- CAROUSEL --- */}
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {packs.map((pack) => (
            <CarouselItem
              key={pack.id}
              className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
            >
              {/* Pass the data and action handler */}
              <QuizCard pack={pack} compact onPlay={onPlay} />
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Styled Navigation Buttons for Dark Mode */}
        <CarouselPrevious className="hidden sm:flex -left-4 border-white/10 bg-black/50 text-white hover:bg-primary hover:text-primary-foreground transition-all" />
        <CarouselNext className="hidden sm:flex -right-4 border-white/10 bg-black/50 text-white hover:bg-primary hover:text-primary-foreground transition-all" />
      </Carousel>
    </div>
  );
};

export default QuizCarousel;
