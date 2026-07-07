import { Request, Response, NextFunction } from "express";
import { AuthService, IAuthService } from "../services/auth.service";
import logger from "../config/logger.config";

const authService: IAuthService = new AuthService();

export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password, username, firstName, lastName, role } = req.body;

        const result = await authService.register({ email, password, username, firstName, lastName, role });

        logger.info(`User registered successfully: ${result.user.email}`);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                user: result.user,
                token: result.token
            }
        });
    } catch (error) {
        next(error);
    }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;

        const result = await authService.login(email, password);

        logger.info(`User logged in successfully: ${result.user.email}`);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                user: result.user,
                token: result.token
            }
        });
    } catch (error) {
        next(error);
    }
};
