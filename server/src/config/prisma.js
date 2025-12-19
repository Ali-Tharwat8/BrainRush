

// Import PrismaClient class for database operations
import { PrismaClient } from '@prisma/client';

// Create single Prisma Client instance (connects using DATABASE_URL from .env)
const prisma = new PrismaClient();

// Export for use across the application
export default prisma;