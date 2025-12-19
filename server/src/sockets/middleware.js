import jwt from 'jsonwebtoken';
import cookie from 'cookie';
import prisma from '#src/config/prisma.js'; 

export const socketAuthMiddleware = async (socket, next) => {
  try {
    // 1. EXTRACT COOKIES
    const rawCookies = socket.handshake.headers.cookie;
    if (!rawCookies) return next(new Error("Authentication error: No cookies found"));

    // 2. PARSE TOKEN
    const parsedCookies = cookie.parse(rawCookies);
    const token = parsedCookies.accessToken;
    if (!token) return next(new Error("Authentication error: No access token"));

    // 3. VERIFY JWT
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    // 4. VERIFY USER & FETCH VISUAL DATA
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { 
          id: true, 
          username: true, 
          role: true, 
          status: true,
          
          // 1. Get Display Name & Avatar
          userProfile: {
              select: { 
                  displayName: true, 
                  avatarUrl: true 
              }
          },
          
          // 2. Get Frame & Font info
          equippedAccessory: {
              select: {
                  framePhoto: true,
                  fontColor: true,
                  fontType: true
              }
          }
      }
    });

    if (!user) return next(new Error("User not found"));
    if (user.status === 'banned') return next(new Error("Account is banned"));

    // 5. FLATTEN & ATTACH USER
    socket.user = {
        ...user,
        displayName: user.userProfile?.displayName || user.username,
        avatarUrl: user.userProfile?.avatarUrl || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg",
        framePhoto: user.equippedAccessory?.framePhoto || null,
        fontColor: user.equippedAccessory?.fontColor || "#FFFFFF",
        fontType: user.equippedAccessory?.fontType || "sans-serif"
    };
    
    next();

  } catch (err) {
    next(new Error("Authentication error: Invalid token"));
  }
};