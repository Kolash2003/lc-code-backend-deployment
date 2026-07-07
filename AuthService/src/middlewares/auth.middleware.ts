import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { serverConfig } from "../config";
import logger from "../config/logger.config";

interface JwtPayload {
    userId: string;
    email: string;
    role: string;
}

export const validateAuthRequest = (req: Request, res: Response) => {
    const originalMethod = req.headers["x-original-method"] as string;
    const originalUri = req.headers["x-original-uri"] as string || "";

    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            if (originalMethod === "GET" && originalUri.includes("/api/v1/problems")) {
                logger.info("Auth validated: Public GET request allowed without token");
                res.setHeader("X-User-Id", "");
                res.setHeader("X-User-Role", "");
                res.setHeader("X-User-Email", "");
                res.status(200).json({ message: "Authorized (Public GET)" });
                return;
            }
            logger.warn("Auth validation failed: No token provided");
            res.status(401).json({ message: "No token provided" });
            return;
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, serverConfig.JWT_SECRET) as JwtPayload;

        // Enforce RBAC: only users with 'admin' role can modify problems (POST, PUT, DELETE)
        if (originalMethod !== "GET" && originalUri.includes("/api/v1/problems") && decoded.role !== "admin") {
            logger.warn(`Auth validation failed: User ${decoded.userId} with role ${decoded.role} attempted unauthorized problem write`);
            res.status(403).json({ message: "Admin access required" });
            return;
        }

        // Set response headers for Nginx to forward to downstream services
        res.setHeader("X-User-Id", decoded.userId);
        res.setHeader("X-User-Role", decoded.role);
        res.setHeader("X-User-Email", decoded.email);

        logger.info(`Auth validated for user: ${decoded.userId}`);
        res.status(200).json({ message: "Authorized" });
    } catch (error) {
        if (originalMethod === "GET" && originalUri.includes("/api/v1/problems")) {
            logger.info("Auth validated: Public GET request allowed despite invalid/expired token");
            res.setHeader("X-User-Id", "");
            res.setHeader("X-User-Role", "");
            res.setHeader("X-User-Email", "");
            res.status(200).json({ message: "Authorized (Public GET)" });
            return;
        }
        logger.warn("Auth validation failed: Invalid token");
        res.status(401).json({ message: "Invalid or expired token" });
    }
};

/**
 * Standard auth middleware for routes handled directly by AuthService.
 * Reads X-User-Id header set by Nginx (after auth_request validation).
 */
export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    const userId = req.headers["x-user-id"] as string;
    const userRole = req.headers["x-user-role"] as string;
    const userEmail = req.headers["x-user-email"] as string;

    if (!userId) {
        // Fallback: try extracting directly from JWT (for direct calls without Nginx)
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith("Bearer ")) {
            try {
                const token = authHeader.split(" ")[1];
                const decoded = jwt.verify(token, serverConfig.JWT_SECRET) as JwtPayload;
                (req as any).user = {
                    userId: decoded.userId,
                    email: decoded.email,
                    role: decoded.role
                };
                next();
                return;
            } catch {
                res.status(401).json({ success: false, message: "Invalid token" });
                return;
            }
        }
        res.status(401).json({ success: false, message: "Authentication required" });
        return;
    }

    (req as any).user = {
        userId,
        email: userEmail,
        role: userRole
    };
    next();
};

/**
 * RBAC middleware — requires admin role.
 */
export const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    if (!user || user.role !== "admin") {
        res.status(403).json({ success: false, message: "Admin access required" });
        return;
    }
    next();
};
