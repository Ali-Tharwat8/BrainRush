

import { Link } from "react-router-dom";
import { Star, Play, Users } from "lucide-react";



const QuizCard = ({ quiz, compact = false }) => {
  return (
    <Link
      to={`/Games/${quiz.id}`}
      className={`block glass-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-300 group ${
        compact ? "min-w-[280px]" : ""
      }`}
    >
      <div className={`relative ${compact ? "h-36" : "h-48"} overflow-hidden`}>
        <img
          src={quiz.image}
          alt={quiz.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-card/80 backdrop-blur-sm">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-medium text-foreground">{quiz.rating}</span>
        </div>
        {quiz.createdBy && (
          <div className="absolute top-3 left-3 flex items-center gap-2 px-2 py-1 rounded-full bg-primary/80 backdrop-blur-sm">
            <img
              src={quiz.creatorAvatar}
              alt={quiz.createdBy}
              className="w-4 h-4 rounded-full"
            />
            <span className="text-xs font-medium text-primary-foreground">
              {quiz.createdBy}
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-display font-semibold text-lg text-foreground mb-1 line-clamp-1">
          {quiz.name}
        </h3>
        {!compact && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {quiz.description}
          </p>
        )}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Play className="w-3 h-3" />
              {quiz.plays.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {quiz.questionCount} Q
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default QuizCard;