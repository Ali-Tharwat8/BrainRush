import prisma from '#src/config/prisma.js';

export const registerChatHandlers = (io, socket) => {
  
  const personalRoom = socket.user.username;
  socket.join(personalRoom);


  socket.on("join_party_room", (roomCode) => {
    socket.join(roomCode);
    
    socket.to(roomCode).emit("receive_notification", {
        message: `${socket.user.username} joined the party chat.`,
        type: "system"
    });
  });

  socket.on("send_party_message", (data) => {
    const { roomCode, message } = data;

    io.to(roomCode).emit("receive_party_message", {
      sender: socket.user.username,
      content: message,
      timestamp: new Date(),
      isSystem: false
    });
  });


  socket.on("send_private_message", async (data) => {
    const { receiverUsername, content } = data;

    try {
      const savedMessage = await prisma.privateMessage.create({
        data: {
          content: content,
          
          sender: {
              connect: { id: socket.user.id }
          },

          receiver: {
            connect: { username: receiverUsername } 
          }
        },
        include: {
          sender: { select: { username: true } }
        }
      });

      io.to(receiverUsername).emit("receive_private_message", {
        id: savedMessage.id,
        sender: socket.user.username,
        content: savedMessage.content,
        timestamp: savedMessage.creationDate
      });

      socket.emit("receive_private_message", {
        id: savedMessage.id,
        sender: socket.user.username,
        content: savedMessage.content,
        timestamp: savedMessage.creationDate
      });

    } catch (error) {
      console.error("Private message error:", error);
      socket.emit("error", { message: "Failed to send private message" });
    }
  });
};