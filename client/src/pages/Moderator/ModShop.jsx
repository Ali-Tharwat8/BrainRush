// import React, { useState } from "react";
// import { Plus } from "lucide-react";
// import {Button} from "../../components/ui/button";
// import AllPackagesView from "../../components/Moderator/AllPackagesView";
// import PackageForm from "../../components/Moderator/PackageForm";
// import { useLocation } from "react-router-dom";
// import { useEffect } from "react";

// const ModShop = () => {
//   const location = useLocation();
//   const [activeTab, setActiveTab] = useState("all"); // 'all', 'add', 'edit'
//   const [editingId, setEditingId] = useState(null); // ID of the package being edited

//     useEffect(() => {
//     if (location.state?.openAddForm) {
//         const load = () => {
//             setActiveTab("add");
//             window.history.replaceState({}, document.title);
//         }
//         load();
//     }
//     }, [location.state]);  // Mock Data with NEW COSMETIC ATTRIBUTES

//     useEffect(() => {
//     if (activeTab === "add" || activeTab === "edit") {
//         window.scrollTo({
//             top: 0,
//             behavior: "smooth"
//         });
//     }
//    }, [activeTab]);

//   const packages = [
//     {
//       id: 1,
//       name: "Starter Kit",
//       price: 500,
//       status: "Active",
//       frameUrl: "frame_basic.png",
//       fontColor: "#FFFFFF",
//     },
//     {
//       id: 2,
//       name: "Golden Frame",
//       price: 1200,
//       status: "Active",
//       frameUrl: "frame_gold.png",
//       fontColor: "#FFD700",
//     },
//     {
//       id: 3,
//       name: "Neon Boost",
//       price: 300,
//       status: "Inactive",
//       frameUrl: "frame_neon.png",
//       fontColor: "#00FFC0",
//     },
//   ];

//   const handleEditClick = (id) => {
//     setEditingId(id);
//     setActiveTab("edit");
//   };

//   const handleCancel = () => {
//     setEditingId(null);
//     setActiveTab("all");
//   };

//   return (
//     <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
//       <div className="max-w-7xl mx-auto">
//         {/* Header & Tabs */}
//         <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
//           <div>
//             <h1 className="text-4xl font-display font-bold text-white mb-2">
//               Shop Management
//             </h1>
//             <p className="text-gray-400">
//               Manage store items, bundles, and pricing.
//             </p>
//           </div>
//           {activeTab === "all" && (
//             <Button
//               variant="violet"
//               onClick={() => setActiveTab("add")}
//               className="gap-2"
//             >
//               <Plus size={20} /> Add New Package
//             </Button>
//           )}
//         </div>

//         {/* Content Area */}
//         {activeTab === "all" && (
//           <AllPackagesView
//             packages={packages}
//             onEdit={handleEditClick} // Pass handler to set ID and switch tab
//           />
//         )}
//         {activeTab === "add" && (
//           <PackageForm
//             isEdit={false}
//             onCancel={handleCancel}
//             packages={packages}
//           />
//         )}
//         {activeTab === "edit" && (
//           <PackageForm
//             isEdit={true}
//             onCancel={handleCancel}
//             editingId={editingId}
//             packages={packages}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default ModShop;


import React, { useState, useEffect } from "react";
import { Plus, Loader2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import AllPackagesView from "../../components/Moderator/AllPackagesView";
import PackageForm from "../../components/Moderator/PackageForm";
import { useLocation } from "react-router-dom";
import { useShopMutations } from "@/hooks/moderator/useModeratorShopMutations"; // New Hook

const ModShop = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("all");
  const [editingId, setEditingId] = useState(null);

  // 1. GET DATA & MUTATIONS
  const { usePackagesQuery } = useShopMutations();
  const { data: packages = [], isLoading, isError } = usePackagesQuery();

  useEffect(() => {
    if (location.state?.openAddForm) {
      setActiveTab("add");
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    if (activeTab === "add" || activeTab === "edit") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activeTab]);

  const handleEditClick = (id) => {
    setEditingId(id);
    setActiveTab("edit");
  };

  const handleCancel = () => {
    setEditingId(null);
    setActiveTab("all");
  };

  const editingPackage = packages.find((p) => p.id === editingId);

  if (isLoading) return <div className="min-h-screen bg-[#0E0C15] flex items-center justify-center text-white"><Loader2 className="animate-spin" /> Loading Shop...</div>;
  if (isError) return <div className="min-h-screen bg-[#0E0C15] flex items-center justify-center text-red-500">Failed to load shop data.</div>;

  return (
    <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-display font-bold text-white mb-2">Shop Management</h1>
            <p className="text-gray-400">Manage store items, bundles, and pricing.</p>
          </div>
          {activeTab === "all" && (
            <Button
              variant="default"
              onClick={() => setActiveTab("add")}
              className="gap-2 bg-violet-600 hover:bg-violet-700 text-white"
            >
              <Plus size={20} /> Add New Package
            </Button>
          )}
        </div>

        {activeTab === "all" && (
          <AllPackagesView
            packages={packages}
            onEdit={handleEditClick}
          />
        )}

        {activeTab === "add" && (
          <PackageForm
            isEdit={false}
            onCancel={handleCancel}
          />
        )}

        {activeTab === "edit" && editingPackage && (
          <PackageForm
            isEdit={true}
            initialData={editingPackage}
            onCancel={handleCancel}
          />
        )}
      </div>
    </div>
  );
};

export default ModShop;