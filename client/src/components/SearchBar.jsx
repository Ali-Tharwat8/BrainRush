import { Search } from "lucide-react";

const SearchBar = ({ value, onChange, placeholder = "Search..." }) => {
  return (


    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-violet-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-12 pl-12 pr-4 rounded-xl border border-white/10 bg-white/5 focus:border-violet-400 
        focus:ring-2 focus:ring-violet-200/20 outline-none transition-all duration-300 text-white placeholder:text-gray-500"
      />
    </div>
  );
};

export default SearchBar;