import prisma from '../config/prisma.js';
import { createAccessorySchema, updateAccessorySchema }  from "../validators/adminShopSchema.js";

// --- 1. GET ALL ACCESSORIES (For the Store Page) ---
export const getAllAccessories = async (req, res) => {
  
     if (!req.user || !req.user.id) {
       return res.status(401).json({ status: 'error', message: "User not authenticated" });
    }
  

     if (req.user.role !== 'ADMIN' && req.user.role !== 'MODERATOR') {
    return res.status(403).json({ error: "Forbidden" });
  }
    try {
   
    const accessories = await prisma.accessory.findMany({
      orderBy: { price: 'asc' }, // Sort by cheapest first
 
    });

    return res.status(200).json({
      status: 'success',
      data: { accessories }
    });
  } catch (error) {
    console.error("Get Store Error:", error);
    return res.status(500).json({ error: "Failed to fetch store items" });
  }
};

// --- 2. CREATE ACCESSORY ---
export const createAccessory = async (req, res) => {

    
     if (!req.user || !req.user.id) {
       return res.status(401).json({ status: 'error', message: "User not authenticated" });
    }
  // Security: Only ADMIN/MODERATOR
  if (req.user.role !== 'ADMIN' && req.user.role !== 'MODERATOR') {
    return res.status(403).json({ error: "Forbidden" });
  }

  const validation = createAccessorySchema.safeParse(req.body);
  if (!validation.success) {
    return res.status(400).json({ error: "Validation Failed", details: validation.error.format() });
  }

  try {
    const newAccessory = await prisma.accessory.create({
      data: {
        ...validation.data,
        adderId: req.user.id
      }
    });

    return res.status(201).json({ message: "Accessory created", data: newAccessory });
  } catch (error) {
    if (error.code === 'P2002') return res.status(409).json({ error: "Name already exists" });
    return res.status(500).json({ error: "Server Error" });
  }
};

export const updateAccessory = async (req, res) => {
  const { id } = req.params;

  try {
    // --- 1. SECURITY CHECKS ---
    if (!req.user || !req.user.id) {
      return res.status(401).json({ status: 'fail', message: "User not authenticated" });
    }

    const allowedRoles = ['ADMIN', 'MODERATOR'];
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ status: 'fail', message: "Forbidden" });
    }

    // --- 2. VALIDATION ---
    // Make sure your updateAccessorySchema uses .partial()!
    const validation = updateAccessorySchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({ 
        status: 'fail', 
        message: "Validation Failed", 
        errors: validation.error.format() 
      });
    }

    // Check if there is actually data to update
    if (Object.keys(validation.data).length === 0) {
      return res.status(400).json({ 
        status: 'fail', 
        message: "No valid fields provided for update." 
      });
    }

    // --- 3. DATABASE UPDATE ---
    // Prisma only updates the fields present in 'validation.data'.
    // Fields NOT in 'validation.data' remain unchanged in the DB.
    const updatedAccessory = await prisma.accessory.update({
      where: { id: id }, // Ensure 'id' matches your DB type (String or Int)
      data: validation.data
    });

    return res.status(200).json({ 
      status: 'success', 
      message: "Accessory updated successfully", 
      data: updatedAccessory 
    });

  } catch (error) {
    // --- 4. ERROR HANDLING ---
    
    // P2025: Record to update not found
    if (error.code === 'P2025') {
      return res.status(404).json({ 
        status: 'fail', 
        message: "Accessory not found" 
      });
    }

    // P2002: Unique constraint (e.g., changing name to one that already exists)
    if (error.code === 'P2002') {
      return res.status(409).json({ 
        status: 'fail', 
        message: "An accessory with this name already exists." 
      });
    }

    console.error("SERVER ERROR [updateAccessory]:", error);
    return res.status(500).json({ status: 'error', message: "Internal Server Error" });
  }
};



// --- 4. DELETE ACCESSORY ---
export const deleteAccessory = async (req, res) => {
    const { id } = req.params;
    
    
     if (!req.user || !req.user.id) {
       return res.status(401).json({ status: 'error', message: "User not authenticated" });
    }

    // Security
    if (req.user.role !== 'ADMIN' && req.user.role !== 'MODERATOR') {
        return res.status(403).json({ error: "Forbidden" });
    }

    try {
        await prisma.accessory.delete({ where: { id } });
        return res.status(200).json({ message: "Deleted successfully" });
    } catch (error) {
        return res.status(500).json({ error: "Delete failed" });
    }
};
