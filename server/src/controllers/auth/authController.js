
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';

import prisma from '#src/config/prisma.js';
import { generateAccessAndRefreshTokens } from '#src/utils/auth/generateToken.js';
import AppError from '#src/utils/appError.js';
import sendEmail from '#src/utils/auth/email.js';
import { signupSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema} from '#src/validators/auth/authSchema.js';

// Cookie configuration for secure token storage
const cookieOptions = {
  httpOnly: true, // Prevents client-side JS from accessing cookie (XSS protection)
  secure: process.env.NODE_ENV === 'production', // HTTPS only in production
  sameSite: 'strict', // CSRF protection
  maxAge: 15 * 60 * 1000 // 15 minutes (matches access token expiry)
};

const clearCookieOptions = {
  httpOnly: true,
  sameSite: 'strict',
  secure: process.env.NODE_ENV === 'production'
};

// --- 1. SIGNUP ---
export const signup = async (req, res, next) => {
  try {
    // Validate input using Zod schema
    const { email, username, password } = signupSchema.parse(req.body);

    // Check if email or username already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }]
      },
      select: { id: true } // Only fetch ID for efficiency
    });

    if (existingUser) {
      return next(new AppError('Email or Username already in use', 400));
    }

    // Hash password with bcrypt (10 rounds of salt)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user and profile in a transaction (ensures data integrity)
    const newUser = await prisma.$transaction(async (tx) => {
      // 'tx' is the transaction client - all operations using 'tx' are part of the transaction
      // If any operation fails, the entire transaction will be rolled back

      return tx.user.create({
        data: {
          email,
          username,
          password: hashedPassword,
          role: "PLAYER", // Default role assignment
          
          // Create user profile automatically as a related record
          userProfile: {
            create: {
              displayName: username, // Initialize display name with username
              // Other profile fields will use schema defaults defined in Prisma schema
            }
          }
        },
        
        // Select only specific fields to return
        select: {
          id: true,
          username: true,
          email: true,
          role: true
        }
      });
      
      // If any error occurs, transaction is rolled back automatically
    });

    // Generate access and refresh tokens
    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(newUser.id, newUser.role, prisma);

    // Set tokens in HTTP-only cookies
    res.cookie('accessToken', accessToken, cookieOptions);
    res.cookie('refreshToken', refreshToken, {
        ...cookieOptions,
        maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days for refresh token
    });

    // Send success response with user data
    res.status(201).json({
      status: 'success',
      data: {
        user: newUser
      }
    });

  } catch (error) {
    next(error);
  }
};


// --- 2. LOGIN ---
export const login = async (req, res, next) => {
  try {
    // Validate input (identifier can be email or username)
    const { identifier, password } = loginSchema.parse(req.body);

    // Find user by email OR username
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: identifier },
          { username: identifier }
        ]
      },
      select: {
        id: true,
        email: true,
        username: true,
        password: true,
        role: true,
        status: true,

        userProfile: {
          select: {
            displayName: true,
            avatarUrl: true
          }
        },
        equippedAccessory: {
          select: {
            id: true,
            framePhoto: true,
            fontType: true,
            fontColor: true
          }
        }
      }
    });

    // Check if user exists
    if (!user) {
      return next(new AppError('User not found with that email/username', 404));
    }

    // check if user is banned
    if (user.status === 'banned') {
      return next(new AppError('Your account has been banned.', 403));
    }

    // Verify password using bcrypt
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return next(new AppError('Incorrect password', 401));
    }

    // Generate new tokens
    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(user.id, user.role, prisma);

    // Set tokens in cookies
    res.cookie('accessToken', accessToken, cookieOptions);
    res.cookie('refreshToken', refreshToken, {
        ...cookieOptions,
        maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    });

    // Send sanitized user data
    res.status(200).json({
      status: 'success',
      data: {
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role
        }

      }
    });

  } catch (error) {
    next(error);
  }
};


// --- 3. LOGOUT ---
export const logout = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    // Remove refresh token from database (invalidates it)
    if (refreshToken) {
      // deleteMany doesn't throw if record not found
      await prisma.refreshToken.deleteMany({
        where: { token: refreshToken }
      });
    }

    // Clear both cookies from client
    res.clearCookie('accessToken', clearCookieOptions);
    res.clearCookie('refreshToken', clearCookieOptions);

    // Send success response
    res.status(200).json({
      status: 'success',
      message: 'Logged out successfully'
    });

  } catch (error) {
    next(error);
  }
};

