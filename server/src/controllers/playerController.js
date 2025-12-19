
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';

import prisma from '../config/prisma.js';
import { generateAccessAndRefreshTokens } from '../utils/auth/generateToken.js';
import AppError from '../utils/appError.js';
// import sendEmail from '../utils/email.js';
//import { signupSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema} from '../validators/authSchema.js';

import { updateProfileSchema } from '../validators/editProfile.js';
import { sendFriendRequestSchema,respondFriendRequestSchema,removeFriendSchema } from '../validators/Friend.js';


const cookieOptions = {
  httpOnly: true, // Prevents JS on client from reading the cookie (Security against XSS)
  secure: process.env.NODE_ENV === 'production', // Only send over HTTPS in production
  sameSite: 'strict', // Protects against CSRF
  maxAge: 15 * 60 * 1000 // 15 minutes (Matches Access Token expiry)
};

// get profile

// controllers/authController.js




// src/controllers/userController.js

// export const getProfile = async (req, res, next) => {
//   try {
//     const currentUserId = req.user.id; 
//     const requestedUserId = req.params.userId; 

//     // 1. Determine Target ID and "Ownership"
//     let targetId;
//     let isMine;

//     if (!requestedUserId || requestedUserId === currentUserId) {
//       targetId = currentUserId;
//       isMine = true;
//     } else {
//       targetId = requestedUserId;
//       isMine = false;
//     }

//     // 2. Fetch User Data AND Related Tables
//     const [userData, allAchievements] = await Promise.all([
//       prisma.user.findUnique({
//         where: { id: targetId },
//         include: {
//           userProfile: true,
//           equippedAccessory: true, 
//           achievements: true,      
//           ownedAccessories: true,
          
//           // UPDATED: Fetch Packs AND their associated Request status
//           addedPacks: {
//             include: {
//               request: true // We need this to check if a request exists
//             }
//           }         
//         }
//       }),
//       prisma.achievement.findMany() 
//     ]);

//     if (!userData) {
//       return next(new AppError('User not found.', 404));
//     }

//     const profile = userData.userProfile;
//     const DEFAULT_AVATAR = "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";
//     const isGhostImage = profile?.avatarUrl?.startsWith("data:image");
//     const finalAvatar = (profile?.avatarUrl && !isGhostImage) ? profile.avatarUrl : DEFAULT_AVATAR;

//     // --- A. ACHIEVEMENTS LOGIC ---
//     const userEarnedIds = new Set(userData.achievements.map(a => a.id));
//     const formattedAchievements = allAchievements.map(ach => ({
//       id: ach.id,
//       name: ach.name,
//       description: ach.description,
//       photo_url: ach.photoUrl, 
//       achieved: userEarnedIds.has(ach.id)
//     }));

//     // --- B. ACCESSORIES LOGIC ---
//     const formattedOwnedPackages = userData.ownedAccessories.map(acc => ({
//       id: acc.id,
//       name: acc.name,
//       price: acc.price,
//       frame_photo: acc.framePhoto,
//       background_photo: acc.backgroundPhoto,
//       font_type: acc.fontType,
//       font_color: acc.fontColor
//     }));

//     // --- C. CREATED GAMES LOGIC (Updated) ---
//     const formattedCreatedGames = userData.addedPacks.map(pack => ({
//       id: pack.id,
      
//       // 1. Match Frontend Key: 'name' instead of 'title'
//       name: pack.title, 
      
//       // 2. Hardcoded Plays
//       plays: 0, 
      
//       status: pack.publishStatus, // 'public' or 'private'
      
//       // 3. Request Status Logic
//       // If private, we check if there is a request attached.
//       // Returns: 'pending', 'accepted', 'rejected', or null (if no request made yet)
//       requestStatus: pack.publishStatus === 'private' ? (pack.request?.status || null) : null
//     }));

//     // --- D. PROFILE HEADER ---
//     const formattedProfile = {
//       displayName: profile?.displayName || userData.username,
//       bio: profile?.bio || "No bio yet.",
//       email: isMine ? userData.email : "", 
//       avatarUrl: finalAvatar,
//       level: 1, 
//       coins: profile?.coins ?? 0,
      
//       equippedAccessory: userData.equippedAccessory ? {
//         id: userData.equippedAccessory.id,
//         name: userData.equippedAccessory.name,
//         price: userData.equippedAccessory.price,
//         frame_photo: userData.equippedAccessory.framePhoto,
//         background_photo: userData.equippedAccessory.backgroundPhoto,
//         font_type: userData.equippedAccessory.fontType,
//         font_color: userData.equippedAccessory.fontColor
//       } : null,

