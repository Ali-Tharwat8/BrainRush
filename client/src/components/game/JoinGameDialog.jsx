import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { joinPartyFormSchema } from "@/validations/partySchema";
import { usePartyMutations } from "@/hooks/games/usePartyMutations";
import { Key, Loader2 } from "lucide-react";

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
  FormMessage,
} from "@/components/ui/form";

export const JoinGameDialog = () => {
  const { joinPartyMutation } = usePartyMutations();

  // 1. Setup Form
  const form = useForm({
    resolver: zodResolver(joinPartyFormSchema),
    defaultValues: {
      roomCode: "",
    },
  });

  // 2. Handle Submit
  const onSubmit = (data) => {
    joinPartyMutation.mutate(data.roomCode);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="w-full h-12 text-lg border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10 hover:text-neon-cyan transition-all hover:scale-[1.02]"
        >
          Join Mission
        </Button>
      </DialogTrigger>

      <DialogContent className="bg-background/90 border-neon-cyan/20 backdrop-blur-xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold text-neon-cyan drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]">
            Enter Access Code
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground pt-2">
            Input the 6-character secure code shared by the Squad Leader.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6 py-4"
          >
            <FormField
              control={form.control}
              name="roomCode"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative">
                      <Key className="absolute left-4 top-4 h-6 w-6 text-muted-foreground/50" />
                      <Input
                        placeholder="A7X-9P2"
                        {...field}
                        // Force uppercase visual transformation
                        onChange={(e) =>
                          field.onChange(e.target.value.toUpperCase())
                        }
                        className="text-center text-3xl tracking-[0.5em] font-mono h-16 uppercase pl-12 border-neon-cyan/30 focus-visible:ring-neon-cyan/50"
                        maxLength={6}
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-center" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={joinPartyMutation.isPending}
              className="w-full h-12 text-lg font-bold bg-neon-cyan text-black hover:bg-neon-cyan/80 shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all"
            >
              {joinPartyMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Establishing
                  Uplink...
                </>
              ) : (
                "Launch"
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
