import jwt from 'jsonwebtoken';

// We receive userId AND role to put them inside the token
export const generateAccessAndRefreshTokens = async (userId, role, prisma) => {
    
    // 1. Create the Payload (The data inside the token)
    // We add the role here so the frontend knows permissions immediately.
    const payload = { 
        id: userId,
        role: role 
    };
    
    // 2. Generate Access Token (Short Life: 15m)
    const accessToken = jwt.sign(
        payload,
        process.env.JWT_ACCESS_SECRET,
        { expiresIn: '15m' }
    );
    // 3. Generate Refresh Token (Long Life: 30d)
    const refreshToken = jwt.sign(
        payload,
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: '30d' }
    );

    // 4. Save Refresh Token to Database
    // This allows us to "Kill" the session if the user is banned or hacked.
    await prisma.refreshToken.create({
        data: {
            token: refreshToken,
            userId: userId,
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        },
    });

    return { accessToken, refreshToken };
};