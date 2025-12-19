import bcrypt from 'bcrypt';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';

import prisma from '../config/prisma.js';
import { generateAccessAndRefreshTokens } from '../utils/auth/generateToken.js';
import AppError from '../utils/appError.js';


import {buyItemSchema} from "../validators/shop.js";

const cookieOptions = {
  httpOnly: true, // Prevents JS on client from reading the cookie (Security against XSS)
  secure: process.env.NODE_ENV === 'production', // Only send over HTTPS in production
  sameSite: 'strict', // Protects against CSRF
  maxAge: 15 * 60 * 1000 // 15 minutes (Matches Access Token expiry)
};






export const getShopItems = async (req, res, next) => {
  try {
    const currentUserId = req.user.id;

    // 1. Fetch All Accessories (Select ID and Name)
    const allAccessories = await prisma.accessory.findMany({
      orderBy: { price: 'asc' },
      select: {
        id: true,   
        name: true, 
        price: true,
        framePhoto: true,
        backgroundPhoto: true,
        fontType: true,
        fontColor: true
      }
    });

    // 2. Fetch User Data (Owned Items via ID)
    const userData = await prisma.user.findUnique({
      where: { id: currentUserId },
      select: {
        userProfile: {
          select: { coins: true }
        },
        ownedAccessories: {
          select: { id: true } 
        }
      }
    });

    if (!userData) {
      return next(new AppError("User account not found", 404));
    }

    // 3. Prepare Logic (Using ID for the Set)
    // We create a Set of IDs the user owns for fast O(1) lookup
    const ownedSet = new Set(userData.ownedAccessories.map(acc => acc.id));
    const currentCoins = userData.userProfile?.coins || 0;

    // 4. Map Data
    const formattedPackages = allAccessories.map((item) => ({
      // LOGIC: The Stable ID
      id: item.id,  

      // VISUAL: The Display Name
      name: item.name, 

      price: item.price,
      
      // LOGIC: Check if the Item ID exists in the User's Owned Set
      isOwned: ownedSet.has(item.id), 
      
      // VISUAL: Assets
      frame_photo: item.framePhoto,
      background_photo: item.backgroundPhoto,
      font_type: item.fontType,
      font_color: item.fontColor
    }));

    // 5. Send Response
    res.status(200).json({
      status: 'success',
      data: {
        packages: formattedPackages,
        userCoins: currentCoins
      }
    });

  } catch (error) {
    next(error);
  }
};

export const getOwnedItems = async (req, res, next) => {
  try {
    const currentUserId = req.user.id;

    // 1. Fetch User and select ONLY their owned accessories
    const userData = await prisma.user.findUnique({
      where: { id: currentUserId },
      select: {
        ownedAccessories: {
          select: {
            // Select only the data the frontend needs to display the item
            name: true,
            price: true, 
            framePhoto: true,
            backgroundPhoto: true,
            fontType: true,
            fontColor: true
           
          }
        }
      }
    });

    if (!userData) {
      return next(new AppError("User account not found", 404));
    }

    // 2. Extract the list
    // Prisma returns: { ownedAccessories: [ ... ] }
    // We just want the array [ ... ]
    const inventory = userData.ownedAccessories;

    res.status(200).json({
      status: 'success',
      results: inventory.length,
      data: inventory
    });

  } catch (error) {
    next(error);
  }
};





export const buyItem = async (req, res, next) => {
  try {
    const currentUserId = req.user.id;
    
    // 1. Validate Input (Changed to accessoryId)
    const { accessoryId } = buyItemSchema.parse(req.body);

    // 2. Fetch the Item Details by ID
    const item = await prisma.accessory.findUnique({
      where: { id: accessoryId } // <--- Using ID now
    });

    if (!item) {
      return next(new AppError('Item not found.', 404));
    }

    // 3. Fetch User's Wallet & Check Ownership
    const user = await prisma.user.findUnique({
      where: { id: currentUserId },
      include: {
        userProfile: true, 
        ownedAccessories: {
          where: { id: accessoryId } // <--- Check ID ownership
        }
      }
    });

    if (!user || !user.userProfile) {
      return next(new AppError('User profile not found.', 404));
    }

    // 4. Check: Do they already own it?
    if (user.ownedAccessories.length > 0) {
      return next(new AppError('You already own this item.', 400));
    }

    // 5. Check: Do they have enough money?
    if (user.userProfile.coins < item.price) {
      return next(new AppError(`Insufficient funds.`, 400));
    }

    // 6. EXECUTE TRANSACTION
    const [updatedProfile] = await prisma.$transaction([
      // A. Deduct Coins
      prisma.userProfile.update({
        where: { userId: currentUserId },
        data: {
          coins: { decrement: item.price }
        }
      }),

      // B. Add Item to Inventory (Connect by ID)
      prisma.user.update({
        where: { id: currentUserId },
        data: {
          ownedAccessories: {
            connect: { id: accessoryId } // <--- Connect using UUID
          }
        }
      })
    ]);

    res.status(200).json({
      status: 'success',
      message: `Successfully purchased ${item.name}!`,
      data: {
        accessoryId: item.id,
        remainingCoins: updatedProfile.coins
      }
    });

  } catch (error) {
    next(error);
  }
};