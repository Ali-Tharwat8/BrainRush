import prisma from '#src/config/prisma.js';

export const getConversation = async (req, res, next) => {
  try {
    const myId = req.user.id;
    const { friendUsername } = req.params;

    const friend = await prisma.user.findUnique({
      where: { username: friendUsername },
      select: {
        id: true,
        username: true,
        status: true,
        equippedAccessory: {
          select: {
            id: true,
            framePhoto: true,
            fontType: true,
            fontColor: true
          }
        },
        userProfile: {
          select: {
            displayName: true,
            avatarUrl: true
          }
        },
        friendOf: {
          where: { id: myId },
          select: { id: true }
        }
      }
    });

    if (!friend) {
      return res.status(404).json({ message: "User not found" });
    }

    if (friend.friendOf.length === 0) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const friendId = friend.id;

    const messages = await prisma.privateMessage.findMany({
      where: {
        OR: [
          { senderId: myId, receiverId: friendId },   
          { senderId: friendId, receiverId: myId }      
        ]
      },
      take: 100,                                 
      orderBy: { creationDate: 'desc' },          
      select: {
        id: true,
        content: true,
        creationDate: true,
        sender: { select: { id: true, username: true } }
      }
    });

    const formattedMessages = messages
      .reverse()                                  
      .map(msg => ({
        id: msg.id,
        content: msg.content,
        sender: msg.sender.username,
        senderId: msg.sender.id,
        timestamp: msg.creationDate.toISOString()
      }));

    const formattedPartner = {
      id: friend.id,
      username: friend.username,
      displayName: friend.userProfile?.displayName || friend.username,
      avatarUrl: friend.userProfile?.avatarUrl,
      framePhoto: friend.equippedAccessory?.framePhoto,
      status: friend.status
    };

    res.status(200).json({
      status: 'success',
      data: {
        messages: formattedMessages,
        partner: formattedPartner
      }
    });

  } catch (error) {
    next(error);
  }
};