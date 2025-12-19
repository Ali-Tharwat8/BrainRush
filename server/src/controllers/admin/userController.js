import prisma from '../../config/prisma.js';
import bcrypt from 'bcryptjs';
import { createUserSchema } from '../../validators/adminSchema._AddDelete.js'; // Ensure path is correct
import { z } from 'zod';
import { Role } from '@prisma/client';
import AppError from '../../utils/appError.js';




export const getAdminUsers = async (req, res, next) => {
  try {
    // 1. Validation: Ensure user is authenticated (Defensive check)
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Unauthorized. User ID missing." });
    }

    const currentUserId = req.user.id;

    // 2. Query DB: Get Admins/Mods EXCEPT the current user
    const users = await prisma.user.findMany({
      where: {
        // Fetch only Admins and Moderators
        role: { in: [Role.ADMIN, Role.MODERATOR] },
    
        id: { not: currentUserId } 
      },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        createdAt: true,
        password: true 
      },
      orderBy: { createdAt: 'desc' }
    });

    // 3. Process users (Dynamic Password Check)
    const formattedUsers = await Promise.all(users.map(async (u) => {
      
      const isDefault = await bcrypt.compare("ModAdm123", u.password);

      return {
        id: u.id,
        username: u.username,
        email: u.email,
        role: u.role.toLowerCase(), 
        joinedAt: u.createdAt.toISOString().split('T')[0],
        isInitialPassword: isDefault
      };
    }));

    // 4. Send Response
    res.status(200).json({ 
      status: 'success', 
      results: formattedUsers.length,
      data: formattedUsers 
    });

  } catch (error) {
    console.error("Get Admin Users Error:", error);
    
    next(error);
  }
};

// --- CREATE NEW USER ---
export const createAdminUser = async (req, res, next) => {
  try {
    const validatedData = createUserSchema.parse(req.body);
    const { username, email, role } = validatedData;

    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] }
    });
    if (existingUser) {
      return next(new AppError('Username or Email already exists', 409));
    }

    const DEFAULT_PASS = "ModAdm123";
    const hashedPassword = await bcrypt.hash(DEFAULT_PASS, 12);

    // 3. Create User (REMOVED 'isInitialPassword' from data)
    const newUser = await prisma.user.create({
      data: {
        username,
        email,
        role: role.toUpperCase(),
        password: hashedPassword,
       
      }
    });

    res.status(201).json({ 
      status: 'success', 
      message: 'User created successfully',
      data: { id: newUser.id, username: newUser.username }
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ status: 'fail', errors: error.errors });
    }
    next(error);
  }
};

// --- DELETE USER ---
export const deleteAdminUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const currentUserId = req.user.id;

    if (id === currentUserId) {
      return next(new AppError("You cannot delete your own account", 403));
    }

    await prisma.user.delete({ where: { id } });

    res.status(200).json({ status: 'success', message: 'User deleted successfully' });
  } catch (error) {
    next(error);
  }
};