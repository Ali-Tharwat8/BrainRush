import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export const LibrarySearch = ({ value, onChange }) => {
  return (
    <div className="relative max-w-lg mb-12">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title..."
        className="pl-10 h-12 bg-white/5 border-white/10 focus:border-neon-cyan/50 text-lg rounded-xl text-white placeholder:text-muted-foreground/50"
      />
    </div>
  );
};
