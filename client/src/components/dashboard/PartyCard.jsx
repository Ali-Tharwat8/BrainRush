import { Users, Play, Clock } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { usePartyMutations } from "@/hooks/games/usePartyMutations";
import { formatDistanceToNow } from "date-fns"; // 👈 Added this import

const PartyCard = ({ party }) => {
  const { joinPartyMutation } = usePartyMutations();

  // Handle potentially missing images
  const defaultImage =
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80";

  return (
    <Card className="group overflow-hidden bg-black/40 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] flex flex-col h-full">
      {/* Image Header */}
      <div className="relative h-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
        <img
          src={party.image || defaultImage}
          alt={party.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 right-3 z-20">
          <Badge
            variant="secondary"
            className="bg-black/60 backdrop-blur-md border-primary/30 text-primary"
          >
            {party.category}
          </Badge>
        </div>
      </div>

      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start mb-2">
          <h3
            className="font-display font-bold text-xl text-white line-clamp-1"
            title={party.title}
          >
            {party.title}
          </h3>
        </div>

        {/* Host Info */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Avatar className="w-5 h-5 border border-primary/30">
            <AvatarImage src={party.hostAvatar} />
            <AvatarFallback>
              {party.host?.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span>
            Hosted by{" "}
            <span className="text-white font-medium">{party.host}</span>
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-4 pt-2 flex-grow">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-primary" />
            <span>
              {party.players}/{party.maxPlayers} Players
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-primary" />
            {/* Safe date check before formatting */}
            <span>
              {party.createdAt
                ? formatDistanceToNow(new Date(party.createdAt), {
                    addSuffix: true,
                  })
                : "Just now"}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-black font-bold group-hover:translate-y-0 transition-all"
          onClick={() => joinPartyMutation.mutate(party.roomCode)}
          disabled={joinPartyMutation.isPending}
        >
          {joinPartyMutation.isPending ? (
            "Joining..."
          ) : (
            <>
              Join Game <Play className="w-4 h-4 ml-2 fill-current" />
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PartyCard;