//       stats: {
//         wordleScore: profile?.hungScore ?? 0, 
//         quizScore: profile?.questionScore ?? 0
//       }
//     };

//     // Send Response
//     res.status(200).json({
//       status: 'success',
//       data: {
//         profile: formattedProfile,
//         achievements: formattedAchievements,
//         ownedPackages: formattedOwnedPackages,
//         createdGames: formattedCreatedGames, // <--- Updated List
//         isMine: isMine 
//       }
//     });

//   } catch (error) {
//     next(error);
//   }
// };

export const getProfile = async (req, res, next) => {
  try {
    const currentUserId = req.user.id; 
    
    // 1. Determine Target ID and Ownership
    // If route is /profile -> params.userId is undefined -> Target is Me
    // If route is /profile/:userId -> params.userId is set -> Target is Friend (or Me if IDs match)
    const requestedUserId = req.params.userId; 

    let targetId;
    let isMine;

    if (!requestedUserId || requestedUserId === currentUserId) {
      targetId = currentUserId;
      isMine = true;
    } else {
      targetId = requestedUserId;
      isMine = false;
    }

    // 2. Fetch User Data AND Related Tables
    const [userData, allAchievements] = await Promise.all([
      prisma.user.findUnique({
        where: { id: targetId },
        include: {
          userProfile: true,
          equippedAccessory: true, 
          achievements: true,      
          ownedAccessories: true,
          
          // Fetch Packs created by this user
          addedPacks: {
            where: {
                // PRIVACY: If viewing a friend, ONLY show 'public' or 'official' packs.
                // If viewing MY profile, show ALL packs.
                publishStatus: isMine ? undefined : { in: ['public', 'official'] }
            },
            include: {
              request: true 
            },
            orderBy: { creationDate: 'desc' }
          }         
        }
      }),
      // Fetch all available achievements (to map "earned" vs "not earned")
      prisma.achievement.findMany() 
    ]);

    if (!userData) {
      return next(new AppError('User not found.', 404));
    }

    const profile = userData.userProfile;
    const DEFAULT_AVATAR = "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";
    
    // Avatar Logic
    const finalAvatar = profile?.avatarUrl || DEFAULT_AVATAR;

    // --- A. ACHIEVEMENTS LOGIC ---
    // Create a Set of IDs the user HAS earned for O(1) lookup
    const userEarnedIds = new Set(userData.achievements.map(a => a.id));
    
    const formattedAchievements = allAchievements.map(ach => ({
      id: ach.id,
      name: ach.name,
      description: ach.description,
      photo_url: ach.photoUrl, 
      achieved: userEarnedIds.has(ach.id)
    }));

    // --- B. ACCESSORIES LOGIC ---
    // Note: We show the collection even for friends (public collection), 
    // but you can wrap this in `if (isMine)` if you want it private.
    const formattedOwnedPackages = userData.ownedAccessories.map(acc => ({
      id: acc.id,
      name: acc.name,
      price: acc.price,
      frame_photo: acc.framePhoto,
      background_photo: acc.backgroundPhoto,
      font_type: acc.fontType,
      font_color: acc.fontColor
    }));

    // --- C. CREATED GAMES LOGIC ---
    const formattedCreatedGames = userData.addedPacks.map(pack => ({
      id: pack.id,
      name: pack.title, 
      plays: pack.playCount || 0, 
      status: pack.publishStatus,
      // Request status is only relevant for the owner to track submissions
      requestStatus: (isMine && pack.publishStatus === 'private') ? (pack.request?.status || null) : null
    }));

    // --- D. PROFILE HEADER ---
    const formattedProfile = {
      // Basic Info
      id: userData.id, 
      displayName: profile?.displayName || userData.username,
      bio: profile?.bio || "No bio yet.",
      level: 1, // Placeholder logic for Level
      
      // PRIVACY: Only show email/coins to the owner
      email: isMine ? userData.email : undefined, 
      coins: isMine ? (profile?.coins ?? 0) : undefined,
      
      avatarUrl: finalAvatar,
      
      // Currently Equipped Style
      equippedAccessory: userData.equippedAccessory ? {
        id: userData.equippedAccessory.id,
        name: userData.equippedAccessory.name,
        price: userData.equippedAccessory.price,
        frame_photo: userData.equippedAccessory.framePhoto,
        background_photo: userData.equippedAccessory.backgroundPhoto,
        font_type: userData.equippedAccessory.fontType,
        font_color: userData.equippedAccessory.fontColor
      } : null,

      // Statistics
      stats: {
        wordleScore: profile?.hungScore ?? 0, 
        quizScore: profile?.questionScore ?? 0
      }
    };

    // --- SEND RESPONSE ---
    res.status(200).json({
      status: 'success',
      data: {
        profile: formattedProfile,
        achievements: formattedAchievements,
        ownedPackages: formattedOwnedPackages,
        createdGames: formattedCreatedGames,
        isMine: isMine 
      }
    });

  } catch (error) {
    console.error("Get Profile Error:", error);
    next(error);
  }
};






