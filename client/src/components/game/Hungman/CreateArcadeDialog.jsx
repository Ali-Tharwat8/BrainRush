/**
 * ============================================================
 * 🛠️ CREATE GAME DIALOG
 * ============================================================
 * Purpose: A modal form to initialize a new Multiplayer Party.
 * Features:
 * 1. Zod Validation (Name length, Enums).
 * 2. Custom Select UI (Game Mode & Privacy).
 * 3. Connects to 'usePartyMutations' to trigger the API.
 */

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPartyFormSchema } from "@/validations/partySchema";
import { usePartyMutations } from "@/hooks/games/usePartyMutations";
import { Loader2, Gamepad2, Lock, Globe, Swords } from "lucide-react";

// Shadcn Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const CreateGameDialog = () => {
  // 1. Get Mutation
  const { createPartyMutation } = usePartyMutations();

  // 2. Setup Form with Zod
  const form = useForm({
    resolver: zodResolver(createPartyFormSchema),
    defaultValues: {
      name: "",
      gameType: "HungMan", // Default to Hangman
      type: "public", // Default to Public
    },
  });

  // 3. Submit Handler
  const onSubmit = (data) => {
    // Calls API -> Redirects to Lobby on success
    createPartyMutation.mutate(data);
  };

  return (
    <Dialog>
      {/* TRIGGER BUTTON */}
      <DialogTrigger asChild>
        <Button className="w-full h-12 text-lg font-bold bg-gradient-to-r from-neon-purple to-neon-magenta shadow-lg hover:opacity-90 transition-all hover:scale-[1.02]">
          Start New Mission
        </Button>
      </DialogTrigger>

      {/* DIALOG CONTENT (Glassmorphism) */}
      <DialogContent className="bg-background/95 border-neon-purple/20 backdrop-blur-2xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold bg-gradient-to-r from-neon-purple to-neon-magenta bg-clip-text text-transparent">
            Initialize Protocol
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground pt-2">
            Configure your mission parameters below.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6 py-4"
          >
            {/* --- FIELD 1: MISSION NAME --- */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-neon-purple">
                    Mission Name
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Swords className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="e.g. Alien Invasion"
                        className="pl-10 border-white/10 bg-black/20 focus-visible:ring-neon-purple/50 focus-visible:border-neon-purple"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              {/* --- FIELD 2: GAME MODE --- */}
              <FormField
                control={form.control}
                name="gameType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Game Mode</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="border-white/10 bg-black/20 focus:ring-neon-purple/50">
                          <div className="flex items-center gap-2">
                            <Gamepad2 className="h-4 w-4 text-muted-foreground" />
                            <SelectValue placeholder="Select mode" />
                          </div>
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-black/90 border-neon-purple/20">
                        <SelectItem value="HungMan">Hangman</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* --- FIELD 3: PRIVACY --- */}
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Visibility</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="border-white/10 bg-black/20 focus:ring-neon-purple/50">
                          <div className="flex items-center gap-2">
                            {field.value === "public" ? (
                              <Globe className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <Lock className="h-4 w-4 text-muted-foreground" />
                            )}
                            <SelectValue placeholder="Select type" />
                          </div>
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-black/90 border-neon-purple/20">
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* --- SUBMIT BUTTON --- */}
            <Button
              type="submit"
              disabled={createPartyMutation.isPending}
              className="w-full h-12 text-lg font-bold bg-neon-purple text-white hover:bg-neon-purple/80 shadow-[0_0_20px_rgba(168,85,247,0.4)] mt-2"
            >
              {createPartyMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating...
                </>
              ) : (
                "Launch Mission"
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
