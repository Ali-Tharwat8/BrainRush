
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';

import prisma from '../config/prisma.js';
import { generateAccessAndRefreshTokens } from '../utils/auth/generateToken.js';
import AppError from '../utils/appError.js';

const cookieOptions = {
  httpOnly: true, // Prevents JS on client from reading the cookie (Security against XSS)
  secure: process.env.NODE_ENV === 'production', // Only send over HTTPS in production
  sameSite: 'strict', // Protects against CSRF
  maxAge: 15 * 60 * 1000 // 15 minutes (Matches Access Token expiry)
};

import { createReportSchema,resolveReportSchema } from '../validators/reportSchema.js';


export const reportPlayer = async (req, res, next) => {
  try {
    const reporterId = req.user.id; 

    // 1. Get Input
    // NOTE: Make sure to update your Zod schema to validate 'reportedUsername' (string) instead of 'targetId'
    const { reportedUsername, content } = req.body; 

    // 2. Find the "Reported" user by USERNAME to get their ID and ROLE
    const targetUser = await prisma.user.findUnique({
      where: { username: reportedUsername }, // <--- Changed: Look up by username
      select: { 
        id: true,
        role: true 
      }
    });

    // Check if user exists
    if (!targetUser) {
      return next(new AppError(`User '${reportedUsername}' not found.`, 404));
    }

    const targetId = targetUser.id; 

    // 3. Prevent Self-Reporting
    if (reporterId === targetId) {
      return next(new AppError("You cannot report yourself.", 400));
    }

    // 4. Role Check (Prevent reporting Admin/Moderator)
    if (targetUser.role === 'ADMIN' || targetUser.role === 'MODERATOR') {
      return next(new AppError("You cannot report administrators or moderators.", 403));
    }

    // 5. Create the Report (Using the ID we found)
    const newReport = await prisma.report.create({
      data: {
        reporterId: reporterId,  
        reportedId: targetId,    
        content: content,
        status: "pending"        
      }
    });

    // 6. Send Response
    res.status(201).json({
      status: 'success',
      message: 'Report submitted successfully. Admins will review it shortly.',
      data: {
        reportId: newReport.id
      }
    });

  } catch (error) {
    next(error);
  }
};


import { z } from "zod";

// Schema for the action body
const resolveSchema = z.object({
  action: z.enum(["ban", "dismiss"]), // 'ban' = Accept, 'dismiss' = Reject
});

// 1. GET ALL REPORTS
export const getAllReports = async (req, res) => {
  try {
    const reports = await prisma.report.findMany({
      orderBy: { creationDate: "desc" },
      include: {
        reporter: { select: { username: true } }, // Fetch reporter name
        reported: { select: { username: true } }, // Fetch target name
      },
    });

    // Format data to match your Frontend structure
    const formattedReports = reports.map((r) => ({
      id: r.id,
      reporter: r.reporter.username,
      target: r.reported?.username || "Unknown",
      content: r.content,
      roomCode: "N/A", // Or fetch this if you store it
      timestamp: r.creationDate,
      status: r.status,
    }));

    res.json(formattedReports);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch reports" });
  }
};




export const resolveReport = async (req, res) => {
  try {
    const { reportId } = req.params;
    const adminId = req.user.id; 

    const { action } = resolveSchema.parse(req.body);

    // 1. Fetch Report with Reported User's Profile (for the name)
    const report = await prisma.report.findUnique({
      where: { id: reportId },
      include: {
        reported: {
          include: { userProfile: true } 
        }
      }
    });

    if (!report) return res.status(404).json({ error: "Report not found" });

    // 2. Prepare Data
    const newStatus = action === "ban" ? "accepted" : "rejected";

    // Get display name for the notification message
    const targetName = report.reported?.userProfile?.displayName || report.reported?.username || "the user";
    const reportReason = report.content.length > 30 ? report.content.substring(0, 30) + "..." : report.content;

    const notifyContent =
      action === "ban"
        ? `Your report against ${targetName} for "${reportReason}" was accepted. The user has been banned.`
        : `Your report against ${targetName} for "${reportReason}" was reviewed but rejected.`;

    // 3. Build Transaction Operations
    // We start with the operations that ALWAYS happen (Update Report + Notify)
    const transactionOperations = [
      // A. Update Report Status
      prisma.report.update({
        where: { id: reportId },
        data: { status: newStatus },
      }),

      // B. Create Notification for the Reporter
      prisma.notification.create({
        data: {
          type: "ReportResponse", 
          status: "pending",     
          content: notifyContent, 
          targetId: report.reporterId, 
          causerId: adminId,           
          reportId: report.id          
        },
      }),
    ];

    // 4. CONDITIONAL: If action is 'ban', add the Ban User operation
    if (action === "ban") {
      transactionOperations.push(
        prisma.user.update({
          where: { id: report.reportedId }, // The ID of the person being reported
          data: { status: "banned" }        // Update their status string
        })
      );
    }

    // 5. Execute all operations together
    await prisma.$transaction(transactionOperations);

    res.json({ success: true, status: newStatus });

  } catch (error) {
    console.error("Resolve Error:", error);
    res.status(500).json({ error: "Failed to resolve report" });
  }
};