export const updateProfile = async (req, res, next) => {
  try {
    const userId = req.user.id; // From verifyToken middleware

    // 1. SECURITY: Validate & Clean Input
    // If req.body contains "coins": 100, this line crashes and stops the request.
    const validatedData = updateProfileSchema.parse(req.body);

    // 2. Database Update
    // We use a "Nested Update" because these fields live in UserProfile, not User
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        userProfile: {
          update: {
            // We use the validated data. 
            // If a field is undefined (not sent), Prisma ignores it (keeps old value).
            displayName: validatedData.displayName,
            bio: validatedData.bio,
            avatarUrl: validatedData.avatarUrl,
          }
        }
      },
      // 3. Select the NEW data to return to Frontend
      include: {
        userProfile: true 
      }
    });

    if (!updatedUser.userProfile) {
       return next(new AppError('Profile data is missing', 500));
    }

    const profile = updatedUser.userProfile;

    // 4. Send Response (The Frontend uses this to update the UI instantly)
    res.status(200).json({
      status: 'success',
      message: 'Profile updated successfully',
      data: {
        profile: {
          displayName: profile.displayName,
          bio: profile.bio || "",
          avatarUrl: profile.avatarUrl,
          // We return other fields too so the object is complete, 
          // even though they didn't change.
          coins: profile.coins,
          scores: {
             hungman: profile.hungScore,
             quiz: profile.questionScore
          }
        }
      }
    });

  } catch (error) {
    next(error);
  }
};




export const getFriendsList = async (req, res, next) => {
  try {
    const currentUserId = req.user.id;

    // 1. Fetch User and Friends
    const currentUser = await prisma.user.findUnique({
      where: { id: currentUserId },
      select: {
        friends: {
          select: {
            id: true,
            username: true,
            userProfile: {
              select: {
                displayName: true,
                avatarUrl: true,
                status: true,
                lastSeenAt: true
              }
            }
          }
        }
      }
    });

    if (!currentUser) {
      return next(new AppError('User not found', 404));
    }

    // 2. Map Data CORRECTLY
    const formattedFriends = currentUser.friends.map(friend => {
      const profile = friend.userProfile;
      const DEFAULT_AVATAR = "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";

      return {
        id: friend.id,
        username: friend.username || "unknown",
        displayName: profile?.displayName || friend.username,
        avatar: profile?.avatarUrl || DEFAULT_AVATAR,
        status: profile?.status || "offline",
        lastSeenAt: profile?.lastSeenAt || null
      };
    });

    // 3. Send Response
    res.status(200).json({
      status: 'success',
      results: formattedFriends.length,
      data: formattedFriends
    });

  } catch (error) {
    next(error);
  }
};



