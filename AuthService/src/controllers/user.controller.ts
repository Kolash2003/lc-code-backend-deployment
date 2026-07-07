import { Request, Response, NextFunction } from "express";
import { UserService, IUserService } from "../services/user.service";
import logger from "../config/logger.config";

const userService: IUserService = new UserService();

export const getProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.userId;
        const user = await userService.getProfile(userId);

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};

export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.userId;
        const user = await userService.updateProfile(userId, req.body);

        logger.info(`Profile updated for user: ${userId}`);

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};

export const getSolvedProblems = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.userId;
        const solvedProblemIds = await userService.getSolvedProblems(userId);

        res.status(200).json({
            success: true,
            data: solvedProblemIds
        });
    } catch (error) {
        next(error);
    }
};

export const markProblemSolved = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.userId;
        const { problemId } = req.body;

        await userService.markProblemSolved(userId, problemId);

        res.status(200).json({
            success: true,
            message: "Problem marked as solved"
        });
    } catch (error) {
        next(error);
    }
};
