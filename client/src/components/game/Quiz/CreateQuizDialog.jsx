import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPartyFormSchema } from "@/validations/partySchema";
import { usePartyMutations } from "@/hooks/games/usePartyMutations";
import { Loader2, Lock, Globe, Swords, Database } from "lucide-react";

// Shadcn Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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
import { Badge } from "@/components/ui/badge";

export const CreateQuizDialog = ({ open, onOpenChange, pack }) => {
  const { createPartyMutation } = usePartyMutations();

  // 1. Check if forced private
  const isForcedPrivate = pack?.publishStatus === "private";

  const form = useForm({
    resolver: zodResolver(createPartyFormSchema),
    defaultValues: {
      name: "",
      type: "public",
      gameType: "Quiz",
    },
  });

  // 2. Effect to enforce private status when pack opens
  useEffect(() => {
    if (pack) {
      if (pack.publishStatus === "private") {
        form.setValue("type", "private");
      } else {
        form.setValue("type", "public");
      }
    }
  }, [pack, form]);

  const onSubmit = (data) => {
    if (!pack) return;

    const payload = {
      ...data,
      gameType: "Quiz",
      quizPackId: pack.id,
    };

    createPartyMutation.mutate(payload, {
      onSuccess: () => onOpenChange(false),
    });
  };

  if (!pack) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* STYLE UPDATE: Deep dark background with neon glow shadow */}
      <DialogContent className="bg-[#0a0a0a] border-neon-cyan/20 text-white shadow-[0_0_40px_rgba(34,211,238,0.1)] sm:max-w-md gap-6">
        <DialogHeader className="items-center text-center space-y-3">
          <DialogTitle className="text-2xl font-display font-bold tracking-wide bg-gradient-to-r text-neon-cyan bg-clip-text">
            Configure Mission
          </DialogTitle>

          <DialogDescription className="text-muted-foreground">
            Setup parameters for the following mission:
          </DialogDescription>

          <div className="flex justify-center pb-2">
            {/* STYLE UPDATE: Added background tint to badge for better contrast */}
            <Badge
              variant="outline"
              className="text-neon-cyan border-neon-cyan/30 bg-neon-cyan/5 text-sm font-normal px-3 py-1"
            >
              {pack.title}
            </Badge>
          </div>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            {/* --- NAME --- */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Mission Name</FormLabel>
                  <FormControl>
                    <div className="relative group">
                      <Swords className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-neon-cyan transition-colors" />
                      {/* STYLE UPDATE: Dark input with neon focus ring */}
                      <Input
                        placeholder={`e.g. ${pack.title} Challenge`}
                        className="pl-10 bg-white/5 border-white/10 focus-visible:ring-neon-cyan focus-visible:border-neon-cyan h-11 text-white placeholder:text-muted-foreground"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              {/* --- LOCKED PACK INFO --- */}
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none text-muted-foreground">
                  Data Source
                </label>
                {/* STYLE UPDATE: Tech-looking disabled field */}
                <div className="flex items-center gap-2 h-11 px-3 rounded-md border border-white/10 bg-white/5 text-sm text-muted-foreground cursor-not-allowed">
                  <Database className="h-4 w-4 shrink-0" />
                  <span className="truncate flex-1">{pack.title}</span>
                </div>
              </div>

              {/* --- VISIBILITY --- */}
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Visibility</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value} // Controlled value
                      disabled={isForcedPrivate} // 3. Disable if forced private
                    >
                      <FormControl>
                        {/* STYLE UPDATE: Matching dark theme for select trigger + disabled opacity */}
                        <SelectTrigger className="h-11 bg-white/5 border-white/10 focus:ring-neon-cyan focus:border-neon-cyan text-white disabled:opacity-70 disabled:cursor-not-allowed">
                          <div className="flex items-center gap-2">
                            {field.value === "public" ? (
                              <Globe className="h-4 w-4 text-neon-cyan" />
                            ) : (
                              <Lock className="h-4 w-4 text-orange-500" />
                            )}
                            <SelectValue placeholder="Select type" />
                          </div>
                        </SelectTrigger>
                      </FormControl>
                      {/* STYLE UPDATE: Dark dropdown menu */}
                      <SelectContent className="bg-[#0a0a0a] border-white/20 text-white">
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>

            {/* STYLE UPDATE: Glowing neon button */}
            <Button
              type="submit"
              disabled={createPartyMutation.isPending}
              className="w-full h-12 text-lg font-bold bg-gradient-to-r from-neon-cyan to-neon-purple text-black shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:opacity-90 transition-all"
            >
              {createPartyMutation.isPending ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                "Deploy Mission"
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