export const sendFriendRequest = async (req, res, next) => {
  try {
    // 1. Get Identifiers
    const senderId = req.user.id; // From Token (Logged in user)
    
    // Validate Input (Ensure targetUserId is a valid UUID)
    const { targetUserId } = sendFriendRequestSchema.parse(req.body);

    // 2. Initial Safety Checks
    // Prevent sending request to self
    if (senderId === targetUserId) {
      return next(new AppError('You cannot send a friend request to yourself.', 400));
    }

    // 3. Check if Target User Exists
    // We only need to check if they exist, no need to fetch full profile
    const targetUser = await prisma.user.findUnique({
      where: { id: targetUserId },
      select: { id: true } 
    });

    if (!targetUser) {
      return next(new AppError('User not found.', 404));
    }

    // 4. Check if ALREADY Friends
    // We check the "friends" relation on the User model directly
    const alreadyFriends = await prisma.user.findFirst({
      where: {
        id: senderId,
        friends: {
          some: { id: targetUserId }
        }
      }
    });

    if (alreadyFriends) {
      return next(new AppError('You are already friends.', 400));
    }

    // 5. Check for PENDING Requests (Prevent Duplicates)
    // Check both directions:
    // A -> B (I already sent one)
    // B -> A (He already sent one, I should accept that instead of sending new)
    const existingRequest = await prisma.notification.findFirst({
      where: {
        type: 'FriendRequest',
        status: 'pending', // Only care about pending ones
        OR: [
          { causerId: senderId, targetId: targetUserId }, // I sent to him
          { causerId: targetUserId, targetId: senderId }  // He sent to me
        ]
      }
    });

    if (existingRequest) {
      return next(new AppError('A friend request is already pending between you.', 400));
    }

    // 6. Action: Create Request (Notification)
    // Note: In your schema, a "Friend Request" is stored as a Notification
    const newRequest = await prisma.notification.create({
      data: {
        type: 'FriendRequest',
        status: 'pending',
        causerId: senderId,   // Who sent it (Me)
        targetId: targetUserId, // Who receives it (Him)
      }
    });

    // 7. Send Response
    res.status(200).json({
      status: 'success',
      message: 'Friend request sent successfully.',
      data: {
        requestId: newRequest.id
      }
    });

  } catch (error) {
    next(error);
  }
};






export const removeFriend = async (req, res, next) => {
  try {
    const currentUserId = req.user.id;
    
    // 1. Get friendId from URL parameters
    // We wrap it in an object to satisfy the Zod schema expectation
    const { friendId } = removeFriendSchema.parse({ friendId: req.params.friendId });

    // 2. Safety Check: Prevent removing yourself
    if (currentUserId === friendId) {
      return next(new AppError('You cannot remove yourself.', 400));
    }

    // 3. Check if they are actually friends (Optional but good for UX)
    const userWithFriend = await prisma.user.findFirst({
      where: {
        id: currentUserId,
        friends: {
          some: { id: friendId }
        }
      }
    });

    if (!userWithFriend) {
      return next(new AppError('This user is not in your friends list.', 404));
    }

    // 4. Perform the Disconnect (Transaction)
    // We disconnect Side A -> Side B AND Side B -> Side A
    await prisma.$transaction([
      prisma.user.update({
        where: { id: currentUserId },
        data: {
          friends: {
            disconnect: { id: friendId }
          }
        }
      }),
      prisma.user.update({
        where: { id: friendId },
        data: {
          friends: {
            disconnect: { id: currentUserId }
          }
        }
      })
    ]);

    // 5. Send Response
    res.status(200).json({
      status: 'success',
      message: 'Friend removed successfully.'
    });

  } catch (error) {
    next(error);
  }
};




export const getFriendRequests = async (req, res, next) => {
  try {
    const currentUserId = req.user.id;

    // 1. Find PENDING FriendRequest notifications where YOU are the TARGET
    const requests = await prisma.notification.findMany({
      where: {
        targetId: currentUserId,       // You are the receiver
        type: 'FriendRequest',         // Enum value
        status: 'pending'              // Enum value
      },
      select: {
        id: true,        // The Notification ID (Needed to Accept/Reject)
        createdAt: true, // To show "Sent 5 mins ago"
        
        // Relation: Get data about the person who caused this (The Sender)
        causerUser: {
          select: {
            id: true, // Needed if you want to view their profile before accepting
            // username: true, <--- Hidden for Security
            userProfile: {
              select: {
                displayName: true,
                avatarUrl: true
              }
            }
          }
        }
      }
    });

    // 2. Format the Data
    const formattedRequests = requests.map(req => {
      const sender = req.causerUser;
      const profile = sender.userProfile;
      const DEFAULT_AVATAR = "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";

      return {
        requestId: req.id, // ID of the REQUEST (Notification)
        sentAt: req.createdAt,
        sender: {
          id: sender.id,   // ID of the USER (Sender)
          displayName: profile?.displayName || "Unknown Player",
          avatarUrl: profile?.avatarUrl || DEFAULT_AVATAR
        }
      };
    });

    res.status(200).json({
      status: 'success',
      results: formattedRequests.length,
      data: formattedRequests
    });

  } catch (error) {
    next(error);
  }
};

export const respondToFriendRequest = async (req, res, next) => {
  try {
    const currentUserId = req.user.id; 

    // --- 1. ZOD VALIDATION ---
    // This line uses your schema to check req.body.
    // If invalid (wrong ID format, wrong action, or extra fields), it throws an error.
    const { requestId, action } = respondFriendRequestSchema.parse(req.body);

    // --- 2. FETCH REQUEST ---
    const request = await prisma.notification.findUnique({
      where: { id: requestId }
    });

    if (!request) {
      return next(new AppError('Friend request not found.', 404));
    }

    // --- 3. SECURITY CHECKS ---
    if (request.targetId !== currentUserId) {
      return next(new AppError('You are not authorized to respond to this request.', 403));
    }

    if (request.status !== 'pending') {
      return next(new AppError(`Request is already ${request.status}.`, 400));
    }

    // --- 4. REJECT LOGIC ---
    if (action === 'reject') {
      await prisma.notification.update({
        where: { id: requestId },
        data: { status: 'rejected' }
      });

      return res.status(200).json({
        status: 'success',
        message: 'Friend request declined.'
      });
    }

    // --- 5. ACCEPT LOGIC ---
    if (action === 'accept') {
      
      const currentUser = await prisma.user.findUnique({
          where: { id: currentUserId },
          include: { userProfile: true }
      });
      const senderName = currentUser.userProfile?.displayName || currentUser.username;

      await prisma.$transaction([
        // A. Mark notification accepted
        prisma.notification.update({
          where: { id: requestId },
          data: { status: 'accepted' }
        }),

        // B. Connect Friends (Me -> Sender)
        prisma.user.update({
          where: { id: currentUserId },
          data: { friends: { connect: { id: request.causerId } } }
        }),
        // C. Connect Friends (Sender -> Me)
        prisma.user.update({
          where: { id: request.causerId },
          data: { friends: { connect: { id: currentUserId } } }
        }),

        // D. Notify Sender
        prisma.notification.create({
          data: {
            type: 'RequestResponse', 
            content: `${senderName} accepted your friend request.`,
            status: 'pending',
            causerId: currentUserId,
            targetId: request.causerId
          }
        })
      ]);

      return res.status(200).json({
        status: 'success',
        message: 'You are now friends!'
      });
    }

  } catch (error) {
    next(error);
  }
};


export const searchUsers = async (req, res, next) => {
  try {
    const currentUserId = req.user.id;
    const { query } = req.query; // e.g. ?query=Hass

    if (!query || query.length < 2) {
      return res.status(200).json({ status: 'success', data: [] });
    }

    // 1. Find users matching the name (excluding self)
    const users = await prisma.user.findMany({
      where: {
        id: { not: currentUserId }, // Don't show myself
        userProfile: {
          displayName: { contains: query, mode: 'insensitive' }
        }
      },
      select: {
        id: true,
        username: true,
        userProfile: {
          select: {
            displayName: true,
            avatarUrl: true,
            status: true
          }
        },
        // Check friendship status
        friends: { where: { id: currentUserId }, select: { id: true } },
        // Check incoming requests (Did THEY send ME a request?)
        notificationsCaused: { 
            where: { 
                targetId: currentUserId, 
                type: 'FriendRequest', 
                status: 'pending' 
            },
            select: { id: true }
        },
        // Check outgoing requests (Did I send THEM a request?)
        notificationsReceived: {
            where: {
                causerId: currentUserId,
                type: 'FriendRequest',
                status: 'pending'
            },
            select: { id: true }
        }
      },
      take: 10 // Limit results
    });

    // 2. Format Result
    const formattedUsers = users.map(u => {
      let relationship = 'none'; // Default: Can Add

      if (u.friends.length > 0) {
        relationship = 'friend';
      } else if (u.notificationsReceived.length > 0) {
        relationship = 'sent'; // I sent request to them (Pending)
      } else if (u.notificationsCaused.length > 0) {
        relationship = 'received'; // They sent request to me (Accept?)
      }

      return {
        id: u.id,
        username: u.userProfile?.displayName || u.username,
        avatar: u.userProfile?.avatarUrl || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg",
        isOnline: u.userProfile?.status === 'online',
        relationship // 'none', 'friend', 'sent', 'received'
      };
    });

    res.status(200).json({ status: 'success', data: formattedUsers });

  } catch (error) {
    next(error);
  }
};


// ... existing imports ...

