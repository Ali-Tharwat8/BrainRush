import { useParams, Navigate } from "react-router-dom";
import { GameInterface as HangmanInterface } from "@/components/game/Hungman/HungmanInterface.jsx";
import { QuizInterface } from "@/components/game/Quiz/QuizInterface.jsx";

const Game = () => {
  // /game/:gameType/:roomCode
  const { gameType, roomCode } = useParams();

  const renderGame = () => {
    switch (gameType) {
      case "hungman":
        return <HangmanInterface roomCode={roomCode} />;

      case "quiz":
        return <QuizInterface roomCode={roomCode} />;

      default:
       
        return <Navigate to="/dashboard" replace />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden flex flex-col">
      {/* Background ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black -z-10" />

      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-neon-purple/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-neon-cyan/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Game container */}
      <div className="flex-1 container mx-auto p-4 flex items-center justify-center">
        {renderGame()}
      </div>
    </div>
  );
};

export default Game;