// --- 4. GET CURRENT USER (Protected Route) ---
export const getMe = async (req, res, next) => {
  try {
    // Fetch user data (req.user.id comes from auth middleware)
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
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
            avatarUrl: true,
          }
        }
      }
    });

    // User might be deleted while token is still valid
    if (!user) {
      return next(new AppError('User no longer exists', 404));
    }

    // Return user data
    res.status(200).json({
      status: 'success',
      data: { user }
    });

  } catch (error) {
    next(error);
  }
};


// --- 5. REFRESH ACCESS TOKEN ---
export const refreshAccessToken  = async (req, res, next) => {
  try {
    const incomingRefreshToken = req.cookies.refreshToken;

    // Check if refresh token exists in cookie
    if (!incomingRefreshToken) {
      return next(new AppError('No refresh token provided', 401));
    }

    // Verify token signature and expiry
    const decoded = jwt.verify(incomingRefreshToken, process.env.JWT_REFRESH_SECRET);

    // Check if token exists in database (whitelist check)
    const savedToken = await prisma.refreshToken.findUnique({
      where: { token: incomingRefreshToken }
    });

    if (!savedToken) {
      return next(new AppError('Refresh token revoked or invalid', 403));
    }

    // Verify user still exists
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, role: true, status: true }
    });

    if (!user) {
      return next(new AppError('User belonging to this token no longer exists', 401));
    }

    // check if user is banned
    if (user.status === 'banned') {
      return next(new AppError('Your account has been banned.', 403));
    }

    // Generate new access token
    const newAccessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: '15m' }
    );

    // Send new access token in cookie
    res.cookie('accessToken', newAccessToken, cookieOptions);

    // Send success response
    res.status(200).json({
      status: 'success',
      message: 'Access token refreshed'
    });

  } catch (error) {
    // Handle JWT verification errors
    return next(new AppError('Invalid or expired refresh token', 403));
  }
};

// --- 6. FORGOT PASSWORD ---
export const forgotPassword = async (req, res, next) => {
  try {
    // Validate email input
    const { email } = forgotPasswordSchema.parse(req.body);

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return next(new AppError('There is no user with that email address.', 404));
    }

    if (user.status === 'banned') {
      return next(new AppError('Your account has been banned.', 403));
    }

    // Generate random reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    // Hash token before storing in database
    const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    // Token expires in 10 minutes
    const passwordResetExpires = new Date(Date.now() + 10 * 60 * 1000);

    // Save hashed token and expiry to database
    await prisma.user.update({
      where: { email },
      data: {
        passwordResetToken: hashedToken,
        passwordResetExpires: passwordResetExpires
      }
    });

    // Create reset URL with unhashed token (sent to user)
    const resetURL = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
    
    // HTML email template
    const htmlMessage = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2>Reset Your Password</h2>
        <p>Click the button below to reset your password. Valid for 10 minutes.</p>
        <a href="${resetURL}" style="background-color: #00d4ff; color: #000; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reset Password</a>
      </div>
    `;

    try {
      // Send reset email
      await sendEmail({
        email: user.email,
        subject: 'Reset Your Password',
        message: `Reset link: ${resetURL}`,
        html: htmlMessage
      });

      res.status(200).json({
        status: 'success',
        message: 'Token sent to email!'
      });

    } catch (err) {
      // If email fails, clear reset token from database
      await prisma.user.update({
        where: { email },
        data: {
          passwordResetToken: null,
          passwordResetExpires: null
        }
      });
      return next(new AppError('Email could not be sent. Please try again later.', 500));
    }
  } catch (error) {
    next(error);
  }
};

// --- 7. RESET PASSWORD ---
export const resetPassword = async (req, res, next) => {
  try {
    // Validate new password strength
    const { password } = resetPasswordSchema.parse(req.body);

    // Hash the token from URL to match database
    const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

    // Find user with matching token that hasn't expired
    const user = await prisma.user.findFirst({
      where: {
        passwordResetToken: hashedToken,
        passwordResetExpires: { gt: new Date() } // Token must be valid
      }
    });

    if (!user) {
      return next(new AppError('Token is invalid or has expired', 400));
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update password and clear reset tokens
    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        passwordResetToken: null,
        passwordResetExpires: null
      }
    });

    // Send success response (frontend will redirect to login)
    res.status(200).json({
      status: 'success',
      message: 'Password reset successful! Please log in with your new password.'
    });

  } catch (error) {
    next(error);
  }
};