// --- EQUIP ACCESSORY ---
export const equipAccessory = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { accessoryId } = req.body; // Expect { accessoryId: "uuid" }

    // 1. Validation: Check if the user OWNS this accessory
    // We query the User and check their ownedAccessories list
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        ownedAccessories: {
          where: { id: accessoryId }, // Filter to see if this specific ID exists in their owned list
          select: { id: true }
        }
      }
    });

    if (!user) {
      return next(new AppError("User not found", 404));
    }

    // If the filtered list is empty, they don't own it
    if (user.ownedAccessories.length === 0) {
      return next(new AppError("You do not own this accessory.", 403));
    }

    // 2. Update the User's Profile to set equippedAccessoryId
    await prisma.user.update({
      where: { id: userId },
      data: {
        equippedAccessoryId: accessoryId
      }
    });

    res.status(200).json({
      status: 'success',
      message: 'Accessory equipped successfully.'
    });

  } catch (error) {
    next(error);
  }
};





// export const sendFriendRequest = async (req, res, next) => {
//   try {
//     // 1. Get Identifiers
//     const senderId = req.user.id; // From Token (Logged in user)
    
//     // Validate Input (Ensure targetUserId is a valid UUID)
//     const { targetUserId } = sendFriendRequestSchema.parse(req.body);

//     // 2. Initial Safety Checks
//     // Prevent sending request to self
//     if (senderId === targetUserId) {
//       return next(new AppError('You cannot send a friend request to yourself.', 400));
//     }

//     // 3. Check if Target User Exists
//     // We only need to check if they exist, no need to fetch full profile
//     const targetUser = await prisma.user.findUnique({
//       where: { id: targetUserId },
//       select: { id: true } 
//     });

//     if (!targetUser) {
//       return next(new AppError('User not found.', 404));
//     }

//     // 4. Check if ALREADY Friends
//     // We check the "friends" relation on the User model directly
//     const alreadyFriends = await prisma.user.findFirst({
//       where: {
//         id: senderId,
//         friends: {
//           some: { id: targetUserId }
//         }
//       }
//     });

//     if (alreadyFriends) {
//       return next(new AppError('You are already friends.', 400));
//     }

//     // 5. Check for PENDING Requests (Prevent Duplicates)
//     // Check both directions:
//     // A -> B (I already sent one)
//     // B -> A (He already sent one, I should accept that instead of sending new)
//     const existingRequest = await prisma.notification.findFirst({
//       where: {
//         type: 'FriendRequest',
//         status: 'pending', // Only care about pending ones
//         OR: [
//           { causerId: senderId, targetId: targetUserId }, // I sent to him
//           { causerId: targetUserId, targetId: senderId }  // He sent to me
//         ]
//       }
//     });

//     if (existingRequest) {
//       return next(new AppError('A friend request is already pending between you.', 400));
//     }

//     // 6. Action: Create Request (Notification)
//     // Note: In your schema, a "Friend Request" is stored as a Notification
//     const newRequest = await prisma.notification.create({
//       data: {
//         type: 'FriendRequest',
//         status: 'pending',
//         causerId: senderId,   // Who sent it (Me)
//         targetId: targetUserId, // Who receives it (Him)
//       }
//     });

//     // 7. Send Response
//     res.status(200).json({
//       status: 'success',
//       message: 'Friend request sent successfully.',
//       data: {
//         requestId: newRequest.id
//       }
//     });

//   } catch (error) {
//     next(error);
//   }
// };



// export const getFriendsList = async (req, res, next) => {
//   try {
//     const currentUserId = req.user.id;

//     // 1. Fetch User and Friends
//     const currentUser = await prisma.user.findUnique({
//       where: { id: currentUserId },
//       select: {
//         friends: {
//           select: {
//             id: true,         // JSON: id
//             status: true,     // JSON: status (from User model)
//             userProfile: {
//               select: {
//                 displayName: true, // JSON: username
//                 avatarUrl: true,   // JSON: avatar
//                 status: true       // JSON: isOnline (from Profile Enum)
//               }
//             }
//           }
//         }
//       }
//     });

//     if (!currentUser) {
//       return next(new AppError('User not found', 404));
//     }

//     // 2. Map Data to EXACT Frontend Requirements
//     const formattedFriends = currentUser.friends.map(friend => {
//       const profile = friend.userProfile;
//       const DEFAULT_AVATAR = "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";

//       return {
//         // 1. ID from User
//         id: friend.id,
        
//         // 2. Username key, but using Display Name
//         username: profile?.displayName || "Unknown", 
        
//         // 3. Avatar from Profile
//         avatar: profile?.avatarUrl || DEFAULT_AVATAR,
        
