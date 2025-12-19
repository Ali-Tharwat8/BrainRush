
import React from 'react';
import { CheckCircle, Loader2, XCircle } from 'lucide-react'; // Added XCircle for the Unequip icon
import Button from '../Button';
import OwnedPackageCard from './OwnedPackageCard';
import { useProfileMutations } from '../../hooks/profile/useProfileMutations';

const AccessoriesTab = ({ packages, currentStyleId, onEquip, userAvatar }) => {
  // 1. Get the mutation
  const { equipAccessoryMutation } = useProfileMutations();
  
  const isReadOnly = currentStyleId === null; 

  // Combined Handler for Equip/Unequip
  const handleToggleEquip = (pkg) => {
    const isCurrentlyEquipped = pkg.id === currentStyleId;
    
    // If equipped -> send null (Unequip). If not -> send ID (Equip).
    const mutationId = isCurrentlyEquipped ? null : pkg.id;

    equipAccessoryMutation.mutate(mutationId, {
        onSuccess: () => {
            // Update parent state: pass 'null' if we just unequipped, otherwise the package
            if (onEquip) onEquip(isCurrentlyEquipped ? null : pkg); 
        }
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeInUp w-full">
      {packages.map(pkg => {
        const isEquipped = !isReadOnly && pkg.id === currentStyleId;
        // Check if this specific card is the one processing (either equipping or unequipping)
        const isProcessing = equipAccessoryMutation.isPending && 
                             (equipAccessoryMutation.variables === pkg.id || (isEquipped && equipAccessoryMutation.variables === null));
        
        return (
          <div key={pkg.id} className="flex flex-col gap-3">
            <OwnedPackageCard item={pkg} userAvatar={userAvatar} />
            
            {!isReadOnly && (
                <Button 
                  onClick={() => handleToggleEquip(pkg)}
                  disabled={equipAccessoryMutation.isPending} 
                  className={`w-full font-bold transition-all rounded-xl ${
                    isEquipped 
                      ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20' 
                      : 'bg-violet-600 hover:bg-violet-500 text-white' 
                  }`}
                >
                  {isProcessing ? (
                      <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                  ) : isEquipped ? (
                    <span className="flex items-center justify-center gap-2">
                      <XCircle className="w-4 h-4" /> Unequip
                    </span>
                  ) : (
                    "Equip"
                  )}
                </Button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AccessoriesTab;