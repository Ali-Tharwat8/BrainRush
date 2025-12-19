import prisma from '../config/prisma.js';
import AppError from '../utils/appError.js';



export const getNotifications = async (req, res, next) => {
  try {
    const currentUserId = req.user.id;

    const notifications = await prisma.notification.findMany({
      where: { targetId: currentUserId },
      orderBy: { createdAt: 'desc' },
      include: {
        causerUser: {
          select: {
            id: true,
            username: true,
            userProfile: {
              select: { displayName: true, avatarUrl: true }
            },
          
            equippedAccessory: {
              select: {
                framePhoto: true,  
                fontType: true,    
                fontColor: true    
              }
            }
          }
        },
        relatedRequest: { select: { status: true } } 
      }
    });

    const formatted = notifications.map(n => {
        const senderProfile = n.causerUser?.userProfile;
        const accessory = n.causerUser?.equippedAccessory;
        
        return {
            id: n.id,
            type: n.type === 'FriendRequest' ? 'friend_request' 
                : n.type === 'InviteToParty' ? 'invite' 
                : 'system',
            message: n.content || "New notification",
            date: n.createdAt,
            unread: n.status !== 'Read',
            
            senderId: n.causerId,
            senderName: senderProfile?.displayName || n.causerUser?.username || "System",
            senderAvatar: senderProfile?.avatarUrl || null,
            
           
            senderFrame: accessory?.framePhoto || null, 
            senderFontType: accessory?.fontType || "sans-serif",
            senderFontColor: accessory?.fontColor || "#ffffff",
            
            requestStatus: n.relatedRequest?.status || n.status
        };
    });

    res.status(200).json({ status: 'success', data: formatted });
  } catch (error) {
    next(error);
  }
};