//         // 4. Online/Offline boolean from Profile Enum
//         isOnline: profile?.status === 'online',
        
//         // 5. Text Status from User Model (e.g. "active" or custom status)
//         status: friend.status || "" 
//       };
//     });

//     // 3. Send Response
//     res.status(200).json({
//       status: 'success',
//       results: formattedFriends.length,
//       data: formattedFriends
//     });

//   } catch (error) {
//     next(error);
//   }
// };



// export const getFriendRequests = async (req, res, next) => {
//   try {
//     const currentUserId = req.user.id;

//     // 1. Find PENDING FriendRequest notifications where YOU are the TARGET
//     const requests = await prisma.notification.findMany({
//       where: {
//         targetId: currentUserId,       // You are the receiver
//         type: 'FriendRequest',         // Enum value
//         status: 'pending'              // Enum value
//       },
//       select: {
//         id: true,        // The Notification ID (Needed to Accept/Reject)
//         createdAt: true, // To show "Sent 5 mins ago"
        
//         // Relation: Get data about the person who caused this (The Sender)
//         causerUser: {
//           select: {
//             id: true, // Needed if you want to view their profile before accepting
//             // username: true, <--- Hidden for Security
//             userProfile: {
//               select: {
//                 displayName: true,
//                 avatarUrl: true
//               }
//             }
//           }
//         }
//       }
//     });

//     // 2. Format the Data
//     const formattedRequests = requests.map(req => {
//       const sender = req.causerUser;
//       const profile = sender.userProfile;
//       const DEFAULT_AVATAR = "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";

//       return {
//         requestId: req.id, // ID of the REQUEST (Notification)
//         sentAt: req.createdAt,
//         sender: {
//           id: sender.id,   // ID of the USER (Sender)
//           displayName: profile?.displayName || "Unknown Player",
//           avatarUrl: profile?.avatarUrl || DEFAULT_AVATAR
//         }
//       };
//     });

//     res.status(200).json({
//       status: 'success',
//       results: formattedRequests.length,
//       data: formattedRequests
//     });

//   } catch (error) {
//     next(error);
//   }
// };








// export const respondToFriendRequest = async (req, res, next) => {
//   try {
//     const currentUserId = req.user.id; 

//     // --- 1. ZOD VALIDATION ---
//     // This line uses your schema to check req.body.
//     // If invalid (wrong ID format, wrong action, or extra fields), it throws an error.
//     const { requestId, action } = respondFriendRequestSchema.parse(req.body);

//     // --- 2. FETCH REQUEST ---
//     const request = await prisma.notification.findUnique({
//       where: { id: requestId }
//     });

//     if (!request) {
//       return next(new AppError('Friend request not found.', 404));
//     }

//     // --- 3. SECURITY CHECKS ---
//     if (request.targetId !== currentUserId) {
//       return next(new AppError('You are not authorized to respond to this request.', 403));
//     }

//     if (request.status !== 'pending') {
//       return next(new AppError(`Request is already ${request.status}.`, 400));
//     }

//     // --- 4. REJECT LOGIC ---
//     if (action === 'reject') {
//       await prisma.notification.update({
//         where: { id: requestId },
//         data: { status: 'rejected' }
//       });

//       return res.status(200).json({
//         status: 'success',
//         message: 'Friend request declined.'
//       });
//     }

//     // --- 5. ACCEPT LOGIC ---
//     if (action === 'accept') {
      
//       const currentUser = await prisma.user.findUnique({
//           where: { id: currentUserId },
//           include: { userProfile: true }
//       });
//       const senderName = currentUser.userProfile?.displayName || currentUser.username;

//       await prisma.$transaction([
//         // A. Mark notification accepted
//         prisma.notification.update({
//           where: { id: requestId },
//           data: { status: 'accepted' }
//         }),

//         // B. Connect Friends (Me -> Sender)
//         prisma.user.update({
//           where: { id: currentUserId },
//           data: { friends: { connect: { id: request.causerId } } }
//         }),
//         // C. Connect Friends (Sender -> Me)
//         prisma.user.update({
//           where: { id: request.causerId },
//           data: { friends: { connect: { id: currentUserId } } }
//         }),

//         // D. Notify Sender
//         prisma.notification.create({
//           data: {
//             type: 'RequestResponse', 
//             content: `${senderName} accepted your friend request.`,
//             status: 'pending',
//             causerId: currentUserId,
//             targetId: request.causerId
//           }
//         })
//       ]);

//       return res.status(200).json({
//         status: 'success',
//         message: 'You are now friends!'
//       });
//     }

//   } catch (error) {
//     next(error);
//   }
// };





// export const respondToFriendRequest = async (req, res, next) => {
//   try {
//     const currentUserId = req.user.id; 

//     // --- 1. MATCHING THE HOOK ---
//     // Your hook sends: { requestId: "...", action: "accept" | "reject" }
//     // We validate and extract these exact fields from req.body
//     const { requestId, action } = respondFriendRequestSchema.parse(req.body);

//     // --- 2. FETCH REQUEST ---
//     const request = await prisma.notification.findUnique({
//       where: { id: requestId }
//     });

//     if (!request) {
//       return next(new AppError('Friend request not found.', 404));
//     }

//     // --- 3. SECURITY CHECKS ---
//     // Ensure the logged-in user is the one who received the request
//     if (request.targetId !== currentUserId) {
//       return next(new AppError('You are not authorized to respond to this request.', 403));
//     }

//     if (request.status !== 'pending') {
//       return next(new AppError(`Request is already ${request.status}.`, 400));
//     }

//     // --- 4. REJECT LOGIC ---
//     if (action === 'reject') {
//       await prisma.notification.update({
//         where: { id: requestId },
//         data: { status: 'rejected' }
//       });

//       return res.status(200).json({
//         status: 'success',
//         message: 'Friend request declined.'
//       });
//     }

//     // --- 5. ACCEPT LOGIC ---
//     if (action === 'accept') {
      
//       const currentUser = await prisma.user.findUnique({
//           where: { id: currentUserId },
//           include: { userProfile: true }
//       });
      
//       const senderName = currentUser.userProfile?.displayName || currentUser.username;
      
//       // 'causerId' is the sender (from your Notification model)
//       const senderId = request.causerId; 

//       await prisma.$transaction([
//         // A. Mark notification accepted
//         prisma.notification.update({
//           where: { id: requestId },
//           data: { status: 'accepted' }
//         }),

//         // B. Connect Friends (Me -> Sender)
//         prisma.user.update({
//           where: { id: currentUserId },
//           data: { friends: { connect: { id: senderId } } }
//         }),
        
//         // C. Connect Friends (Sender -> Me)
//         prisma.user.update({
//           where: { id: senderId },
//           data: { friends: { connect: { id: currentUserId } } }
//         }),

//         // D. Notify Sender (that I accepted)
//         prisma.notification.create({
//           data: {
//             type: 'RequestResponse', 
//             content: `${senderName} accepted your friend request.`,
//             status: 'pending',
//             causerId: currentUserId, // Created by Me
//             targetId: senderId       // Sent to Original Sender
//           }
//         })
//       ]);

//       return res.status(200).json({
//         status: 'success',
//         message: 'You are now friends!'
//       });
//     }

//   } catch (error) {
//     next(error);
//   }
// };



// export const removeFriend = async (req, res, next) => {
//   try {
//     const currentUserId = req.user.id;
    
//     // 1. Get friendId from URL parameters
//     // We wrap it in an object to satisfy the Zod schema expectation
//     const { friendId } = removeFriendSchema.parse({ friendId: req.params.friendId });

//     // 2. Safety Check: Prevent removing yourself
//     if (currentUserId === friendId) {
//       return next(new AppError('You cannot remove yourself.', 400));
//     }

//     // 3. Check if they are actually friends (Optional but good for UX)
//     const userWithFriend = await prisma.user.findFirst({
//       where: {
//         id: currentUserId,
//         friends: {
//           some: { id: friendId }
//         }
//       }
//     });

//     if (!userWithFriend) {
//       return next(new AppError('This user is not in your friends list.', 404));
//     }

//     // 4. Perform the Disconnect (Transaction)
//     // We disconnect Side A -> Side B AND Side B -> Side A
//     await prisma.$transaction([
//       prisma.user.update({
//         where: { id: currentUserId },
//         data: {
//           friends: {
//             disconnect: { id: friendId }
//           }
//         }
//       }),
//       prisma.user.update({
//         where: { id: friendId },
//         data: {
//           friends: {
//             disconnect: { id: currentUserId }
//           }
//         }
//       })
//     ]);

//     // 5. Send Response
//     res.status(200).json({
//       status: 'success',
//       message: 'Friend removed successfully.'
//     });

//   } catch (error) {
//     next(error);
//   }
// };