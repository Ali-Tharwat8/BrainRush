
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, Play, Users, Clock, Trophy } from "lucide-react";
import { Button } from "../components/ui/button";
import SVGButton from "../components/SVGButton";


const GameDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Ensure we pass a string, even if id is undefined
  const quiz = getQuizById(id || "");

  if (!quiz) {
    return (
      <div className="min-h-screen pt-20 pb-8 px-4">
        <div className="container mx-auto max-w-4xl text-center py-20">
          <h1 className="text-2xl font-display font-bold text-foreground mb-4">
            Game Not Found
          </h1>
          <p className="text-muted-foreground mb-6">
            The game you're looking for doesn't exist.
          </p>
          <Button variant="gaming" onClick={() => navigate("/games")}>
            Back to Games
          </Button>
        </div>
      </div>
    );
  }

  const handleStartParty = () => {
    // Navigate to create a party with this game
    navigate(`/party/new?game=${quiz.id}`);
  };

  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Back Button */}
        <SVGButton
          variant="SVG"
          onClick={() => navigate("/Games")}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Games
        </SVGButton>

        {/* Hero Section */}
        <div className="glass-card rounded-3xl overflow-hidden border border-border/50 mb-8">
          <div className="relative h-64 sm:h-80">
            <img
              src={quiz.image}
              alt={quiz.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
            
            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/80 text-primary-foreground backdrop-blur-sm capitalize">
                {quiz.category.replace("-", " ")}
              </span>
            </div>

            {/* Rating */}
            <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-card/80 backdrop-blur-sm">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-medium text-foreground">{quiz.rating}</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 -mt-16 relative">
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              {quiz.name}
            </h1>
            
            {/* Stats */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Play className="w-4 h-4" />
                <span className="text-sm">{quiz.plays.toLocaleString()} plays</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="w-4 h-4" />
                <span className="text-sm">{quiz.questionCount} questions</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span className="text-sm">~{Math.ceil(quiz.questionCount * 0.5)} min</span>
              </div>
            </div>

            {/* Creator Info */}
            {quiz.createdBy && (
              <div className="flex items-center gap-3 mb-6 p-3 rounded-xl bg-muted/30">
                <img
                  src={quiz.creatorAvatar}
                  alt={quiz.createdBy}
                  className="w-10 h-10 rounded-full border-2 border-primary/30"
                />
                <div>
                  <p className="text-xs text-muted-foreground">Created by</p>
                  <p className="font-medium text-foreground">{quiz.createdBy}</p>
                </div>
              </div>
            )}

            {/* Description */}
            <p className="text-muted-foreground mb-8 leading-relaxed">
              {quiz.description}
            </p>

            {/* Start Party Button */}
            <Button
              variant="gaming"
              size="lg"
              onClick={handleStartParty}
              className="w-full sm:w-auto"
            >
              <Trophy className="w-5 h-5 mr-2" />
              Start Party
            </Button>
          </div>
        </div>

        {/* Game Info Cards */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="glass-card rounded-xl p-4 border border-border/50 text-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <p className="text-2xl font-display font-bold text-foreground">{quiz.questionCount}</p>
            <p className="text-sm text-muted-foreground">Questions</p>
          </div>
          <div className="glass-card rounded-xl p-4 border border-border/50 text-center">
            <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center mx-auto mb-3">
              <Star className="w-5 h-5 text-yellow-500" />
            </div>
            <p className="text-2xl font-display font-bold text-foreground">{quiz.rating}</p>
            <p className="text-sm text-muted-foreground">Rating</p>
          </div>
          <div className="glass-card rounded-xl p-4 border border-border/50 text-center">
            <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-3">
              <Play className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-2xl font-display font-bold text-foreground">{quiz.plays.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Total Plays</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameDetails;