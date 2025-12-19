// api/mockShop.js

// Initial Database State
let db = {
  user: {
    coins: 4000, // Starting coins (Try changing this to test affordability)
  },
  packages: [
    {
      id: 1,
      name: "Cyber Neon",
      price: 1500,
      isOwned: false,
      frame_photo: "https://cdn-icons-png.flaticon.com/512/4392/4392528.png",
      background_photo: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
      font_type: "'Courier New', monospace",
      font_color: "#00ffea",
    },
    {
      id: 2,
      name: "Golden Royale",
      price: 3000,
      isOwned: false,
      frame_photo: "https://cdn-icons-png.flaticon.com/512/4207/4207238.png",
      background_photo: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",
      font_type: "'Cinzel', serif",
      font_color: "#FFD700",
    },
    {
      id: 3,
      name: "Forest Whisper",
      price: 800,
      isOwned: true, // Already owned example
      frame_photo: "https://cdn-icons-png.flaticon.com/512/3594/3594273.png",
      background_photo: "https://images.unsplash.com/photo-1448375240586-dfd8d395ea6c?q=80&w=2070&auto=format&fit=crop",
      font_type: "'Verdana', sans-serif",
      font_color: "#90EE90",
    },
  ]
};

export const mockApi = {
  // 1. Get User and Shop Items
  getShopData: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          userCoins: db.user.coins,
          packages: [...db.packages]
        });
      }, 500); // Simulate network delay
    });
  },

  // 2. Buy Item Logic
  buyPackage: (packageId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const pkg = db.packages.find(p => p.id === packageId);
        
        if (!pkg) return reject("Item not found");
        if (pkg.isOwned) return reject("Already owned");
        if (db.user.coins < pkg.price) return reject("Insufficient funds");

        // Execute Transaction
        db.user.coins -= pkg.price;
        pkg.isOwned = true;

        resolve({ success: true, message: "Purchase successful" });
      }, 500);
    });
  }
};