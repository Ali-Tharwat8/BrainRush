



import { useState, useMemo, useEffect } from "react";
import { Search } from "lucide-react";
import SearchBar from "../components/SearchBar";
import PackageCard from "../components/Shop/PackageCard";
// Import the two hooks
import { useShop } from "@/hooks/shop/use_shop"; 
import { useBuyItem } from "@/hooks/shop/use_shop"; 
import { useLocation } from "react-router-dom"; 
const Shop = () => {
  const location = useLocation();

  // 1. GET DATA (The Reader)
  const { data, isLoading, isError } = useShop();
  
  // 2. GET ACTIONS (The Writer)

  const { handleBuy, processingId } = useBuyItem();

  // 3. LOCAL UI STATE
  const [searchQuery, setSearchQuery] = useState("");
  
  useEffect(() => {
    const { writeSearch, packageName } = location.state || {};
      if (writeSearch) {
          setSearchQuery(packageName);
          window.history.replaceState({}, document.title);
      }
  }, [location.state]);

  // 4. SAFE DATA EXTRACTION
  const packages = data?.packages || [];
  const userCoins = data?.userCoins || 0;

  // 5. SEARCH FILTER
  const filteredPackages = useMemo(() => {
    if (!searchQuery.trim()) return packages;
    return packages.filter((pkg) =>
      pkg.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, packages]);

  // 6. RENDER
  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center text-white">
        Loading Shop...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center text-red-400">
        Error loading shop data.
      </div>
    );
  }
  
  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="container mx-auto max-w-4xl">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold mb-2 text-white">
              Item <span className="text-violet-500">Shop</span>
            </h1>
            <p className="text-gray-400">Upgrade your profile appearance.</p>
          </div>
          
          {/* User Currency */}
          <div className="glass-card px-6 py-3 rounded-full border border-yellow-500/30 bg-yellow-500/10 flex items-center gap-3 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
             <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center text-xs font-bold text-black shadow-inner">
               $
             </div>
             <span className="text-xl text-yellow-400 font-bold font-mono tracking-wide">
               {userCoins.toLocaleString()}
             </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search bundles..."
          />
        </div>

        {/* Grid Content */}
        {filteredPackages.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center border border-white/5 bg-white/5">
            <Search className="w-16 h-16 mx-auto text-gray-600 mb-4" />
            <h3 className="font-display text-xl font-semibold text-white mb-2">
              No packages found
            </h3>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredPackages.map((pkg) => (
              <PackageCard 
                key={pkg.id} 
                item={pkg} 
                userCoins={userCoins}
                
                // --- CONNECTING THE HOOK ---
                // 1. Pass the ID to the handler
                onBuy={() => handleBuy(pkg.id)} 
                
                // 2. Check if THIS specific card is loading
                isProcessing={processingId === pkg.id}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;